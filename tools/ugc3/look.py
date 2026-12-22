"""Appearance change of a generated character: skin tone, hair, eyes, clothes, face shape, glasses, beard, freckles.
Pure per-frame function of (frame, masks, smoothed landmarks, look)."""
import numpy as np,cv2
W,H=1080,1920
def size(w):
    """work at another size (landmarks must be scaled too): 810 is the native detail of the 720p clips"""
    global W,H
    W=w;H=w*16//9
def lab(x): return cv2.cvtColor(x.astype(np.float32),cv2.COLOR_BGR2LAB)
def bgr(x): return np.clip(cv2.cvtColor(x.astype(np.float32),cv2.COLOR_LAB2BGR),0,1)
def ss(x,a,b): t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def guided(I,p,r,e):
    k=(2*r+1,2*r+1);B=lambda q:cv2.boxFilter(q,-1,k)
    mI,mp=B(I),B(p);a=(B(I*p)-mI*mp)/(B(I*I)-mI*mI+e);b=mp-a*mI;return B(a)*I+B(b)
def masks(f,m,al=None):
    """hair, clothes, skin at half size, edges snapped to the picture"""
    h=cv2.resize(f,(W//2,H//2),interpolation=cv2.INTER_AREA);g=cv2.cvtColor(h,cv2.COLOR_BGR2GRAY);out=[]
    for k in range(3):
        p=cv2.resize(m[k].astype(np.float32)/255,(W//2,H//2),interpolation=cv2.INTER_LINEAR);out.append(np.clip(guided(g,p,7,8e-4),0,1))
    if al is not None and not STILL:
        q=np.clip((cv2.resize(al,(W//2,H//2),interpolation=cv2.INTER_AREA).astype(np.float32)/255-.45)/.45,0,1)
        if BELOW: q=np.maximum(q,ss(np.arange(H//2)/(H//2),BELOW,BELOW+.05)[:,None].astype(np.float32))
        out[0]=out[0]*np.clip(q*1.15,0,1);out[1]=out[1]*np.maximum(q,cv2.GaussianBlur(ss(cv2.erode(cv2.resize(m[1].astype(np.float32)/255,(W//2,H//2)),np.ones((9,9))),.55,.85),(0,0),3))
    out[1]=out[1]*(1-ss(cv2.resize(m[3].astype(np.float32)/255,(W//2,H//2)),.3,.6))
    s=sum(out);return [q/np.maximum(s,1) for q in out]
up=lambda a:cv2.resize(a,(W,H),interpolation=cv2.INTER_LINEAR)
def smooth_lm(L,cuts=()):
    from scipy.ndimage import gaussian_filter1d as g1
    L=L.copy();ok=~np.isnan(L[:,0,0]);ix=np.arange(len(L))
    if not ok.all():
        for i in ix[~ok]: L[i]=L[ix[ok][np.abs(ix[ok]-i).argmin()]]
    e=[0]+[c for c in cuts if 0<c<len(L)]+[len(L)]
    for a,b in zip(e,e[1:]): L[a:b]=g1(L[a:b],1.1,axis=0,mode='nearest')
    return L
class Face:
    def __init__(s,l):
        s.l=l;n=lambda v:v/np.linalg.norm(v)
        s.x=n(l[263]-l[33]);d=n(l[152]-l[10]);s.z=n(np.cross(s.x,d));s.y=np.cross(s.z,s.x);s.s=np.linalg.norm(l[263]-l[33]);s.o=(l[168]*.5+l[6]*.5)
    def P(s,q): q=np.asarray(q,np.float32);return (s.o+s.s*(q[...,:1]*s.x+q[...,1:2]*s.y+q[...,2:3]*s.z))[...,:2]
OVAL=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]
EYE=[[33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246],[263,249,390,373,374,380,381,382,362,398,384,385,386,387,388,466]]
LIPS=[61,146,91,181,84,17,314,405,321,375,291,409,270,269,267,0,37,39,40,185]
INNER=[78,95,88,178,87,14,317,402,318,324,308,415,310,311,312,13,82,81,80,191]
def poly(pts,blur=0,scale=.5):
    m=np.zeros((int(H*scale),int(W*scale)),np.uint8);cv2.fillPoly(m,[np.round(pts*scale*16).astype(np.int32)],255,cv2.LINE_AA,4);m=m.astype(np.float32)/255
    return cv2.GaussianBlur(m,(0,0),blur) if blur else m
def warp(img,F,sh):
    """move jaw / nose / eyes / lips a little: smooth displacement field anchored on landmarks"""
    l=F.l[:,:2];src=[];dv=[];sx=F.s
    def add(ids,v,r): 
        for i in ids: src.append(l[i]);dv.append((v(l[i]),r*sx))
    c=l[4]
    ax=F.x[:2];ay=F.y[:2]
    lat=lambda p:float(np.dot(p-l[168],ax))/sx
    if sh.get('jaw'): add([172,136,150,149,176,397,365,379,378,400,58,288],lambda p:ax*lat(p)*sx*sh['jaw'],.24)
    if sh.get('cheek'): add([132,361,93,323,234,454,215,435],lambda p:ax*lat(p)*sx*sh['cheek'],.24)
    if sh.get('chin'): add([152,148,377,176,400],lambda p:ay*sx*sh['chin'],.22)
    if sh.get('nose'): add([129,358,49,279,48,278],lambda p:ax*float(np.dot(p-l[4],ax))*sh['nose'],.10)
    if sh.get('lips'): add([61,291,17,0,405,181,269,39],lambda p:(p-(l[13]+l[14])/2)*sh['lips'],.12)
    if sh.get('eyes'):
        for e in EYE:
            ce=l[e].mean(0);add(e[::2],lambda p:(p-ce)*sh['eyes'],.09)
    if sh.get('brow'): add([70,63,105,66,107,336,296,334,293,300],lambda p:ay*sx*sh['brow'],.12)
    if not src: return img
    g=8;gx,gy=np.meshgrid(np.arange(0,W+g,g,dtype=np.float32),np.arange(0,H+g,g,dtype=np.float32));D=np.zeros(gx.shape+(2,),np.float32);w=np.zeros(gx.shape,np.float32)+1e-6;mx=np.zeros(gx.shape,np.float32)
    for p,(d,r) in zip(src,dv):
        k=np.exp(-((gx-p[0])**2+(gy-p[1])**2)/(2*(r*.55)**2));D+=k[...,None]*d;w+=k;mx=np.maximum(mx,k)
    D=D/w[...,None]*mx[...,None]
    D=cv2.resize(D,(gx.shape[1]*g,gx.shape[0]*g),interpolation=cv2.INTER_CUBIC)[:H,:W];X,Y=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32))
    return cv2.remap(img,X-D[...,0],Y-D[...,1],cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
def recolor(La,M,ref,t):
    """fabric: keep the shading around ref lightness, move the colour. t=(L,a,b,contrast)"""
    L=La[...,0];d=(L-ref);nl=t[0]+d*t[3];nl=np.where(nl<4,4*np.exp((nl-4)/8),nl);k=np.clip(nl/max(t[0],1),.25,1.5)[...,None]**.8
    N=np.dstack([np.clip(nl,0,98),*(np.ones_like(L)*t[1],np.ones_like(L)*t[2])]);N[...,1:]*=k;N[...,1:]+=(La[...,1:]-cv2.blur(La[...,1:],(31,31)))*.3
    return La+(N-La)*M[...,None]
def apply(f,m,l,look,ref,al=None):
    """f: BGR uint8 1080x1920"""
    x=f.astype(np.float32)/255;F=Face(l);hair,cloth,skin=masks(x,m,al)
    lip=np.clip(poly(l[LIPS,:2],1.5)-poly(l[INNER,:2],1.),0,1);mouth=poly(l[INNER,:2],1.2);eyes=np.clip(sum(poly(l[e,:2],1.) for e in EYE),0,1)
    La=lab(x)
    if 'cloth' in look:
        Mc=up(cloth)
        if ref.get('hem'):   # trousers are 'clothes' too: stop at the hem of the hoodie, where the cloth turns darker
            v=(np.arange(H,dtype=np.float32)-l[4,1])/F.s;Mc=Mc*(1-ss(v,7.0,7.6))[:,None]
        La=recolor(La,Mc,ref['cloth'],look['cloth'])
    if 'hair' in look:
        h=look['hair'];M=up(hair)*np.clip(1-up(eyes),0,1);L=La[...,0];nl=np.clip(h['gain']*100*(L/100)**h['gam']+h.get('lift',0),0,97);C=h['C']*np.clip(nl/45,.08,1.5)**.75;A=np.deg2rad(h['hue'])
        N=np.dstack([nl,C*np.cos(A)+(La[...,1]-8)*.25,C*np.sin(A)+(La[...,2]-16)*.25]).astype(np.float32);La=La+(N-La)*M[...,None]
    y=bgr(La)
    if 'skin' in look:
        s=look['skin'];e=up(np.clip(eyes+mouth,0,1));Sk=up(skin)
        # snap to skin-coloured pixels so knitwear, teeth and hair strands stay out
        Lb=lab(x);chroma=ss(Lb[...,1],2.,8.)*ss(Lb[...,2],1.,7.);Sk=Sk*(.35+.65*chroma)*(1-e)
        lin=x**2.2;tone=lin*np.array(s['mul'][::-1],np.float32);sp=np.clip(cv2.cvtColor(lin,cv2.COLOR_BGR2GRAY)-ref['spec'],0,1)[...,None];tone=tone+sp*s.get('spec',.35)
        T=np.clip(tone,0,1)**(1/2.2)
        if s.get('sat'): Tl=lab(T);Tl[...,1:]*=s['sat'];T=bgr(Tl)
        lp=up(lip)[...,None];Tp=T*.75+x*.25;T=T*(1-lp)+Tp*lp
        y=y*(1-Sk[...,None])+T*Sk[...,None]
    if 'eye' in look:
        I=np.zeros((H//2,W//2),np.float32)
        for c,ring in ((468,[469,470,471,472]),(473,[474,475,476,477])):
            r=np.linalg.norm(l[ring,:2]-l[c,:2],axis=1).mean();t=np.zeros((H//2,W//2),np.uint8);cv2.circle(t,tuple(np.round(l[c,:2]*.5*16).astype(int).tolist()),int(r*.96*.5*16),255,-1,cv2.LINE_AA,4);I+=cv2.GaussianBlur(t.astype(np.float32)/255,(0,0),.8)
        I=up(np.clip(I,0,1)*poly(np.vstack([l[EYE[0],:2]]),.6)+np.clip(I,0,1)*poly(l[EYE[1],:2],.6));Ly=lab(y);g=look['eye'];pupil=ss(Ly[...,0],8,22);N=Ly.copy();N[...,0]=np.clip(Ly[...,0]*g[0],0,95);N[...,1]=g[1];N[...,2]=g[2];y=bgr(Ly+(N-Ly)*(I*pupil*.85)[...,None])
    if 'beard' in look:
        b=look['beard'];lo=l[[132,58,172,136,150,149,176,148,152,377,400,378,379,365,397,288,361,323,411,410,287,2,57,186,187,93],:2]
        a=poly(lo,F.s*.028)*np.clip(1-poly(l[LIPS,:2],1.2),0,1);a*=np.clip(skin*1.2,0,1);A=up(a);N=beard_noise(F);k=np.clip(A*(.42+.78*N)*b['k'],0,.88)[...,None];y=y*(1-k)+(y*np.array(b['c'][::-1],np.float32)*.35+np.array(b['c'][::-1],np.float32)*.18)*k
    if 'freckles' in look: y=freckles(y,l,F,look['freckles'],up(skin))
    if 'shape' in look: y=warp(y,F,look['shape'])
    if 'glasses' in look: y=glasses(y,F,up(hair),look['glasses'],up(skin))
    return (np.clip(y,0,1)*255+.5).astype(np.uint8)
_n=None
def beard_noise(F):
    global _n
    if _n is None:
        r=np.random.default_rng(5);a=np.zeros((512,512),np.float32)
        for _ in range(9000):
            x,y=r.random(2)*512;an=np.pi/2+(x-256)/420+r.normal()*.35;q=r.uniform(4,10);cv2.line(a,(int(x*16),int(y*16)),(int((x+np.cos(an)*q)*16),int((y+np.sin(an)*q)*16)),float(r.uniform(.35,1)),1,cv2.LINE_AA,4)
        _n=cv2.GaussianBlur(a,(0,0),.7);_n=np.clip(_n*1.25,0,1)
    q=F.P(np.array([[-.85,.1,-.1],[.85,.1,-.1],[.85,1.75,-.1],[-.85,1.75,-.1]]));Mx=cv2.getPerspectiveTransform(np.float32([[0,0],[512,0],[512,512],[0,512]]),q.astype(np.float32))
    return cv2.warpPerspective(_n,Mx,(W,H),flags=cv2.INTER_AREA)
_f=None
def freckles(y,l,F,k,skin):
    global _f
    tri=[(50,205,118),(280,425,347),(4,5,195),(118,117,50),(347,346,280),(205,36,50),(425,266,280),(195,197,6),(5,45,275),(101,100,36),(330,329,266),(9,107,336)]
    if _f is None: r=np.random.default_rng(11);_f=[(tri[i],r.dirichlet((1,1,1)),r.uniform(.35,1.15),r.uniform(.15,.75)) for i in r.integers(0,len(tri),210)]
    m=np.zeros((H,W),np.float32)
    for t,b,s,a in _f:
        p=(l[list(t),:2]*b[:,None]).sum(0);t2=np.zeros(0);cv2.circle(m,tuple(np.round(p*16).astype(int).tolist()),int(max(.6,F.s*.0062*s)*16),float(a),-1,cv2.LINE_AA,4)
    m=cv2.GaussianBlur(m,(0,0),F.s*.0045+.35)*skin*k;return y*(1-m[...,None]*np.array([.46,.36,.20],np.float32))
def lens(kind,sg):
    t=np.linspace(0,2*np.pi,72,endpoint=False);
    if kind=='round': X,Y=.315*np.cos(t),.30*np.sin(t)
    elif kind=='square': n=3.6;X=.325*np.sign(np.cos(t))*np.abs(np.cos(t))**(2/n);Y=.255*np.sign(np.sin(t))*np.abs(np.sin(t))**(2/n);Y=Y*(1-.10*(X*sg/.325)*(Y>0))
    else: X=.335*np.cos(t);Y=.255*np.sin(t);Y=Y-.09*np.clip(X*sg/.335,0,1)**2*(Y<0)   # cat eye
    cx=sg*.415;Z=.17-.12*((X+cx)/.75)**2
    return np.stack([X+cx,Y+.10,Z],1)
def glasses(y,F,hair,g,skin):
    ss_=2;c=F.o[:2];R=F.s*1.35;x0,y0,x1,y1=[int(v) for v in (max(0,c[0]-R),max(0,c[1]-R*.8),min(W,c[0]+R),min(H,c[1]+R*.9))];w,h=x1-x0,y1-y0
    fr=np.zeros((h*ss_,w*ss_),np.uint8);le=np.zeros_like(fr);tm=np.zeros_like(fr);q=lambda P:np.round((F.P(P)-[x0,y0])*ss_*16).astype(np.int32);th=lambda v:max(1,int(round(F.s*v*ss_)))
    E=[lens(g['kind'],s) for s in (-1,1)]
    for e in E: cv2.fillPoly(le,[q(e)],255,cv2.LINE_AA,4);cv2.polylines(fr,[q(e)],True,255,th(g['w']),cv2.LINE_AA,4)
    b=np.array([[-.105+.21*i/10,.045-.05*np.sin(np.pi*i/10),.18] for i in range(11)]);cv2.polylines(fr,[q(b)],False,255,th(g['w']*1.05),cv2.LINE_AA,4)
    for s,ear in ((-1,127),(1,356)):
        hg=F.P(np.array([s*.735,.0,.05]));e2=F.l[ear,:2]+F.y[:2]*F.s*.02;out=float(np.dot(e2-hg,F.x[:2]))*s/F.s
        if out>.02: e2=hg+(e2-hg)*1.06;cv2.line(tm,*[tuple(np.round((p_-[x0,y0])*ss_*16).astype(int).tolist()) for p_ in (hg,e2)],255,th(g['w']*1.0),cv2.LINE_AA,4)
    d=lambda a:cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA).astype(np.float32)/255
    fr,le,tm=d(fr),d(le),d(tm);H_=hair[y0:y1,x0:x1];tm=tm*np.clip(1-H_*1.6,0,1)*np.clip(skin[y0:y1,x0:x1]*1.5,0,1)*(1-le);A=np.maximum(fr,tm)
    r=y[y0:y1,x0:x1];k=F.s
    sh=cv2.GaussianBlur(np.roll(A,(int(k*.045),int(k*.012)),(0,1)),(0,0),k*.022)*.42;r=r*(1-sh[...,None]*np.array([.9,.95,1],np.float32))
    le_=le*(1-fr);tint=np.array(g.get('tint',(.97,.98,1.))[::-1],np.float32);r=r*(1-le_[...,None]*(1-tint)*1.)
    X,Y=np.meshgrid(np.arange(w,dtype=np.float32),np.arange(h,dtype=np.float32));u=((X+x0-c[0])*F.x[0]+(Y+y0-c[1])*F.x[1])/k;v=((X+x0-c[0])*F.y[0]+(Y+y0-c[1])*F.y[1])/k
    yaw=F.z[0];st=np.exp(-((np.mod(u+v*.7+yaw*.9+.12,.8)-.22)/.07)**2)*ss(-v,-.35,.25);r=r+(le_*st*g.get('glare',.10))[...,None]
    base=np.array(g['c'][::-1],np.float32);lit=.75+.6*ss(-(v+.05),-.25,.3);edge=np.clip(fr-cv2.erode(fr,np.ones((3,3))),0,1);col=base*lit[...,None]+(np.roll(fr,-max(1,int(k*g['w']*.3)),0)<fr)[...,None]*.10*g.get('shine',1.)
    r=r*(1-A[...,None])+col*A[...,None];y=y.copy();y[y0:y1,x0:x1]=r;return y
STILL=False
BELOW=0   # below this height the cut-out is not trusted for clothes (white bedding behind a cream jumper)
def steady(n,m):
    """a speaker who sits still: fill moments where the jumper is taken for the bedding behind it"""
    global STILL
    if True: return m   # not needed with the MediaPipe masks
    STILL=True
    q=np.percentile(m[::4,1],82,axis=0);m=m.copy();free=255-np.maximum(m[:,0],m[:,2]).astype(np.int16);m[:,1]=np.maximum(m[:,1],np.minimum(q[None],free)).astype(np.uint8);return m
def reference(frames,ms):
    """clip-wide medians, so colours never flicker"""
    c=[];s=[]
    for f,m in zip(frames,ms):
        x=f.astype(np.float32)/255;h=cv2.resize(x,(270,480),interpolation=cv2.INTER_AREA);L=lab(h)[...,0];M=[cv2.resize(m[k],(270,480)) for k in range(3)];c.append(L[M[1]>200]);g=cv2.cvtColor(h**2.2,cv2.COLOR_BGR2GRAY);s.append(g[M[2]>200])
    return dict(cloth=float(np.median(np.concatenate(c))),spec=float(np.percentile(np.concatenate(s),88)))
