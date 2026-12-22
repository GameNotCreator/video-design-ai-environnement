"""lips.py <id> <lang> [max frames]: re-draw the mouth so it says dub/<id>_<lang>.wav  (MuseTalk 1.5, CPU bf16)
in : dub/<id>_<lang>.json {map:[source frame (float) per output frame]}, dub/<id>_<lang>.wav, cut/<id>.mp4, v3/seg/<id>.npz
out: dub/<id>_<lang>_lips.mp4 (1080x1920@30, output timeline)"""
import sys,os,json,glob,time,math,subprocess,numpy as np,cv2,torch,warnings;warnings.filterwarnings('ignore')
os.environ['HF_HUB_OFFLINE']='1';sys.path[:0]=['/home/user/tmelyralab/musetalk','/tmp/claude-0/s/316158959075/scratchpad/v3']
from musetalk.models.unet import PositionalEncoding
from musetalk.utils.audio_processor import AudioProcessor
from diffusers import UNet2DConditionModel,AutoencoderKL
from transformers import WhisperModel
import look as K
if os.path.exists('/tmp/claude-0/s/316158959075/scratchpad/v3/hold') and not os.environ.get('GO'): sys.exit('held')
S='/tmp/claude-0/s/316158959075/scratchpad/';n,lg=sys.argv[1:3];lim=int(sys.argv[3]) if len(sys.argv)>3 else 10**9
D=S+f'v3/dub/{n}_{lg}';J=json.load(open(D+'.json'));mp=np.array(J['map'],np.float64)[:lim];TAG=os.environ.get('TAG','')
torch.set_num_threads(int(os.environ.get('T','4')));G=lambda r,f:glob.glob(f'/root/.cache/huggingface/hub/models--{r}/snapshots/*/{f}')[0]
u=UNet2DConditionModel(**json.load(open(G('TMElyralab--MuseTalk','musetalkV15/musetalk.json'))));u.load_state_dict(torch.load(G('TMElyralab--MuseTalk','musetalkV15/unet.pth'),map_location='cpu'));u=u.eval().to(memory_format=torch.channels_last)
v=AutoencoderKL.from_pretrained(os.path.dirname(G('stabilityai--sd-vae-ft-mse','config.json'))).eval().to(memory_format=torch.channels_last);sf=v.config.scaling_factor;pe=PositionalEncoding(384)
wd=os.path.dirname(G('openai--whisper-tiny','config.json'));ap=AudioProcessor(wd);wh=WhisperModel.from_pretrained(wd).eval()
with torch.no_grad(): fe,ln=ap.get_audio_feature(D+'.wav');au=ap.get_whisper_chunk(fe,'cpu',torch.float32,wh,ln,fps=30)
SH=int(os.environ.get('SHIFT','3'))   # early on purpose: lag.py measures each video afterwards, relip.py puts it back in time
au=torch.cat([au[SH:],au[-1:].repeat(SH+max(0,len(mp)-len(au)),1,1)])
OFF=int(os.environ.get('OFF','0'));au=au[OFF:];mp=mp[OFF:]
L0=np.load(S+f'v3/seg/{n}.npz')['l'];L=K.smooth_lm(L0,[round(c*30) for c in json.load(open(S+f'cut/{n}.json'))['cuts']])
# reference picture for each frame: near in time and in head pose, but with the mouth closed, so the old words do not leak
CU=sorted({0,len(L)}|{round(c*30) for c in json.load(open(S+f'cut/{n}.json'))['cuts']})
op=np.linalg.norm(L[:,14,:2]-L[:,13,:2],axis=1)/np.linalg.norm(L[:,152,:2]-L[:,10,:2],axis=1)
yaw=(L[:,4,0]-(L[:,234,0]+L[:,454,0])/2)/(L[:,454,0]-L[:,234,0]);pit=(L[:,4,1]-L[:,10,1])/(L[:,152,1]-L[:,10,1])
def refof(x):
    i=min(len(L)-1,int(round(x)))
    if os.environ.get('REF','1')=='0': return i
    a=max(c for c in CU if c<=i);b=min(c for c in CU if c>i);j=np.arange(max(a,i-60),min(b,i+60));return int(j[np.argmin(op[j]*6+np.abs(yaw[j]-yaw[i])*5+np.abs(pit[j]-pit[i])*8+np.abs(j-i)*.0004)])
RF=[refof(x) for x in mp]
# frames of the cut clip, fractional positions interpolated along the optical flow
cap=cv2.VideoCapture(S+f'cut/{n}.mp4');need=sorted({int(math.floor(x)) for x in mp}|{min(len(L)-1,int(math.ceil(x))) for x in mp}|set(RF));src={};i=0
import threading
def grab():
    global i
    ok,f=cap.read();i+=1;return f
store={}
want=set(need)
while i<=max(need):
    f=grab()
    if f is None: break
    if i-1 in want: store[i-1]=cv2.imencode('.jpg',f,[1,97])[1]
