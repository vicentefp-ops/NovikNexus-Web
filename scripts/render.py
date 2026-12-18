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
def neutral_portrait(raw):
    # Recover the unlit portrait once before projecting either moving plane.
    # Work in native output pixels. Landmarks run along the face, not the frame.
    img=raw.copy()
    yy,xx=np.mgrid[:1260,610:905].astype('float32')
    center=line(yy,[(0,711),(32,723),(62,750),(82,760),(110,763),(147,726),
        (169,727),(198,746),(232,755),(277,763),(317,769),(342,775),(379,785),
        (407,791),(431,788),(463,782),(492,777),(520,773),(590,773),(659,772),
        (777,775),(821,775),(899,767),(948,762),(977,754),(993,746),(1012,735),(1030,707)])
    roi=img[:1260,610:905]
    original=roi.copy()
    def sample(im,xx,yy):return cv.remap(im,xx-610,yy,cv.INTER_CUBIC,borderMode=cv.BORDER_REFLECT)
    def mix(a,b,mask):
        w=ramp(mask)
        return a+((w*w*(3-2*w))[:,:,None])*(b-a)
    def band(y0,y1,s=10):return gate(yy,y0,y1,s)
    def skin_blend(cx,half,slope):
        u=xx-cx
        # Interpolate low-frequency colour from outside the laser's spill,
        # following the direction of local features and facial contours.
        low=smooth(original,2.1)
        w=ramp(.5+.5*u/half)
        delta=half+4
        travel_left=-delta-u*.7
        travel_right=delta-u*.7
        left=sample(low,xx+travel_left,yy+travel_left*slope)
        right=sample(low,xx+travel_right,yy+travel_right*slope)
        value=left+(right-left)*w[:,:,None]
        # Reflectance detail is present in all three channels. Avoid transferring
        # the saturated red component, including the two lower edges of the beam.
        grain=original-low
        scale=band(387,471)+band(500,528)
        luma=(grain[:,:,1]*.7+grain[:,:,0]*.3)*(.47+scale*.42)
        tex=sample(grain,xx+half*2.35+np.cos(yy/31)*4,yy-3)
        value+=tex*(.88-.68*scale)[:,:,None]+luma[:,:,None]
        return value
    half=line(yy,[(0,30),(109,36),(132,39),(195,33),(372,28),(420,28),
        (450,41),(483,32),(495,28),(526,41),(620,38),(672,34),(753,26),(947,24),(1017,16)])
    slope=line(yy,[(0,0),(110,0),(168,-.26),(204,0),(377,0),(408,-.14),(425,-.15),
        (446,-.04),(469,.16),(490,.15),(502,-.17),(522,-.28),(567,-.35),(651,-.06),
        (852,-.13),(946,-.24),(1000,-.52),(1030,-.52)])
    replacement=skin_blend(center,half,slope)
    # Under the jaw the two parts of the beam are optically discontinuous.
    chin=line(xx,[(612,1032),(643,1030),(680,1027),(703,1021),(728,1013),
                  (746,1006),(768,993),(799,975),(846,944),(903,899)])
    face_mask=ramp((half-abs(xx-center))/12)*ramp((chin+1-yy)/2.3)
    roi[:]=mix(original,replacement,face_mask)
    # Hair retains its own luminance, with the original red sheen removed.
    neutral=original[:,:,1]
    hair=cv.merge((neutral*.85,neutral,neutral*1.25))
    roi[:]=mix(roi,hair,band(-15,163,15)*gate(xx,680,810,18))
    # A steeper gradient preserves the shadow cast under the jaw.
    u=xx-677-(yy-1030)*.021
    k=ramp((u+20)/49)
    k=k*k*(3-2*k)
    fine=original-smooth(original,1.8)
    neck_tone=sample(smooth(original,1.5),xx+40-.6*u,yy-3-.25*(40-.6*u))*k[:,:,None]
    neck_tone+=sample(fine,xx+63,yy+11)*k[:,:,None]
    neck_tone+=np.array([2,2,2],np.float32)
    roi[:]=mix(roi,neck_tone,ramp((yy-chin+.5)/2.6)*ramp((35-abs(u))/13)*ramp((1245-yy)/67))
