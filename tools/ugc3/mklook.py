"""mklook.py <id> <look> [src.mp4 matte.mp4 map.json] : apply a look to a whole clip -> v3/vid/<id>_<look>.mp4"""
import sys,json,subprocess,time,numpy as np,cv2;sys.path.insert(0,'/tmp/claude-0/s/316158959075/scratchpad/v3')
import look as K,looks
cv2.setNumThreads(1);K.size(810);S='/tmp/claude-0/s/316158959075/scratchpad/';n,k=sys.argv[1:3];d=np.load(S+f'v3/segg/{n}.npz');m=d['m'];K.BELOW=.60 if n=='156' else 0;L=K.smooth_lm(d['l'],[round(c*30) for c in json.load(open(S+f'cut/{n}.json'))['cuts']]);lk=looks.LOOK[n][k]
src=S+f'cut/{n}.mp4' if k=='v3' else S+f'v3/dub/{n}_{k}_lips.mp4';mp=None if k=='v3' else json.load(open(S+f'v3/dub/{n}_{k}.json'))['map']
v=cv2.VideoCapture(S+f'cut/{n}.mp4');ix=[int(len(L)*q) for q in np.linspace(.04,.96,14)];F=[]
for i in ix: v.set(1,i);F.append(v.read()[1])
ref=K.reference(F,m[ix]);ref['hem']=n=='155';al=[];a=cv2.VideoCapture(S+f'mat/{n}_a.mp4')
while True:
    o,q=a.read()
    if not o:break
    al.append(q[...,0])
P=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s','810x1440','-r','30','-i','-',*(['-vf','scale=1080:1920:flags=lanczos'] if k=='v3' else []),'-c:v','libx264','-preset','veryfast','-crf','13','-g','15','-bf','0','-pix_fmt','yuv420p','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',S+f'v3/vid/{n}_{k}.mp4'],stdin=subprocess.PIPE)
c=cv2.VideoCapture(src);i=0;t=time.time();lo=lambda A,x:A[min(int(round(x)),len(A)-1)]
while True:
    o,f=c.read()
    if not o:break
    x=i if mp is None else mp[i];q=int(x);p=x-q;l=L[min(q,len(L)-1)]*(1-p)+L[min(q+1,len(L)-1)]*p
    P.stdin.write(K.apply(cv2.resize(f,(810,1440),interpolation=cv2.INTER_AREA),lo(m,x),l.astype(np.float32)*.75,lk,ref,lo(al,x)).tobytes());i+=1
P.stdin.close();P.wait();print(n,k,i,round((time.time()-t)/i,2),'s/frame',flush=True)
