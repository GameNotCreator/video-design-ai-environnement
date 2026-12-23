"""relip.py <key> [frames]: the lips were drawn with SHIFT=3 (0.1 s too early): play the picture 3 frames later inside each sentence.
The first 8 frames of a sentence run slower (in-between pictures along the optical flow), the last 3, silent, drop out: the cuts stay on the cuts."""
import sys,json,os,shutil,subprocess,numpy as np,cv2
cv2.setNumThreads(2);D='/tmp/claude-0/s/316158959075/scratchpad/v3/dub/'+sys.argv[1];d=int(sys.argv[2]) if len(sys.argv)>2 else 3;R=8
if not os.path.exists(D+'_s3.json'): shutil.copy(D+'.json',D+'_s3.json');os.rename(D+'_lips.mp4',D+'_lips_s3.mp4')
J=json.load(open(D+'_s3.json'));mp=np.array(J['map']);N=len(mp);K=[round(k[0]*30) for k in J['knots']];w=np.zeros(N)
for a,b in zip(K,K[1:]):
    for i in range(a,min(b,N)): w[i]=a+(i-a)*(R-d)/R if i-a<R else i-d
c=cv2.VideoCapture(D+'_lips_s3.mp4');buf={};nx=0
def get(i):
    global nx
    while nx<=i:
        o,f=c.read()
        if not o: break
        buf[nx]=f;nx+=1
        for q in [q for q in buf if q<nx-14]: del buf[q]
    return buf[min(i,max(buf))]
dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);X,Y=np.meshgrid(np.arange(1080,dtype=np.float32),np.arange(1920,dtype=np.float32));g=lambda q:cv2.cvtColor(cv2.resize(q,(540,960),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY)
P=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','11','-pix_fmt','yuv420p','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',D+'_lips.mp4'],stdin=subprocess.PIPE);nm=[];cut=0
for x in w:
    a=int(x);p=np.float32(x-a);A=get(a);m=mp[a]
    if p>.06 and a+1<N:
        B=get(a+1);ga,gb=g(A),g(B)
        if np.abs(ga.astype(np.int16)-gb).mean()>14 or abs(mp[a+1]-mp[a])>3: cut+=1;A,m=(A,mp[a]) if p<.5 else (B,mp[a+1])
        else:
            F=cv2.resize(dis.calc(ga,gb,None),(1080,1920))*2;m=(1-p)*mp[a]+p*mp[a+1]
            A=cv2.addWeighted(cv2.remap(A,X-F[...,0]*p,Y-F[...,1]*p,1),float(1-p),cv2.remap(B,X+F[...,0]*(1-p),Y+F[...,1]*(1-p),1),float(p),0)
    P.stdin.write(A.tobytes());nm.append(round(float(m),3))
P.stdin.close();P.wait();J['map']=nm;json.dump(J,open(D+'.json','w'));print(sys.argv[1],N,'frames,',len(K)-1,'sentences, cuts met',cut)
