"""video-167 frames in film order -> work/f (speaker jpg), p (his cut-out webp, popcorn + focus), l (him listening)"""
import sys,json,os,numpy as np,cv2
from concurrent.futures import ThreadPoolExecutor
S='/tmp/claude-0/s/316158959075/scratchpad/';D=S+'mix/work/';os.makedirs(D,exist_ok=True);J=json.load(open(S+'mix/tl.json'));M=J['map'];W=sys.argv[1:] and {int(float(t)*30) for t in sys.argv[1].split(',')}
seg={s[0]:s for s in J['segs']};pc=next(w[1] for w in J['words'] if w[0]=='popcorn')
raw={};v=cv2.VideoCapture(S+'mix/src.mp4');i=0
while True:
    k,f=v.read()
    if not k:break
    raw[i]=f;i+=1
def H(i):
    p=S+f'mix/h/{i:05d}.jpg';q=cv2.imread(p) if os.path.exists(p) else None
    b=cv2.resize(raw[i],(1087,1920),interpolation=cv2.INTER_CUBIC)[:,3:1083]
    return b if q is None else cv2.addWeighted(q,.72,b,.28,0)   # half super-resolution, half camera: sharp without the painted look
def grade(f):   # his room is a touch cooler and flatter than hers: bring it to the same evening warmth
    x=f.astype(np.float32)/255;x=x+.06*(x-.5)*(1-np.abs(2*x-1));x*=np.float32([.955,.995,1.03]);return (np.clip(x,0,1)*255).astype(np.uint8)
v=cv2.VideoCapture(S+'v3/vid/156_v3.mp4');G={};i=0;need={int(round(f)) for k,f in M if k=='S'}
import mediapipe as mp
sys.path.insert(0,S+'v3');sys.argv=['x','156'];import importlib;P=importlib.import_module('prepg');L=np.load(S+'mix/lm.npy');L=L*np.float32([1087/480,1920/848,1])-np.float32([3,0,0])
def save(n,im): cv2.imwrite(D+f'f{n:05d}.jpg',im,[1,93])
last=None;ex=ThreadPoolExecutor(3)
for n,(k,f) in enumerate(M):
    if W and n not in W: continue
    if k=='S': continue
    i=int(round(f));im=grade(H(i));ex.submit(save,n,im);t=n/30
    if seg['name'][3]>t>=pc-.04 or seg['focus'][2]-.01<=t<seg['focus'][3]:
        m=P.masks(im,L[i]);a=cv2.resize(m.max(0) if m.ndim==3 else m,(1080,1920),interpolation=cv2.INTER_CUBIC).astype(np.float32)/255
        a=cv2.ximgproc.guidedFilter(im,a,12,1e-4) if hasattr(cv2,'ximgproc') else cv2.GaussianBlur(a,(0,0),1.2)
        a=np.clip((a-.35)/.4,0,1);cv2.imwrite(D+f'p{n:05d}.webp',np.dstack([im,(a*255).astype(np.uint8)]),[cv2.IMWRITE_WEBP_QUALITY,92])
while True:
    k,f=v.read()
    if not k:break
    if i>10**6:break
    G.setdefault(len(G),f if len(G) in need else None)
for n,(k,f) in enumerate(M):
    if k=='S' and (not W or n in W): ex.submit(save,n,G[int(round(f))])
B=[grade(H(i)).astype(np.float32) for i in range(393,406)]   # he listens: his silent half second, slowed and swung back and forth
for j in range(80):
    u=6-6*np.cos(j/80*2*np.pi*1.5);a=int(u);b=min(12,a+1);cv2.imwrite(D+f'l{j:05d}.jpg',np.clip(B[a]*(1-u+a)+B[b]*(u-a),0,255).astype(np.uint8),[1,93])
ex.shutdown();print('done',len(os.listdir(D)))