# Resolve the original pupil and sclera independently. Keep the limbus curved
    # and keep the tiny corneal reflection fixed on the eyeball during closure.
    eye_top,eye_base=eyelids(xx)
    limbus=np.sqrt(((xx-748)/26)**2+((yy-486)/26)**2)
    soft=smooth(original,1.3)
    detail=original-soft
    exposure=ramp((yy-eye_top)/7.0)*ramp((eye_base+5-yy)/8.)
    sclera=(.66+.34*exposure)*(1-.55*ramp((xx-779)/32))
    white=cv.merge((sclera*85,sclera*94,sclera*115))
    white+=sample(detail,xx+29,yy-3)*.65
    iris=sample(roi,1496-xx,yy+1)*.84
    pupil=bell((xx-753)/13)*bell((yy-486)/15)
    iris*=((1-.85*pupil)*(.30+.70*ramp((yy-eye_top)/11)))[:,:,None]
    iris+=np.array([2,4,6],np.float32)*ramp((limbus-.25)*2)[:,:,None]
    eye_patch=mix(iris,white,ramp((limbus-.951)/.108))
    eye_patch+=np.array([182,188,191],np.float32)*(bell((xx-771.5)/1.9)*bell((yy-487.7)/1.07))[:,:,None]
    aperture=gate(xx,751,810,13)*ramp((yy-eye_top+1.5)/4)*ramp((eye_base+2-yy)/4)
    roi[:]=mix(roi,eye_patch,aperture)
    # Reconnect the fold just above the upper eyelid and the shadow of the lashes.
    crease=eye_top-9.2+1.9*bell((xx-775)/22)
    roi*=(1-(.63*bell((yy-crease)/2.35)+.49*bell((yy-eye_top+.6)/2.9))*gate(xx,737,810,15))[:,:,None]
    # Remove scattered red along the original shadow transition and jaw rim.
    tint=bell((xx-730)/18)*bell((yy-565)/62)
    roi[:,:,1]+=tint*19
    roi[:,:,0]+=tint*15
    roi[:,:,2]+=tint*3
    shadow=band(392,495,39)*gate(xx,610,780,36)*ramp((roi[:,:,2]-roi[:,:,1]-22)/45)
    roi[:,:,2]-=shadow*33
    edge=gate(xx,627,792,31)*ramp((7-abs(yy-chin))/4)
    roi[:,:,2]=roi[:,:,2]*(1-edge)+(roi[:,:,1]*1.19+7)*edge
    return np.clip(img,0,255)

def eyelids(xx):
    top=line(xx,[(683,512),(692,504),(700,488),(712,477),(720,474),(737,472),
        (750,473),(765,475),(778,478),(793,483),(812,491),(827,498),(849,508)])
    lower=line(xx,[(683,512),(692,510),(708,507),(724,507),(738,508),
        (755,507),(770,505),(788,502),(802,499),(817,498),(827,499),(849,508)])
    return top,lower

