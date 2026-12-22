"""head centre x (mirrored, 0..1) per output frame from the matte, smoothed inside each phrase -> tools/remotion/src/ugc2/track.json"""
import json,os,subprocess,numpy as np
from scipy.ndimage import gaussian_filter1d as g1
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/';V=lambda n:R+f'video/video-{n}/assets/';Q=R+'tools/remotion/src/ugc2/';T=json.load(open(Q+'timeline.json'));O={}
for n in ('155','158'):
    w,h=135,240;d=subprocess.run(['ffmpeg','-v','error','-i',V(n)+'matte.mp4','-vf',f'scale={w}:{h},hflip','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout
    A=np.frombuffer(d,np.uint8).reshape(-1,h,w)>128;c=[]
    for a in A:
        ys=np.where(a[:,8:-8].sum(1)>8)[0];y0=ys[0] if len(ys) else 40;b=a[y0:y0+26];xs=np.where(b)[1];c.append([xs.mean()/w,y0/h])
    c=np.array(c);fm=json.load(open(V(n)+'v2_map.json'));o=c[np.clip(fm,0,len(c)-1)]
    for s in T[n]['segs']:
        a,b=round(s[1]*30),round(s[2]*30);o[a:b]=g1(o[a:b],7,axis=0,mode='nearest')
    O[n]=[[round(float(x),4),round(float(y),4)] for x,y in o];print(n,o.min(0),o.max(0))
json.dump(O,open(Q+'track.json','w'))
