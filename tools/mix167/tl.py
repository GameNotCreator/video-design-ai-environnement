"""video-167 timeline: H = podcast clip (src.mp4), S = the student (cut/156, v3 look). -> tl.json (frame map, words) + voice.wav"""
import json,subprocess,numpy as np,soundfile as sf
S='/tmp/claude-0/s/316158959075/scratchpad/';SP=1.06;SR=48000
SEG=[('H','name',0.0,3.66),('H','used',5.03,9.36),('H','grab',12.74,14.04),('S','every',4.0,7.02),('S','lies',7.16,7.64),('H','focus',14.54,16.50),('S','finals',0.0,3.95),('H','book',16.76,18.94),('H','will',19.04,21.02),('H','delete',21.13,24.06),('S','sched',7.86,10.2),('S','time',10.28,12.78),('S','nego',13.08,14.02),('S','cta',14.27,16.5)]
W={'H':[l.split('@') for l in "Doctors@0.00 have@0.32 a@0.56 new@0.64 name@0.78 for@0.96 what@1.12 doomscrolling@1.26 does@1.70 to@1.98 you,@2.16 and@2.58 it's@2.62 called@2.74 popcorn@2.90 brain,@3.30 where@5.06 your@5.14 brain@5.24 gets@5.44 so@5.60 used@5.86 to@6.08 the@6.18 instant@6.28 stimulation@6.48 from@6.92 scrolling@7.18 that@7.54 real@7.84 life@8.02 starts@8.16 to@8.32 feel@8.48 slow@8.60 and@8.90 boring.@9.04 so@12.78 you@12.86 grab@12.96 your@13.10 phone@13.26 to@13.46 swipe@13.60 again.@13.76 that's@14.57 why@14.74 you@14.86 can't@15.00 focus@15.24 in@15.48 school@15.74 and@15.98 work.@16.20 That's@16.80 why@16.96 you@17.06 can't@17.18 read@17.44 any@17.54 pages@17.74 from@18.02 a@18.20 book@18.32 anymore.@18.50 And@19.07 unfortunately,@19.14 willpower@19.72 alone@20.08 will@20.38 not@20.56 work.@20.74 Deleting@21.20 the@21.42 apps@21.60 will@21.86 not@22.30 fix@22.50 it@22.74 when@22.96 you@23.14 just@23.26 download@23.42 it@23.70 again.@23.86".split()],
'S':[[w,a] for w,a,b in json.load(open('/home/user/video-design-ai-environnement/tools/remotion/src/ugc/words.json'))['156']]}
W={k:[(w,float(t)) for w,t in v] for k,v in W.items()}
V={}
for k,f in (('H',S+'mix/src.mp4'),('S',S+'v3/voice/156.wav')):
    V[k]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-af','highpass=f=80,loudnorm=I=-18:TP=-2:LRA=7','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
t=0;A=[];M=[];segs=[];words=[]
for k,n,a,b in SEG:
    nf=round((b-a)/SP*30);T=nf/30;x=V[k][int(a*SR):int(b*SR)];sf.write('t.wav',x,SR);y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','t.wav','-af',f'atempo={SP}','-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).copy();N=round(T*SR);y=np.pad(y,(0,max(0,N-len(y))))[:N];e=int(.012*SR);y[:e]*=np.linspace(0,1,e);y[-e:]*=np.linspace(1,0,e)
    A.append(y);M+=[[k,round((a+i/30*SP)*30,2)] for i in range(nf)];segs.append([n,k,round(t,3),round(t+T,3)])
    ws=[(w,q) for w,q in W[k] if a-.02<=q<b-.05]
    for i,(w,q) in enumerate(ws): words.append([w[0].upper()+w[1:] if i==0 and n in('focus',) else w,round(t+max(0,(q-a)/SP),3),round(min(t+T,t+((ws[i+1][1] if i+1<len(ws) else b-.08)-a)/SP),3)])
    t+=T
json.dump(dict(end=round(t,4),frames=len(M),map=M,segs=segs,words=words),open('tl.json','w'));sf.write('voice.wav',np.concatenate(A),SR);print(round(t,2),'s',len(M),'frames');print(*[f'{n}({k}) {a:.2f}-{b:.2f}' for n,k,a,b in segs],sep=' | ')
