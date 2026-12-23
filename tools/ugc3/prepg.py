"""prepg.py <id>: soft masks from MediaPipe selfie multiclass (Apache 2.0) on overlapping squares -> v3/segg/<id>.npz (hair, clothes, skin, other), 224x128 x2 finer"""
import sys,time,numpy as np,cv2,mediapipe as mp,os
S='/tmp/claude-0/s/316158959075/scratchpad/';n=sys.argv[1];os.makedirs(S+'v3/segg',exist_ok=True)
o=mp.tasks.vision.ImageSegmenterOptions(base_options=mp.tasks.BaseOptions(model_asset_path=S+'v3/mp/selfie_multiclass.tflite'),running_mode=mp.tasks.vision.RunningMode.IMAGE,output_confidence_masks=True,output_category_mask=False)
seg=mp.tasks.vision.ImageSegmenter.create_from_options(o)
def one(im):
    r=seg.segment(mp.Image(image_format=mp.ImageFormat.SRGB,data=im[...,::-1].copy()));return np.stack([np.squeeze(c.numpy_view()) for c in r.confidence_masks])
W,H=256,448
def masks(im,l):
    """whole frame (squeezed) + squares around the head and the chest, feathered together"""
    A=np.stack([cv2.resize(c,(W,H)) for c in one(cv2.resize(im,(512,896),interpolation=cv2.INTER_AREA))]);w=np.full((H,W),.35,np.float32);A=A*w
    cx,cy=l[4,:2];s=np.linalg.norm(l[263,:2]-l[33,:2])*5.2;s=float(np.clip(s,560,1080))
    for yy in (cy-.1*s,cy+.62*s):
        x0=int(np.clip(cx-s/2,0,1080-s));y0=int(np.clip(yy-s/2,0,1920-s));q=int(s);c=one(cv2.resize(im[y0:y0+q,x0:x0+q],(512,512),interpolation=cv2.INTER_AREA))
        X0,Y0,Q=x0*W/1080,y0*H/1920,q*W/1080;M=np.float32([[Q/c.shape[2],0,X0],[0,q*H/1920/c.shape[1],Y0]]);f=np.minimum(np.minimum(np.arange(c.shape[2]),np.arange(c.shape[2])[::-1])[None],np.minimum(np.arange(c.shape[1]),np.arange(c.shape[1])[::-1])[:,None]).astype(np.float32);f=np.clip(f/(c.shape[1]*.12),0,1)
        fw=cv2.warpAffine(f,M,(W,H));A+=np.stack([cv2.warpAffine(k*f,M,(W,H)) for k in c]);w=w+fw
    A/=w;return (np.clip(np.stack([A[1],A[4],A[2]+A[3],A[5]]),0,1)*255).astype(np.uint8)
if __name__=='__main__':
    d=np.load(S+f'v3/seg/{n}.npz');L=d['l'];good=~np.isnan(L[:,0,0]);v=cv2.VideoCapture(S+f'cut/{n}.mp4');o=[];i=0;t=time.time();last=L[good][0]
    while True:
        k,im=v.read()
        if not k:break
        if good[i]: last=L[i]
        o.append(masks(im,last));i+=1
    np.savez(S+f'v3/segg/{n}.npz',m=np.stack(o),l=L);print(n,i,round((time.time()-t)/i,3),'s/frame',flush=True)
