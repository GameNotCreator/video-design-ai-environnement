import json,subprocess,sys,numpy as np
from scipy.ndimage import gaussian_filter1d as g1
S='/tmp/claude-0/s/316158959075/scratchpad/';R='/home/user/video-design-ai-environnement/tools/remotion/src/ugc2/';O=json.load(open(R+'track.json'));D=json.load(open(R+'dubs.json'))
for key in D:
    n=key.split('_')[0]
    if n not in ('155','158'): continue
    w,h=135,240;d=subprocess.run(['ffmpeg','-v','error','-i',S+f'mat/{n}_a.mp4','-vf',f'scale={w}:{h},hflip','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True).stdout
    A=np.frombuffer(d,np.uint8).reshape(-1,h,w)>128;c=[]
    for a in A:
        ys=np.where(a[:,8:-8].sum(1)>8)[0];y0=ys[0] if len(ys) else 40;xs=np.where(a[y0:y0+26])[1];c.append([xs.mean()/w,y0/h])
    J=json.load(open(S+f'v3/dub/{key}.json'));o=np.array(c)[np.clip(np.round(J['map']).astype(int),0,len(c)-1)];K=[round(k[0]*30) for k in J['knots']]
    for a,b in zip(K,K[1:]): o[a:b]=g1(o[a:b],7,axis=0,mode='nearest')
    O[key]=[[round(float(x),4),round(float(y),4)] for x,y in o];print(key,len(o))
json.dump(O,open(R+'track.json','w'))
