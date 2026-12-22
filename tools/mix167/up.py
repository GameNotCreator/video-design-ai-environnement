"""podcast frames 480x848 -> 1080x1920 with Real-ESRGAN general-x4v3 (BSD-3), half blended with a plain upscale so skin keeps its grain"""
import torch,torch.nn as nn,numpy as np,cv2,json,time,os,subprocess
torch.set_num_threads(4);os.makedirs('h',exist_ok=True)
class SR(nn.Module):
    def __init__(s,nf=64,nc=32,up=4):
        super().__init__();b=[nn.Conv2d(3,nf,3,1,1),nn.PReLU(nf)]
        for _ in range(nc): b+=[nn.Conv2d(nf,nf,3,1,1),nn.PReLU(nf)]
        s.body=nn.ModuleList(b+[nn.Conv2d(nf,3*up*up,3,1,1)]);s.up=nn.PixelShuffle(up)
    def forward(s,x):
        o=x
        for l in s.body:o=l(o)
        return s.up(o)+nn.functional.interpolate(x,scale_factor=4,mode='nearest')
m=SR();m.load_state_dict(torch.load('esr.pth',map_location='cpu')['params']);m=m.eval().to(memory_format=torch.channels_last)
need=sorted({int(round(f)) for k,f in json.load(open('tl.json'))['map'] if k=='H'}|set(range(392,408)));need=[i for i in need if not os.path.exists(f'h/{i:05d}.jpg')]
v=cv2.VideoCapture('src.mp4');F={};i=0
while i<=need[-1]:
    f=v.read()[1]
    if i in need:F[i]=f
    i+=1
t=time.time();fit=lambda q:cv2.resize(q,(1087,1920),interpolation=cv2.INTER_AREA if q.shape[0]>1920 else cv2.INTER_LANCZOS4)[:,3:1083]
with torch.no_grad(),torch.autocast('cpu',dtype=torch.bfloat16):
    for n,i in enumerate(need):
        x=torch.from_numpy(F[i][...,::-1].copy()).permute(2,0,1)[None].float()/255;y=m(x.to(memory_format=torch.channels_last))[0].float().clamp(0,1).permute(1,2,0).numpy()[...,::-1]
        a=fit((y*255).astype(np.uint8)).astype(np.float32);b=fit(F[i]).astype(np.float32);cv2.imwrite(f'h/{i:05d}.jpg',np.clip(a*.72+b*.28,0,255).astype(np.uint8),[1,95])
        if n in(4,60): print(len(need),'frames',round((time.time()-t)/(n+1),2),'s each',flush=True)
print('done',round(time.time()-t))