base=neutral_portrait(clear_scan())
# Upper eyelid sweeps over a fixed eyeball. The lower lid lifts only slightly.
# The eyelashes, fold and skin move at different speeds over the cornea.
def blink(frame,closure):
    if closure<=0:return
    top,left=424,649
    roi=frame[top:567,left:880]
    yy,xx=np.mgrid[top:567,left:880].astype('float32')
    upper,lower=eyelids(xx)
    zone=gate(xx,682,847,24)
    width=np.maximum(0,lower-upper)
    closed=lower-.10*width+2.35*bell((xx-755)/42)
    edge=upper+closure*(closed-upper)
    u=closure*zone
    # The crease unfolds as the upper lid descends.
    travel=u*np.maximum(0,closed-upper)
    q=ramp((yy-440)/np.maximum(2,edge-440))
    follow=q**1.48
    source_y=yy-travel*follow
    lid=cv.remap(base,xx-u*1.35,source_y,cv.INTER_CUBIC)
    # Reveal the skin of the fold below the upper lid crease.
    inner=gate(yy-edge,-30.,-.5,5.)*ramp((edge-yy)/5)
    noise=cv.remap(base,xx+55,yy+108,cv.INTER_LINEAR)
    texture=noise-smooth(noise,1.3)
    form=.8*bell((xx-766)/54)+.35*bell((xx-807)/62)
    tone=18*form*inner*u
    lid+=texture*(inner*u)[:,:,None]*.42
    lid+=cv.merge((tone*.78,tone,tone*1.32))
    low_shift=(lower-closed)*u*ramp((549-yy)/np.maximum(4,549-lower))
    bottom=cv.remap(base,xx,yy+low_shift,cv.INTER_CUBIC)
    low_alpha=ramp((yy-lower+low_shift+1)/2)*u
    out=roi+(bottom-roi)*low_alpha[:,:,None]
    # The edge hides the iris rather than rescaling it.
    cover=ramp((edge+2.7-yy)/3.2)*zone*ramp(closure*14)
    out+=(lid-out)*cover[:,:,None]
    lash=bell((yy-edge-1)/2.9)*.74+bell((yy-edge)/6)*.17
    out*=1-(u*lash)[:,:,None]
    roi[:]=out

def blink_at(i):
    # Fast closure, brief contact, gentler opening. Timestamps are not equidistant.
    for center,delay in [(67,6.2),(183,5.2),(314,6.8)]:
        dt=i-center
        p=max(0,1-max(0,abs(dt)-.52)/(3.3 if dt<0 else delay))
        if p>0:return p*p*(3-2*p)
    return 0

def breathe(frame,t):
    # Two independent clavicular arcs. The throat and the shirt move with them.
    # No movement above the mandibular margin, no camera motion.
    roi=frame[933:,370:1460]
    yy,xx=np.mgrid[933:H,370:1460].astype('float32')
    phase=3*t+.18*math.sin(t)-.23*math.sin(3*t-.42)
    rise=(.5-.5*math.cos(phase))*(.91+.09*math.cos(t))
    level=ramp((yy-973)/296)
    level=level*level*(3-2*level)
    level*=gate(xx,370,1460,128)
    collar=bell((xx-1180)/262)+.73*bell((xx-524)/162)
    drift=level*rise
    dx=drift*(2.2*np.tanh((xx-850)/115))
    dy=drift*(2.6+7.5*collar)
    roi[:]=cv.remap(base,xx-dx,yy+dy,cv.INTER_CUBIC,borderMode=cv.BORDER_REFLECT_101)
    roi*=1+(drift*.019)[:,:,None]
# Project two independently moving light planes in face coordinates.
# The static mask contains no light, so every frame is history independent.
N=360
ys,xs=slice(0,1270),slice(484,1216)
X,Y=x[ys,xs],y[ys,xs]
B,G,R=cv.split(base[ys,xs])
vertical=vert[ys,xs]
horizontal=horiz[ys,xs]
below=neck[ys,xs]
surface=gate(X,451,845,32)*gate(Y,8,701,40)
nose=bell((X-522)/34)*bell((Y-360)/68)
orbit=bell((X-590)/53)*bell((Y-263)/27)
cheek=bell((X-660)/47)*bell((Y-346)/63)
matte=surface*gate(X,458,832,12)*(.13+.87*ramp((smooth(G,3)-1)/13))*ramp((smooth(R,2)-1)/12)
matte*=np.clip(.84+.16*(G-smooth(G,3))/14,.4,1.15)
matte*=gate(Y,9,687,50)
dh_profile=Y-horizontal+12*below*ramp((Y-374)/71)+5*bell((X-534)/45)*bell((Y-450)/40)
dh_scale=1-.11*nose+.054*orbit+.032*cheek-.07*ramp((X-744)/60)
vertical_gate=gate(Y,22,674,64)*(1-.6*ramp((94-Y)/25))
shoulder=ramp((Y-jaw[ys,xs]+1.5)/4)*ramp((Y-433)/94)
horizontal_gate=ramp((535-Y)/40)
# Reuse a sampled optical falloff to keep the offline render light.
d=np.arange(4096,dtype='float32')/32
beam=.38*bell(d/2.5)+.57*bell(d/6.5)+.25*bell(d/16)+.09*bell(d/31)
core=bell(d/3.6)
def index(a):return np.minimum(np.abs(a)*32,4095).astype('int32')

