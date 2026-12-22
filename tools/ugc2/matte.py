"""matte.py <id>: MODNet matte of video/video-<id>/assets/footage.mp4 -> matte.mp4 (grey, 540x960).
Model: huggingface.co/Xenova/modnet onnx/model.onnx (Apache 2.0) -> .tools/modnet.onnx"""
import onnxruntime as o,numpy as np,subprocess,sys,os
from scipy.ndimage import gaussian_filter
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/'
k=sys.argv[1];V=R+f'video/video-{k}/assets/';lim=int(sys.argv[2]) if len(sys.argv)>2 else 10**9
so=o.SessionOptions();so.intra_op_num_threads=1;m=o.InferenceSession(R+'.tools/modnet.onnx',so)
W,H=1080,1920;w,h=384,672;aw,ah=540,960
p=subprocess.Popen(['ffmpeg','-v','error','-i',V+'footage.mp4','-vf',f'scale={w}:{h}:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
q=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','gray','-s',f'{w}x{h}','-r','30','-i','-','-vf',f'scale={aw}:{ah}:flags=bicubic','-c:v','libx264','-crf','12','-preset','veryfast','-pix_fmt','yuv420p',V+'matte.mp4'],stdin=subprocess.PIPE)
buf=[];n=0
def put(a): q.stdin.write((np.clip(a,0,1)*255).astype(np.uint8).tobytes())
while n<lim:
    b=p.stdout.read(w*h*3)
    if len(b)<w*h*3: break
    x=(np.frombuffer(b,np.uint8).reshape(1,h,w,3).transpose(0,3,1,2).astype(np.float32)/255-.5)/.5
    buf.append(m.run(None,{'input':x})[0][0,0]);n+=1
A=np.stack(buf)
# one-frame flicker fix (OFD): if neighbours agree but this frame differs, take their mean
f=(np.abs(A[2:]-A[:-2])<.1)&(np.abs(A[1:-1]-A[:-2])>.1)&(np.abs(A[1:-1]-A[2:])>.1);A[1:-1]=np.where(f,(A[2:]+A[:-2])/2,A[1:-1])
for a in A: put(a)
q.stdin.close();q.wait();print(k,n)
