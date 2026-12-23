"""A-roll 720x1280 -> 1080x1920 frames: reframed x1.8, face restored with Real-ESRGAN general-x4v3 (half blend), clean cut-out of the head,
blurred copy under the full inserts.  frames.py <src.mp4> <alpha.mkv> <esr.onnx> <outdir>"""
import onnxruntime as ort,cv2,numpy as np,sys,time,os
src,al,esr,out=sys.argv[1:5];so=ort.SessionOptions();so.intra_op_num_threads=4;s=ort.InferenceSession(esr,so)
X,Y,W,H=60,203,600,1067;K=1.8
INS=[(28.17,34.57),(34.57,38.81)]          # full inserts: the picture is blurred, no need to restore the face
a=cv2.VideoCapture(src);b=cv2.VideoCapture(al);n=int(os.environ.get('N0',0))-1;t0=time.time()
fx0,fy0,fx1,fy1=225,525,495,850
mask=np.zeros((fy1-fy0,fx1-fx0),np.float32);mask[14:-14,14:-14]=1;mask=cv2.GaussianBlur(mask,(0,0),6)
up=lambda q:cv2.resize(q,(1080,1920),interpolation=cv2.INTER_LANCZOS4)
while 1:
    ok,f=a.read();ok2,m=b.read()
    if not ok or not ok2:break
    n+=1;t=n/30;p=f'{out}/{n:05d}'
    if os.path.exists(p+'.jpg'):continue
    ins=any(x+.2<t<y-.05 for x,y in INS)
    big=up(f[Y:Y+H,X:X+W]).astype(np.float32)
    if ins:
        z=cv2.GaussianBlur(big,(0,0),17).clip(0,255).astype(np.uint8);cv2.imwrite(p+'.jpg',z,[1,92])
        if t<28.52 or t<34.92 and t>34.47 or t>38.47:cv2.imwrite(p+'b.jpg',z,[1,92])          # main.js asks for the b copy near the cuts
        continue
    q=f[fy0:fy1,fx0:fx1];r=s.run(None,{'in':q[...,::-1].transpose(2,0,1)[None].astype(np.float32)/255})[0][0].transpose(1,2,0)[...,::-1].clip(0,1)*255
    w,h=round(q.shape[1]*K),round(q.shape[0]*K);ox,oy=round((fx0-X)*K),round((fy0-Y)*K)
    r=cv2.resize(r,(w,h),interpolation=cv2.INTER_AREA);mm=cv2.resize(mask,(w,h))[...,None]*.55
    big[oy:oy+h,ox:ox+w]=big[oy:oy+h,ox:ox+w]*(1-mm)+r*mm
    big+= .25*(big-cv2.GaussianBlur(big,(0,0),2.2))
    big=big.clip(0,255)
    A=cv2.resize(m[Y:Y+H,X:X+W,0],(1080,1920),interpolation=cv2.INTER_CUBIC).astype(np.float32).clip(0,255)/255
    y0,y1=440,860;A=((A[y0:y1]-.08)/.86).clip(0,1);C=big[y0:y1]
    # foreground colour without the wall in the hair edges (blur fusion)
    A3=A[...,None];bl=lambda z,k:cv2.blur(z,(k,k))
    bA=bl(A,45)[...,None];F=bl(C*A3,45)/(bA+1e-4);B=bl(C*(1-A3),45)/(1-bA+1e-4);F=(F+A3*(C-A3*F-(1-A3)*B)).clip(0,255)
    bA=bl(A,7)[...,None];F2=bl(F*A3,7)/(bA+1e-4);F=np.where(A3>.97,C,(F2+A3*(C-A3*F2-(1-A3)*B)).clip(0,255))
    cv2.imwrite(p+'.jpg',big.astype(np.uint8),[1,94]);cv2.imwrite(p+'.webp',np.dstack([F,A*255]).clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,94])
    if 27.0<t<28.52 or 34.47<t<34.92 or 38.5<t<39.1: cv2.imwrite(p+'b.jpg',cv2.GaussianBlur(big,(0,0),17).astype(np.uint8),[1,92])
    if n%100==0:print(n,round(time.time()-t0),flush=True)
print('done',n+1)