# Motion is confined to the head and the top of the neck. Use a shallow
# head surface, pivoted at the neck. All angles are under one degree.
def smoothstep(t):
    t=ramp(t)
    return t*t*(3-2*t)

def motion_keys(frame,keys):
    for (a,start),(b,end) in zip(keys,keys[1:]):
        if a<=frame<=b:
            t=(frame-a)/(b-a)
            return start+(end-start)*t*t*(3-2*t)
    return 0.

def glance(out,i):
    # Small changes of fixation. Leave the tear line, corners and lids at rest.
    shift=motion_keys(i,[(0,0),(35,0),(38,1.35),(67,1.35),(70,-1.7),(122,-1.7),
                         (126,-.2),(183,-.2),(186,2.1),(255,2.1),(258,.85),
                         (284,.85),(287,-1.1),(314,-1.1),(317,0),(360,0)])
    lift=motion_keys(i,[(0,0),(35,0),(38,-.55),(66,-.55),(69,1.25),(118,1.25),
                        (122,.23),(182,.23),(186,-.88),(255,-.88),(258,.4),
                        (313,.4),(317,0),(360,0)])
    if not shift and not lift:return
    yy,xx=np.mgrid[463:518,690:832].astype('float32')
    top,bottom=eyelids(xx)
    iris=gate(xx,692,815,24)*smoothstep((yy-top-1)/5)*smoothstep((bottom-yy+1)/6)
    roi=out[463:518,690:832]
    roi[:]=cv.remap(base,xx-shift*iris,yy-lift*iris,cv.INTER_CUBIC)

# Orthographic head model in camera space. The temples, cheek, tip of the nose
# and ear have different depth. Sparse sampling suffices for the smooth field.
head_y,head_x=np.mgrid[0:1231:5,385:1356:5].astype('float32')
cranium=1-((head_x-807)/539)**2-((head_y-555)/738)**2
depth=(402*np.sqrt(np.maximum(.05,cranium))
       +164*bell((head_x-582)/126)*bell((head_y-607)/116)
       +82*bell((head_x-673)/187)*bell((head_y-808)/207)
       -101*bell((head_x-1135)/114)*bell((head_y-664)/205))
blend=smoothstep((1230-head_y)/238)*gate(head_x,385,1355,72)
map_y,map_x=np.mgrid[:1230,385:1355].astype('float32')

def head_pose(i):
    t=math.tau*i/N
    # Short adjustments rather than a constant side-to-side swing. The
    # breathing component is shared with the clavicles and lags the inhale.
    breath=math.sin(3*t+.18*math.sin(t)-.23*math.sin(3*t-.42)-.55)-math.sin(.23*math.sin(.42)-.55)
    yaw=motion_keys(i,[(0,0),(34,.12),(77,-.63),(143,-.42),(182,-.22),
                       (210,.62),(252,.52),(301,.19),(328,-.13),(360,0)])
    pitch=motion_keys(i,[(0,0),(49,.15),(74,-.45),(115,-.34),(155,.14),
                         (197,.42),(229,.12),(302,-.21),(326,.05),(360,0)])
    tilt=motion_keys(i,[(0,0),(78,.28),(152,.17),(213,-.30),(285,-.13),(360,0)])
    return tuple(math.radians(a) for a in (yaw+.046*math.sin(2*t),pitch+.15*breath,tilt+.046*math.sin(4*t)))

