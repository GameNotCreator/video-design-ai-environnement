"""cut babble around the wanted words: trim.py file 'text' lang"""
import sys,re,unicodedata,soundfile as sf
from faster_whisper import WhisperModel
nz=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
for f,t,l in zip(*[iter(sys.argv[1:])]*3):
    W=[(nz(x.word),x.start,x.end) for q in m.transcribe(f,language=l,word_timestamps=True)[0] for x in q.words];T=nz(t);best=None
    for i in range(len(W)):
        s=''
        for j in range(i,len(W)):
            s+=W[j][0]
            if s==T: best=best or (W[i][1],W[j][2],i,j)
            if len(s)>len(T): break
    print(f,W);
    if best:
        w,sr=sf.read(f);a=max(0,best[0]-(.12 if best[2] else 9));nx=W[best[3]+1][1] if best[3]+1<len(W) else 1e9;b=min(best[1]+.14,(best[1]+nx)/2 if nx<1e9 else 1e9);w=w[int(a*sr):int(b*sr)];n=int(.02*sr);w[-n:]*=[1-k/n for k in range(n)];sf.write(f,w,sr);print('cut',a,b)
