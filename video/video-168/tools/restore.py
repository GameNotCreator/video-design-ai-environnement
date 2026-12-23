"""v2: the client's new export (480x848, new voice) shows the same shoot as the first take (720x1280), slowed by 17 frames between A and B.
Outside A-B: the matching 720p frame. Inside: the new frame's motion with the 720p frame's detail (optical flow).
restore.py <take720.mp4> <take_v2.mp4> <out.mkv> [first last]"""
import cv2,numpy as np,sys,subprocess
old,new,out=sys.argv[1:4];A,B,D=763,843,17
def load(p):
    c=cv2.VideoCapture(p);o=[]
    while 1:
        ok,f=c.read()
        if not ok:return o
        o.append(f)
O=load(old);N=load(new);n0,n1=(int(x) for x in sys.argv[4:6]) if len(sys.argv)>5 else (0,len(N)-1)
sift=cv2.SIFT_create(4000);kb,db=sift.detectAndCompute(N[150],None);ka,da=sift.detectAndCompute(O[150],None)
m=[a for a,b in cv2.BFMatcher().knnMatch(db,da,k=2) if a.distance<.75*b.distance]
M,_=cv2.estimateAffinePartial2D(np.float32([kb[x.queryIdx].pt for x in m]),np.float32([ka[x.trainIdx].pt for x in m]),ransacReprojThreshold=2)
warp=lambda f:cv2.warpAffine(f,M,(720,1280),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
bl=lambda f:cv2.GaussianBlur(f,(0,0),1.8).astype(np.float32);g=lambda f:cv2.cvtColor(f.clip(0,255).astype(np.uint8),6)
off=np.mean([bl(O[i])-bl(warp(N[i])) for i in range(100,700,40)],0)
yy,xx=np.mgrid[0:1280,0:720].astype(np.float32);dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','720x1280','-r','30','-i','-','-c:v','ffv1',out],stdin=subprocess.PIPE);w=[]
for i in range(n0,n1+1):
    if i<A:r=O[i]
    elif i>=B:r=O[min(i-D,len(O)-1)]
    else:
        t=bl(warp(N[i]))+off;c=range(max(A-3,i-D-2),min(i+1,B-D+3));j=min(c,key=lambda k:np.abs(bl(O[k])[640:1140]-t[640:1140]).mean())
        f=dis.calc(g(t),g(bl(O[j])),None);f=cv2.GaussianBlur(f,(0,0),2);q=cv2.remap(O[j],xx+f[...,0],yy+f[...,1],cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
        e=np.abs(bl(q)-t).mean(2);k=cv2.GaussianBlur(((e-9)/10).clip(0,1),(0,0),3)[...,None]          # where the flow fails, keep the new frame
        r=(q*(1-k)+(warp(N[i])+off)*k).clip(0,255).astype(np.uint8);w.append((i,j,round(float(e.mean()),2),round(float(k.mean()*100),2)))
    p.stdin.write(r.tobytes())
p.stdin.close();p.wait();print(w)
