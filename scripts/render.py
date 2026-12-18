"""Local offline render. Run from repository root with numpy, cv2 and imageio-ffmpeg."""
import cv2 as cv, numpy as np, math, sys, subprocess, imageio_ffmpeg
cv.setNumThreads(4)
W,H=1620,1440
source=cv.imread('public/pexels-cottonbro-8090293.jpg')
src=cv.resize(source,(2160,H),interpolation=cv.INTER_AREA)[:,315:315+W].copy()
y,x=np.mgrid[:H,:W].astype('float32')/1.8
x+=175
def ramp(z): return np.clip(z,0,1)
def bell(z): return np.exp(-z*z)
def smooth(v,s): return cv.GaussianBlur(v,(0,0),s)
def line(coord,keys):
    return np.interp(coord,*zip(*keys)).astype('float32')
vert=line(y,[(0,592),(48,599),(75,574),(102,581),(127,594),(179,604),(227,616),(256,611),(286,605),(351,604),(449,606),(514,599),(545,593),(567,581)])
horiz=line(x,[(460,302),(510,304),(550,304),(613,312),(691,316),(738,315),(768,313),(789,316),(808,307),(825,311)])
jaw=line(x,[(455,551),(511,575),(554,572),(587,563),(608,552),(650,524),(704,485),(750,436),(817,383)])
neck=ramp((y-jaw+1.5)/3)
def gate(a,l,r,s): return ramp((a-l)/s)*ramp((r-a)/s)
# Decompose the crosshair using the green channel as a guide to underlying skin detail.
mask=gate(x,455,837,20)*ramp((20-abs(y-horiz))/9)
b,g,r=cv.split(src.astype('float32'))
# Estimate line-free reflectance from both sides of the stripe.
def heal(v,ratio):
    top=np.roll(v,31,0)
    bottom=np.roll(v,-31,0)
    weight=ramp(.5+(horiz-y)/26)
    corrected=weight*top+(1-weight)*bottom
    return (v+(corrected-v)*ratio*mask)
red=r-g
core=mask*ramp((red-43)/30)
corr=heal(g-b,1)
newg=g+core*(np.minimum(g,b+corr)-g)
restored=newg+heal(red,1)
amount=mask*ramp((red-31)/17)
base=cv.merge((b,newg,r+(np.minimum(restored,r)-r)*amount))
# Paint light in face coordinates. Each stripe changes curvature with the feature it traverses.
skin=ramp((smooth(g,3)-1)/13)
face=gate(x,453,845,32)*gate(y,8,710,40)
nose=bell((x-521)/35)*bell((y-360)/68)
eye=bell((x-590)/53)*bell((y-263)/27)
cheek=bell((x-660)/47)*bell((y-346)/63)
matte=face*gate(x,458,832,12)*(.23+.77*skin)*ramp((smooth(r,2)-1)/12)
matte*=np.clip(.84+.16*(g-smooth(g,3))/14,.4,1.15)
matte*=gate(y,9,687,50)
def frame(i):
    t=math.tau*i/300
    dx=0
    dy=86*math.sin(t+.17)-14.55*math.cos(2*t)
    vx=vert+dx*(1-.23*eye+.09*cheek)
    dv=x-vx
    dv=dv*(1-neck)+(x-551-dx*.79)*neck
    dh=y-horiz-dy*(1-.11*nose+.054*eye+.032*cheek)
    dh+=.07*dy*ramp((x-744)/60)
    # Laser line spread has a focused centre and soft subsurface scatter.
    def beam(d):
        return .34*bell(d/2.5)+.57*bell(d/6.5)+.25*bell(d/16)+.09*bell(d/31)
    light=(beam(dv)*(.10+.10*math.sin(2*t))+beam(dh)*(1.30+.08*math.cos(t))*ramp((453-y)/48))*matte
    light+=.38*bell(dv/9)*bell(dh/10)*matte
    # Moving grazing light; the portrait remains a rigid photographic plate.
    key=1+.088*math.sin(t)*ramp((x-476)/271)+.036*math.sin(2*t)*cheek
    out=base*key[:,:,None]
    out[:,:,2]+=bell(dv/9)*matte*(20*np.sin(t*2+y/98))
    out[:,:,2]+=light*(162-.53*r)
    out[:,:,1]+=light*(1+.045*g)
    out[:,:,0]+=light*(2+.03*b)
    zoom=1.026+.024*(1-math.cos(t))
    M=cv.getRotationMatrix2D((795,565),0,zoom)
    M[0,2]+=14*math.sin(t)
    M[1,2]+=6*math.sin(2*t)
    return cv.warpAffine(np.clip(out,0,255).astype('uint8'),M,(W,H),flags=cv.INTER_CUBIC)
if __name__=='__main__':
    if '--frames' in sys.argv:
        from pathlib import Path
        Path('output').mkdir(exist_ok=True)
        for i in [0,65,161,219]:
            cv.imwrite('output/f%d.jpg'%i,cv.resize(frame(i),(720,640),interpolation=cv.INTER_AREA))
        sys.exit()
    proc=subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','30','-i','-','-filter_complex','[0:v]split=2[hd][sd];[sd]scale=810:720:flags=lanczos[mobile]']+
        sum([['-map',tag,'-an','-vcodec','libx264','-preset','medium','-crf',crf,'-g','150','-pix_fmt','yuv420p','-movflags','+faststart',path+'.mp4'] for tag,crf,path in [('[hd]','18','public/focus'),('[mobile]','19','public/focus-small')]],[]),stdin=subprocess.PIPE)
    for i in range(300):
        im=frame(i)
        if i==0:
            cv.imwrite('public/focus.webp',im,[cv.IMWRITE_WEBP_QUALITY,88])
            cv.imwrite('public/focus-small.webp',cv.resize(im,(810,720),interpolation=cv.INTER_AREA),[cv.IMWRITE_WEBP_QUALITY,87])
        proc.stdin.write(im.tobytes())
        if i%50==0:print(i,flush=True)
    proc.stdin.close()
    sys.exit(proc.wait())
