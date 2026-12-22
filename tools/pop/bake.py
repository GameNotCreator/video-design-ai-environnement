"""take.mp4 (720x1280) -> fr/%05d.jpg (1296x2304, x1.8, face restored at half blend) and fr/%05d.webp (cut-out of the person, region x 36..684, y 492..1132 of the source -> 1166x1152)
bake.py <work dir> <take.mp4> <start> <end>   (work dir: esr.onnx, alpha.mkv; writes <work dir>/fr)"""
import onnxruntime as ort,cv2,numpy as np,sys,time,os,subprocess
S=sys.argv[1].rstrip('/')+'/';TAKE=sys.argv[2];i0,i1=int(sys.argv[3]),int(sys.argv[4]);os.makedirs(S+'fr',exist_ok=True)
so=ort.SessionOptions();so.intra_op_num_threads=int(os.environ.get('TH','2'));s=ort.InferenceSession(S+'esr.onnx',so);K=1.8;X,Y,W,H=36,492,648,640
fx0,fy0,fx1,fy1=225,525,495,850
mask=np.zeros((fy1-fy0,fx1-fx0),np.float32);mask[14:-14,14:-14]=1;mask=cv2.GaussianBlur(mask,(0,0),6)
a=cv2.VideoCapture(TAKE);b=cv2.VideoCapture(S+'alpha.mkv');n=-1;t0=time.time()
while 1:
    ok,f=a.read();ok2,m=b.read();n+=1
    if not ok or n>=i1:break
    if n<i0 or os.path.exists(S+f'fr/{n:05d}.webp'):continue
    big=cv2.resize(f,(1296,2304),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)
    q=f[fy0:fy1,fx0:fx1];r=s.run(None,{'in':q[...,::-1].transpose(2,0,1)[None].astype(np.float32)/255})[0][0].transpose(1,2,0)[...,::-1].clip(0,1)*255
    w,h=round(q.shape[1]*K),round(q.shape[0]*K);ox,oy=round(fx0*K),round(fy0*K)
    r=cv2.resize(r,(w,h),interpolation=cv2.INTER_AREA);mm=cv2.resize(mask,(w,h))[...,None]*.55
    big[oy:oy+h,ox:ox+w]=big[oy:oy+h,ox:ox+w]*(1-mm)+r*mm
    big+=.25*(big-cv2.GaussianBlur(big,(0,0),2.2));big=big.clip(0,255)
    x0,y0,ww,hh=round(X*K),round(Y*K),round(W*K),round(H*K)
    A=cv2.resize(m[...,0],(ww,hh),interpolation=cv2.INTER_CUBIC).astype(np.float32).clip(0,255)/255;A=((A-.08)/.86).clip(0,1);C=big[y0:y0+hh,x0:x0+ww]
    A3=A[...,None];bl=lambda z,k:cv2.blur(z,(k,k))
    bA=bl(A,45)[...,None];F=bl(C*A3,45)/(bA+1e-4);B=bl(C*(1-A3),45)/(1-bA+1e-4);F=(F+A3*(C-A3*F-(1-A3)*B)).clip(0,255)
    bA=bl(A,7)[...,None];F2=bl(F*A3,7)/(bA+1e-4);F=np.where(A3>.97,C,(F2+A3*(C-A3*F2-(1-A3)*B)).clip(0,255))
    cv2.imwrite(S+f'fr/{n:05d}.jpg',big.astype(np.uint8),[1,92]);cv2.imwrite(S+f'fr/{n:05d}.webp',np.dstack([F,A*255]).clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92])
    if n%100==0:print(n,round(time.time()-t0),flush=True)
print('done',i0,i1,round(time.time()-t0))
