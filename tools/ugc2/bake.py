"""bake.py <id> [every]: relit, mirrored cut-out frames of video/video-<id>/assets (footage.mp4 + matte.mp4 + v2_map.json)
-> tools/remotion/public/work/v2/<id>/p%05d.webp (person, alpha) and b%05d.jpg (room, when kept). About 0.5 s per frame and core.
Lighting is a pure function of the output time."""
import sys,json,subprocess,os,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/'
n=sys.argv[1];V=R+f'video/video-{n}/assets/';every=int(sys.argv[2]) if len(sys.argv)>2 else 1
W,H=810,1440;w,h=270,480
O=R+f'tools/remotion/public/work/v2/{n}/';os.makedirs(O,exist_ok=True);fm=json.load(open(V+'v2_map.json'));segs=json.load(open(R+'tools/remotion/src/ugc2/timeline.json'))[n]['segs']
at=lambda k:next(s[1] for s in segs if s[0]==k)
X,Y=np.meshgrid(np.linspace(0,1,w,dtype=np.float32),np.linspace(0,1,h,dtype=np.float32))
up=lambda a:np.asarray(Image.fromarray(a.astype(np.float32),'F').resize((W,H),Image.BILINEAR))
dn=lambda a:np.asarray(Image.fromarray(a.astype(np.float32),'F').resize((w,h),Image.BOX))
ss=lambda x,a,b:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
_L={}
def LUT(g):
    if g not in _L:_L[g]=(np.linspace(0,1,1024)**g).astype(np.float32)
    return _L[g]
def grade(c,gain,con,sat,lift=0.,gam=1.):
    l=c@np.array([.2126,.7152,.0722],np.float32);c=l[...,None]+(c-l[...,None])*sat
    c=c*np.array(gain,np.float32);c=np.clip(c,0,1)
    if gam!=1: c=LUT(gam)[(c*1023).astype(np.int16)]
    return np.clip((c-.45)*con+.45+lift,0,1)
def edge(a,dx,dy,r=5):  # light that wraps one side of the silhouette (low res alpha)
    b=G(a,r);s=np.roll(np.roll(b,dx,1),dy,0)
    if dx>0:s[:,:dx]=0 if False else b[:,:dx]
    if dx<0:s[:,dx:]=b[:,dx:]
    return np.clip(a*(1-s)*1.9,0,1)
def light(c,rgb,A,dx,dy,k,r=5): c+=up(edge(A,dx,dy,r)*k)[...,None]*np.array(rgb,np.float32)*(.35+.65*rgbL(c)[...,None])
rgbL=lambda c:c.max(2)
fl=lambda t,s:.5+.5*np.sin(t*s)*np.sin(t*s*.37+1.3)
def look(c,A,t):
    if n=='153': # flash photo on paper: bright, crisp, cool shadows
        c=grade(c,(1.08,1.05,1.07),1.24,.92,.01,.90);c*=up(.80+.28*ss(1-Y,.2,.9)+.1*(1-X))[...,None];return c
    if n=='154': # daylight from a big screen on the right
        c=grade(c,(.93,1.03,1.24),1.12,.86,.03,.82);c*=up(.70+.52*ss(X,.15,.95))[...,None];light(c,(.75,.92,1.),A,-9,2,.62);return c
    if n=='155': # night, only the phone lights him from below; warm lamp once the cage is shut
        k=float(ss(t,at('start')+.4,at('start')+.9));f=.82+.18*fl(t,23) if k<1 else 1
        a=grade(c,(.72,.92,1.30),1.16,.6,.02,.72)*up(.52+.95*f*ss(Y,.02,.5)*(1-.45*ss(Y,.55,1)))[...,None];light(a,(.30,.55,1.),A,7,-5,.9*f)
        b=grade(c,(1.20,1.02,.80),1.14,1.02,.0,.9)*up(.62+.60*ss(1-X,.1,.95))[...,None];light(b,(1.,.72,.42),A,8,3,.85);return a*(1-k)+b*k
    if n=='156': # late sun through a blind, from the left
        c=grade(c,(1.16,1.02,.82),1.12,1.06,.0,.92);s=np.sin((Y*1.0+X*.34)*62);g=.74+.46*ss(s,-.35,.45)*ss(1-X,.0,.85)
        c*=up(G(g,1.6))[...,None];light(c,(1.,.80,.46),A,8,4,.8);return c
    if n=='157': # hard side light, cold; colour comes back at the block
        k=float(ss(t,at('block')+1.3,at('block')+2.3));l=up(.26+1.05*ss(1-X,.28,.80))[...,None]
        a=grade(c,(.80,.94,1.12),1.34,.18,-.02,.84)*l;light(a,(.65,.82,1.),A,-6,2,.55);b=grade(c,(1.12,1.0,.88),1.16,.92,.0,.88)*up(.60+.55*ss(1-X,.1,.9))[...,None];light(b,(1.,.55,.40),A,-7,2,.6);return a*(1-k)+b*k
    if n=='158': # stadium: white from the left, red from the right
        c=grade(c,(1.0,1.03,1.10),1.24,.88,.02,.74);c*=up(.70+.42*ss(1-Y,.1,.8))[...,None];light(c,(1.,1.,1.),A,8,3,1.);light(c,(1.,.13,.12),A,-9,2,1.35,6);return c
    if n=='159': # webcam with a ring light
        d=np.hypot((X-.52)*.8,(Y-.42)*1.25);c=grade(c,(1.10,1.0,1.16),1.12,.9,.05,.70);c*=up(1.14-.62*ss(d,.1,.75))[...,None];light(c,(.35,.85,.95),A,8,3,.7);light(c,(.95,.35,.75),A,-8,2,.6);return c
