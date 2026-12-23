"""clean.py <key>: remove from the cut-out person (v2/fr/<key>/p*.webp) the pieces that are not attached to the body, and the flash of white wall kept by the matte in video 155"""
import sys,glob,os,shutil,numpy as np,cv2
from PIL import Image
k=sys.argv[1];R=f'/tmp/claude-0/s/316158959075/scratchpad/v2/fr/{k}/';B=R.rstrip('/')+'_raw/';os.makedirs(B,exist_ok=True);done=[]
for f in sorted(glob.glob(R+'p*.webp')):
    im=np.asarray(Image.open(f).convert('RGBA'));a=im[...,3];kill=np.zeros(a.shape,np.uint8)
    n,l,s,c=cv2.connectedComponentsWithStats((a>40).astype(np.uint8))
    if n>2:
        m=1+int(np.argmax(s[1:,4]));ot=((l>0)&(l!=m)).astype(np.uint8)
        if ot.sum()>100: kill=cv2.dilate(ot,np.ones((31,31),np.uint8))&(1-cv2.dilate((l==m).astype(np.uint8),np.ones((3,3),np.uint8)))
    if k.startswith('155') and 140<=int(f[-10:-5])<=149:      # cream white patch by the neck: brighter and less blue than the rim light
        z=np.zeros_like(kill);x0,x1,y0,y1=215,330,440,545;q=im[y0:y1,x0:x1].astype(int);w=((q[...,0]>228)&(q[...,2]-q[...,0]<16)&(q[...,3]>40)).astype(np.uint8)
        if w.sum()>30: z[y0:y1,x0:x1]=cv2.dilate(w,np.ones((7,7),np.uint8));kill|=z
    if kill.any():
        b=B+os.path.basename(f)
        if not os.path.exists(b): shutil.copy(f,b)
        o=im.copy();o[...,3]=(a*(1-cv2.GaussianBlur(kill.astype(np.float32),(0,0),1.2))).astype(np.uint8);o[...,3][kill>0]=0;Image.fromarray(o).save(f,quality=92,method=2);done.append(f[-10:-5])
print(k,len(done),'frames cleaned',' '.join(done))