def articulate(frame,i):
    if i%N==0:return frame
    yaw,pitch,roll=head_pose(i)
    # Back-project each vertex through the inverse rotation about the
    # cervical pivot, then interpolate the displacement to each output pixel.
    rotation,_=cv.Rodrigues(np.array([pitch,yaw,roll],dtype='float32'))
    delta=rotation.T-np.eye(3,dtype='float32')
    dx=head_x-915
    dy=head_y-769
    def field(row):
        displacement=(dx*row[0]+dy*row[1]+depth*row[2])*blend
        return cv.resize(displacement,(970,1230),interpolation=cv.INTER_CUBIC)
    frame[:1230,385:1355]=cv.remap(frame,map_x+field(delta[0]),map_y+field(delta[1]),
                                  cv.INTER_CUBIC,borderMode=cv.BORDER_REFLECT_101)
    return frame

def frame(i):
    t=math.tau*i/N
    dx=106*math.sin(t)+19*(1-math.cos(t))
    dy=146*math.sin(2*t+.07)-10.2*math.cos(4*t)
    travel=math.exp(-(dx/72)**2)
    plane=dx+604+(vertical-604)*(.51+.49*travel)
    plane+=dx*(-.133*orbit+.043*cheek)-nose*(12*math.exp(-((dx+76)/52)**2))
    dv=X-plane
    dv_neck=X-551-dx*.79
    dh=dh_profile-dy*dh_scale
    ix,iy=index(dv),index(dh)
    out=base.copy()
    glance(out,i)
    blink(out,blink_at(i))
    breathe(out,t)
    crop=out[ys,xs]
    # At the eye the moving lid replaces the reflectance of the eyeball.
    eye_light=ramp((crop[:,:,2]-8)/46)
    factor=matte*(1-orbit)+surface*orbit*(.13+.85*eye_light)
    focus=core[ix]*core[iy]*factor*(1-shoulder)
    stripe=beam[ix]*(1-shoulder)+beam[index(dv_neck)]*shoulder*.78
    light=(stripe*1.63*vertical_gate+beam[iy]*1.52*horizontal_gate)*factor
    light+=focus*.48
    crop[:,:,2]+=light*(162-.53*crop[:,:,2])
    crop[:,:,1]+=light*(.6+.024*crop[:,:,1])+93*focus
    crop[:,:,0]+=light*(.6+.019*crop[:,:,0])+56*focus
    return articulate(np.clip(out,0,255).astype('uint8'),i)
if __name__=='__main__':
    if '--frames' in sys.argv:
        from pathlib import Path
        Path('output').mkdir(exist_ok=True)
        for i in [0,44,67,92,139,183,238,270,314,359]:
            cv.imwrite('output/f%d.jpg'%i,cv.resize(frame(i),(720,640),interpolation=cv.INTER_AREA))
        sys.exit()
    proc=subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','30','-i','-','-filter_complex','[0:v]split=2[hd][sd];[sd]scale=810:720:flags=lanczos[mobile]']+
        sum([['-map',tag,'-an','-vcodec','libx264','-preset','medium','-crf',crf,'-g','180','-pix_fmt','yuv420p','-movflags','+faststart',path+'.mp4'] for tag,crf,path in [('[hd]','18','public/focus'),('[mobile]','19','public/focus-small')]],[]),stdin=subprocess.PIPE)
    for i in range(N):
        im=frame(i)
        if i==0:
            cv.imwrite('public/focus.webp',im,[cv.IMWRITE_WEBP_QUALITY,88])
            cv.imwrite('public/focus-small.webp',cv.resize(im,(810,720),interpolation=cv.INTER_AREA),[cv.IMWRITE_WEBP_QUALITY,87])
        proc.stdin.write(im.tobytes())
        if i%50==0:print(i,flush=True)
    proc.stdin.close()
    sys.exit(proc.wait())
