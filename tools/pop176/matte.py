"""RVM resnet50 matte: matte.py <onnx> <src> <out dir> <first> <last> — alpha PNG per frame (540x960), warm start on the first frame"""
import sys,cv2,numpy as np,onnxruntime as ort,time,os
m,src,out,a,b=sys.argv[1:6];a=int(a);b=int(b)
so=ort.SessionOptions();so.intra_op_num_threads=1;so.inter_op_num_threads=1;s=ort.InferenceSession(m,so)
c=cv2.VideoCapture(src);n=-1;rec=[np.zeros([1,1,1,1],np.float32)]*4;t=time.time()
def run(f,rec):
    x=cv2.resize(f,(720,1280),interpolation=cv2.INTER_AREA)[...,::-1].transpose(2,0,1)[None].astype(np.float32)/255
    o=s.run(None,dict(src=x,r1i=rec[0],r2i=rec[1],r3i=rec[2],r4i=rec[3],downsample_ratio=np.array([.4],np.float32)));return o[1][0,0],o[2:]
while n<b:
    ok,f=c.read()
    if not ok:break
    n+=1
    if n<a:continue
    if n==a:
        for _ in range(6):_,rec=run(f,rec)
    al,rec=run(f,rec);cv2.imwrite(f'{out}/{n:05d}.png',(al*255).round().clip(0,255).astype(np.uint8))
    if (n-a) in (20,): print(a,(time.time()-t)/(n-a+7),'s/frame',flush=True)
print('done',a,n,round(time.time()-t))