dec=lambda k:cv2.imdecode(store[min(k,max(store))],1)
dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);X,Y=np.meshgrid(np.arange(1080,dtype=np.float32),np.arange(1920,dtype=np.float32))
def frame(x):
    a=int(math.floor(x));b=min(a+1,max(store));p=np.float32(x-a)
    if p<.12 or a==b or b not in store: return dec(a)
    if p>.88: return dec(b)
    A,B=dec(a),dec(b);s=lambda q:cv2.cvtColor(cv2.resize(q,(540,960),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY)
    if np.abs(s(A).astype(np.int16)-s(B)).mean()>14: return A if p<.5 else B     # a cut
    F=cv2.resize(dis.calc(s(A),s(B),None),(1080,1920))*2
    return cv2.addWeighted(cv2.remap(A,X-F[...,0]*p,Y-F[...,1]*p,1),1-p,cv2.remap(B,X+F[...,0]*(1-p),Y+F[...,1]*(1-p),1),p,0)
lm=lambda x:(1-(x-math.floor(x)))*L[int(math.floor(x))]+(x-math.floor(x))*L[min(len(L)-1,int(math.floor(x))+1)]
def box(l):
    o=l[K.OVAL,:2];y2=l[[152,148,377],1].max();r=l[[5,195],1].mean();h=y2-r;return np.array([o[:,0].min(),r-h,o[:,0].max(),y2+.045*2*h])
q=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','12','-pix_fmt','yuv420p','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',D+TAG+'_lips.mp4'],stdin=subprocess.PIPE)
nm=lambda a:torch.from_numpy(np.ascontiguousarray(a[...,::-1])).permute(0,3,1,2).float()/127.5-1
t0=time.time();B=8
ZR={}
with torch.no_grad(),torch.autocast('cpu',dtype=torch.bfloat16):
    for s in range(0,len(mp),B):
        xs=mp[s:s+B];fr=[frame(x) for x in xs];ls=[lm(x) for x in xs];bx=[np.round(box(l)).astype(int) for l in ls];cr=[]
        for f,b in zip(fr,bx):
            b[0]=max(0,b[0]);b[1]=max(0,b[1]);b[2]=min(1080,b[2]);b[3]=min(1920,b[3]);cr.append(cv2.resize(f[b[1]:b[3],b[0]:b[2]],(256,256),interpolation=cv2.INTER_AREA))
        new=sorted(set(RF[s:s+B])-set(ZR));rc=[]   # each reference picture is encoded once
        for j in new:
            b=np.round(box(L[j])).astype(int);f=dec(j);rc.append(cv2.resize(f[max(0,b[1]):b[3],max(0,b[0]):b[2]],(256,256),interpolation=cv2.INTER_AREA))
        if new:
            for j,zr in zip(new,v.encode(nm(np.stack(rc))).latent_dist.mode()): ZR[j]=zr
        im=nm(np.stack(cr));ma=im.clone();ma[:,:,128:]=-1
        z=torch.cat([v.encode(ma).latent_dist.mode(),torch.stack([ZR[j] for j in RF[s:s+B]])],1)*sf
        o=u(z,torch.tensor([0]),encoder_hidden_states=pe(au[s:s+len(xs)])).sample
        r=(v.decode(o/sf).sample.float()/2+.5).clamp(0,1).permute(0,2,3,1).numpy()[...,::-1]
        for f,b,l,g,c in zip(fr,bx,ls,r,cr):
            w,h=b[2]-b[0],b[3]-b[1];g=g.astype(np.float32);c=c.astype(np.float32)/255
            # same light as the original: match the low frequencies of the cheeks
            g=g+cv2.GaussianBlur(np.where(np.arange(256)[:,None,None]<150,c-g,0).astype(np.float32),(0,0),40)*.8
            G_=cv2.resize(g,(w,h),interpolation=cv2.INTER_CUBIC);G_=np.clip(G_+.75*(G_-cv2.GaussianBlur(G_,(0,0),w/256*1.3)),0,1)
            k=(l[263,:2]-l[33,:2]);k=np.linalg.norm(k);ol=l[K.OVAL,:2].copy();ce=l[13,:2]
            lo=np.array([l[i,:2] for i in (234,93,132,58,172,136,150,149,176,148,152,377,400,378,379,365,397,288,361,323,454)]);lo=ce+(lo-ce)*np.array([.93,1.0]);lo[5:16,1]+=k*.03
            top=[l[i,:2] for i in (425,327,2,98,205)]
            M=np.zeros((h,w),np.uint8);cv2.fillPoly(M,[np.round((np.vstack([lo[1:-1],top])-b[:2])*16).astype(np.int32)],255,cv2.LINE_AA,4);M=cv2.GaussianBlur(M.astype(np.float32)/255,(0,0),k*.045)
            M[-2:]=0;P=f[b[1]:b[3],b[0]:b[2]].astype(np.float32)/255;P=P*(1-M[...,None])+G_*M[...,None];f=f.copy();f[b[1]:b[3],b[0]:b[2]]=(np.clip(P,0,1)*255+.5).astype(np.uint8);q.stdin.write(f.tobytes())
        if s%80==0: print(n,lg,s,'/',len(mp),round((time.time()-t0)/(s+len(xs)),2),'s/frame',flush=True)
q.stdin.close();q.wait();print('done',n,lg,len(mp),round(time.time()-t0),flush=True)
