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
# Rebuild the diffuse plate through the full RGB footprint of the original
# horizontal light. Align the local samples to the nose and temple contours.
b,g,r=cv.split(src.astype('float32'))
def clear_scan():
    yy,xx=np.mgrid[440:690,460:1240].astype('float32')
    xxu=xx/1.8+175
    center=line(xxu,[(460,303),(493,304),(523,303),(566,305),(594,309),(651,315),(716,315),(745,313),(789,313),(814,309),(837,314)])*1.8
    offset=yy-center
    half=30-6*bell((xxu-592)/42)+2*bell((xxu-535)/38)
    alpha=ramp((half-abs(offset))/11)*gate(xxu,469,834,13)
    alpha=alpha*alpha*(3-2*alpha)
    raw=src.astype('float32')
    slope=-.37*bell((xxu-489)/20)+.2*bell((xxu-748)/24)+.34*bell((xxu-817)/20)
    # Swap the colour and light without dragging any of the red stripe with it.
    def sample(im,dy):
        return cv.remap(im,xx+dy*slope,yy+dy,cv.INTER_CUBIC)
    coarse=cv.GaussianBlur(raw,(0,0),2.3)
    distance=half+4
    top=sample(coarse,-distance-offset*.61)
    bottom=sample(coarse,distance-offset*.61)
    k=ramp(.5+.5*offset/half)
    k=(k*k*(3-2*k))[:,:,None]
    tone=top*(1-k)+bottom*k
    # Carry continuous high-frequency texture through the reconstructed area.
    detail=raw-coarse
    grain=sample(detail,2.38*half+3.5*np.sin(xx/23))
    patch=tone+grain*(.90-.45*bell((xxu-598)/57))[:,:,None]
    # The laser saturates only the red channel along the ear. The original
    # green microstructure preserves the ear rim, the hairline and silhouette.
    guide=raw[440:690,460:1240]
    neutral=guide[:,:,1]
    reflectance=ramp((neutral-2)/24)
    pigment=gate(xxu,755,825,16)*ramp((offset+15)/20)*reflectance
    side=cv.merge((guide[:,:,0],neutral,neutral+reflectance*22+pigment*28+98*bell((xxu-814)/7)*ramp((offset-1)/23)))
    side_weight=ramp((xxu-703)/36)[:,:,None]
    texture=detail[440:690,460:1240,1:2]
    patch+=texture*.65*gate(xxu,643,740,42)[:,:,None]
    patch=patch*(1-side_weight)+side*side_weight
    a=alpha[:,:,None]
    roi=raw[440:690,460:1240]
    roi[:]=roi*(1-a)+patch*a
    return raw
base=clear_scan()
b,g,r=cv.split(base)
# Paint light in face coordinates. Each stripe changes curvature with the feature it traverses.
skin=ramp((smooth(g,3)-1)/13)
face=gate(x,453,845,32)*gate(y,8,710,40)
nose=bell((x-521)/35)*bell((y-360)/68)
eye=bell((x-590)/53)*bell((y-263)/27)
cheek=bell((x-660)/47)*bell((y-346)/63)
matte=face*gate(x,458,832,12)*(.10+.9*skin)*ramp((smooth(r,2)-1)/12)
matte*=np.clip(.84+.16*(g-smooth(g,3))/14,.4,1.15)
matte*=gate(y,9,687,50)
def frame(i):
    t=math.tau*i/270
    dx=0
    dy=147*math.sin(t+.12)-17.6*math.cos(2*t)
    vx=vert+dx*(1-.23*eye+.09*cheek)
    dv=x-vx
    dv=dv*(1-neck)+(x-551-dx*.79)*neck
    dh=y-horiz-dy*(1-.11*nose+.054*eye+.032*cheek)
    dh+=.07*dy*ramp((x-744)/60)
    # The projected plane crosses the bridge before the cheek, then falls
    # behind the jaw at the neck. Its width narrows in the far field.
    dh+=12*neck*ramp((y-374)/71)
    dh+=5*bell((x-534)/45)*bell((y-450)/40)
    # Laser line spread has a focused centre and soft subsurface scatter.
    def beam(d):
        return .34*bell(d/2.5)+.57*bell(d/6.5)+.25*bell(d/16)+.09*bell(d/31)
    light=(beam(dv)*(.18+.19*math.sin(2*t))+beam(dh)*(1.47+.15*math.cos(t))*ramp((534-y)/35))*matte
    light+=.38*bell(dv/9)*bell(dh/10)*matte
    # Hot core glints only where the two projections cross.
    focus=bell(dv/3.5)*bell(dh/3.5)*matte
    light+=.42*bell(dh/1.95)*bell(dv/95)*matte
    # Moving grazing light; the portrait remains a rigid photographic plate.
    key=1+.125*math.sin(t)*ramp((x-476)/271)+.082*math.sin(2*t)*cheek+.1*bell(dh/58)*matte
    out=base*key[:,:,None]
    out[:,:,2]+=bell(dv/9)*matte*(20*np.sin(t*2+y/98))
    out[:,:,2]+=light*(162-.53*r)
    out[:,:,1]+=light*(.6+.024*g)+95*focus
    out[:,:,0]+=light*(.6+.019*b)+58*focus
    zoom=1.042+.037*(1-math.cos(t))
    M=cv.getRotationMatrix2D((795,565),0,zoom)
    M[0,2]+=27*math.sin(t)
    M[1,2]+=10*math.sin(2*t)
    return cv.warpAffine(np.clip(out,0,255).astype('uint8'),M,(W,H),flags=cv.INTER_CUBIC)
if __name__=='__main__':
    if '--frames' in sys.argv:
        from pathlib import Path
        Path('output').mkdir(exist_ok=True)
        for i in [0,46,74,134,195,220]:
            cv.imwrite('output/f%d.jpg'%i,cv.resize(frame(i),(720,640),interpolation=cv.INTER_AREA))
        sys.exit()
    proc=subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','30','-i','-','-filter_complex','[0:v]split=2[hd][sd];[sd]scale=810:720:flags=lanczos[mobile]']+
        sum([['-map',tag,'-an','-vcodec','libx264','-preset','medium','-crf',crf,'-g','135','-pix_fmt','yuv420p','-movflags','+faststart',path+'.mp4'] for tag,crf,path in [('[hd]','18','public/focus'),('[mobile]','19','public/focus-small')]],[]),stdin=subprocess.PIPE)
    for i in range(270):
        im=frame(i)
        if i==0:
            cv.imwrite('public/focus.webp',im,[cv.IMWRITE_WEBP_QUALITY,88])
            cv.imwrite('public/focus-small.webp',cv.resize(im,(810,720),interpolation=cv.INTER_AREA),[cv.IMWRITE_WEBP_QUALITY,87])
        proc.stdin.write(im.tobytes())
        if i%50==0:print(i,flush=True)
    proc.stdin.close()
    sys.exit(proc.wait())