def room(c,t):
    if n=='155':
        k=float(ss(t,at('start')+.4,at('start')+.9));l=up(.30+.35*ss(Y,.1,.9))[...,None];return grade(c,(.42,.58,1.0),1.1,.5,-.01)*l*(1-k)+grade(c,(1.05,.80,.58),1.08,.9,-.02)*.58*k
    if n=='157':
        k=float(ss(t,at('block')+1.3,at('block')+2.3));return grade(c,(.55,.70,.92),1.15,.25,-.04)*.42*(1-k)+grade(c,(.95,.72,.55),1.1,.8,-.02)*.55*k
    if n=='159': return grade(c,(.42,.80,.98),1.05,.35,.0,.85)*.62
KEEP=n in('155','157','159')
lo,hi=min(fm),max(fm)
def rd(f,fmt,sz,ch):
    p=subprocess.Popen(['ffmpeg','-v','error','-i',f,'-vf',f'scale={sz[0]}:{sz[1]}:flags=lanczos,hflip','-f','rawvideo','-pix_fmt',fmt,'-'],stdout=subprocess.PIPE);b=sz[0]*sz[1]*ch
    while True:
        d=p.stdout.read(b)
        if len(d)<b:return
        yield np.frombuffer(d,np.uint8).reshape(*((sz[1],sz[0],ch) if ch>1 else (sz[1],sz[0])))
inv={}
for o,s in enumerate(fm):
    if o%every==0: inv.setdefault(s,[]).append(o)
last=None;top=max(inv)
for i,(f,a) in enumerate(zip(rd(V+'footage.mp4','rgb24',(W,H),3),rd(V+'matte.mp4','gray',(W,H),1))):
    last=(f,a)
    if i>top:break
    for o in inv.get(i,[]):
        t=o/30;c0=f.astype(np.float32)/255;al=np.clip((a.astype(np.float32)/255-.06)/.90,0,1);A=dn(al)
        if KEEP: r=room(c0,t);Image.fromarray((np.clip(r,0,1)*255).astype(np.uint8)).resize((540,960) if n=="157" else (810,1440),Image.BILINEAR).save(O+f'b{o:05d}.jpg',quality=84)
        # pull hair colour from inside so the old room does not show at the edge
        m=(A>.96).astype(np.float32);wt=G(m,3)+1e-3;est=np.stack([up(G(dn(c0[...,k])*m,3)/wt) for k in range(3)],2);q=((1-al)*np.clip(up(wt)*4,0,1))[...,None];c=c0*(1-q)+est*q
        c=np.clip(look(c.copy(),A,t),0,1)
        im=np.dstack([(c*255).astype(np.uint8),(al*255).astype(np.uint8)]);Image.fromarray(im,'RGBA').save(O+f'p{o:05d}.webp',quality=86,method=1)
print(n,len(inv),flush=True)
