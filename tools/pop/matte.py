# RVM on the person region only (crop 40..700 x 500..1120 of 720x1280), alpha -> lossless gray
import onnxruntime as ort,cv2,numpy as np,sys,subprocess,time
so=ort.SessionOptions();so.intra_op_num_threads=4;s=ort.InferenceSession(sys.argv[1],so);c=cv2.VideoCapture(sys.argv[2]);X,Y,W,H=36,492,648,640
lim=int(sys.argv[4]) if len(sys.argv)>4 else 10**9
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','gray','-s',f'{W}x{H}','-r','30','-i','-','-c:v','ffv1',sys.argv[3]],stdin=subprocess.PIPE)
rec=[np.zeros([1,1,1,1],np.float32)]*4;n=0;t=time.time()
def run(f,rec):
    x=cv2.cvtColor(f,cv2.COLOR_BGR2RGB).transpose(2,0,1)[None].astype(np.float32)/255
    o=s.run(None,dict(src=x,r1i=rec[0],r2i=rec[1],r3i=rec[2],r4i=rec[3],downsample_ratio=np.array([.6],np.float32)));return o[1][0,0],o[2:]
while n<lim:
    ok,f=c.read()
    if not ok:break
    f=f[Y:Y+H,X:X+W]
    if n==0:
        for _ in range(8):_,rec=run(f,rec)
    a,rec=run(f,rec);p.stdin.write((a*255).round().clip(0,255).astype(np.uint8).tobytes());n+=1
    if n%100==0:print(n,round(time.time()-t),flush=True)
p.stdin.close();p.wait();print('done',n,round(time.time()-t))
