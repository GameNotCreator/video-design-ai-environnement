"""take.mp4 (720p) + out/seq.npy -> out/fr/%05d.jpg (1080x1920 picture), .webp (cut-out of the head and hands over the panels), b.jpg (blurred, under the full inserts)
frames.py <rvm.onnx> <esr.onnx> [first] [last]"""
import os; os.environ['OPENVINO_TELEMETRY']='0'
import cv2,numpy as np,sys,json,time,openvino as ov
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.makedirs(H+'/out/fr',exist_ok=True)
T=json.load(open(H+'/out/timeline.json')); P=np.load(H+'/out/seq.npy'); N=len(P); a0=int(sys.argv[3]) if len(sys.argv)>3 else 0; a1=int(sys.argv[4]) if len(sys.argv)>4 else N
pl={k:(a,b) for k,a,b in T['plans']}
X,Y,W,HH=112,277,514,914; K=1080/W                                 # reference framing: head top at 29 % of the height, desk edge near 83 %
FULL=[pl['P13'],(pl['P16'][0],pl['P17'][1])]                       # full inserts: background blurred from their 2nd frame, sharp again by a cut
blurred=lambda n:any(a+1<=n<b for a,b in FULL); panel=lambda n:not any(a<=n<b for a,b in FULL+[pl['P11']])
cap=cv2.VideoCapture(H+'/assets/take.mp4'); C_={}; pos=[-1]
class Take:                                                        # sequential reader with a short memory
    def __getitem__(s,i):
        while pos[0]<i:
            ok,f=cap.read(); pos[0]+=1
            if not ok: return C_[max(C_)]
            C_[pos[0]]=f; C_.pop(pos[0]-12,None)
        return C_[i]
F=Take()
dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
def at(p):
    i=int(np.floor(p+1e-3)); u=float(p-i)
    if u<.06: return F[i]
    if u>.94: return F[i+1]
    a,b=F[i],F[i+1]; ga,gb=cv2.cvtColor(a,6),cv2.cvtColor(b,6); fl=dis.calc(ga,gb,None); bl=dis.calc(gb,ga,None)
    if np.percentile(np.hypot(fl[...,0],fl[...,1]),99.3)>15: return a if u<.5 else b                # fast gesture: a real frame, an in-between would tear
    gy,gx=np.mgrid[0:a.shape[0],0:a.shape[1]].astype(np.float32)
    wa=cv2.remap(a,gx-fl[...,0]*u,gy-fl[...,1]*u,1,borderMode=1).astype(np.float32); wb=cv2.remap(b,gx-bl[...,0]*(1-u),gy-bl[...,1]*(1-u),1,borderMode=1).astype(np.float32)
    return (wa*(1-u)+wb*u).round().astype(np.uint8)
core=ov.Core(); cfg={'INFERENCE_PRECISION_HINT':'bf16','PERFORMANCE_HINT':'LATENCY'}
ry0,ry1=70,790                                                     # rows of the crop that are restored (person), feathered into the plain upscale
m=core.read_model(sys.argv[2]); m.reshape([1,3,ry1-ry0,W]); esr=core.compile_model(m,'CPU',cfg)
import onnxruntime as ort; so=ort.SessionOptions(); so.intra_op_num_threads=4; rvm=ort.InferenceSession(sys.argv[1],so)
rec=[np.zeros([1,1,1,1],np.float32)]*4; ds=np.array([.4],np.float32)
def matte(f):
    global rec
    x=f[...,::-1].transpose(2,0,1)[None].astype(np.float32)/255; o=rvm.run(None,dict(src=x,r1i=rec[0],r2i=rec[1],r3i=rec[2],r4i=rec[3],downsample_ratio=ds)); rec=o[2:]; return o[1][0,0]
up=lambda q,i=cv2.INTER_LANCZOS4:cv2.resize(q,(1080,1920),interpolation=i)
fe=np.zeros((ry1-ry0,W),np.float32); fe[24:-24]=1; fe=cv2.GaussianBlur(fe,(0,0),9); fe=cv2.resize(fe,(1080,round((ry1-ry0)*K)))[...,None]*.5
bl=lambda z,k:cv2.blur(z,(k,k)); t0=time.time()
FY0,FY1=300,1000                                                   # the cut-out only lives where panels can be (to the chin)
warm=False
for n in range(a0,a1):
    f=at(P[n]); out=f'{H}/out/fr/{n:05d}'; q=f[Y:Y+HH,X:X+W]
    if panel(n) or panel(min(n+4,N-1)):
        if not warm:
            for _ in range(6): matte(f)
            warm=True
        al=matte(f)
    big=up(q).astype(np.float32)
    if blurred(n): cv2.imwrite(out+'.jpg',cv2.GaussianBlur(big,(0,0),15).clip(0,255).astype(np.uint8),[1,93]); continue
    r=esr([q[ry0:ry1,:,::-1].transpose(2,0,1)[None].astype(np.float32)/255])[0][0].transpose(1,2,0)[...,::-1].clip(0,1).astype(np.float32)*255
    y0=round(ry0*K); h=fe.shape[0]; r=cv2.resize(r,(1080,h),interpolation=cv2.INTER_AREA)
    big[y0:y0+h]=big[y0:y0+h]*(1-fe)+r*fe; big+=.22*(big-cv2.GaussianBlur(big,(0,0),2)); big=big.clip(0,255)
    cv2.imwrite(out+'.jpg',big.astype(np.uint8),[1,95])
    if panel(n):
        A=up(al[Y:Y+HH,X:X+W],cv2.INTER_CUBIC)[FY0:FY1]; A=((A-.14)/.80).clip(0,1); C=big[FY0:FY1]; A3=A[...,None]
        ba=bl(A,45)[...,None]; G=bl(C*A3,45)/(ba+1e-4); B=bl(C*(1-A3),45)/(1-ba+1e-4); G=(G+A3*(C-A3*G-(1-A3)*B)).clip(0,255)      # hair colour without the wall (blur fusion)
        ba=bl(A,7)[...,None]; G2=bl(G*A3,7)/(ba+1e-4); G=np.where(A3>.97,C,(G2+A3*(C-A3*G2-(1-A3)*B)).clip(0,255))
        cv2.imwrite(out+'.webp',np.dstack([G,A*255]).clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,95])
    if n%60==0: print(n,round(time.time()-t0,1),flush=True)
print('done',a1-a0,round(time.time()-t0,1))
