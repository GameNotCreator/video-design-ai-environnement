# RVM resnet50 matting on the 720x1280 source, alpha -> grayscale lossless video
import onnxruntime as ort,cv2,numpy as np,sys,subprocess
so=ort.SessionOptions();so.intra_op_num_threads=4
s=ort.InferenceSession(sys.argv[1],so);c=cv2.VideoCapture(sys.argv[2]);
W,H=720,1280
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','gray','-s',f'{W}x{H}','-r','30','-i','-','-c:v','ffv1',sys.argv[3]],stdin=subprocess.PIPE)
rec=[np.zeros([1,1,1,1],np.float32)]*4;n=0
import time;t=time.time()
f0=None
def run(f,rec):
    x=cv2.cvtColor(f,cv2.COLOR_BGR2RGB).transpose(2,0,1)[None].astype(np.float32)/255
    o=s.run(None,dict(src=x,r1i=rec[0],r2i=rec[1],r3i=rec[2],r4i=rec[3],downsample_ratio=np.array([.4],np.float32)));return o[1][0,0],o[2:]
while 1:
    ok,f=c.read()
    if not ok:break
    if n==0:
        for _ in range(8):_,rec=run(f,rec)
    a,rec=run(f,rec);p.stdin.write((a*255).round().clip(0,255).astype(np.uint8).tobytes());n+=1
    if n%50==0:print(n,time.time()-t,flush=True)
p.stdin.close();p.wait();print('done',n)
