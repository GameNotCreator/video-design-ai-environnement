"""assemble a dubbed line-up on top of the v2 edit: voice, frame map, words, clock knots, sounds, subtitles"""
import sys,json,re,difflib,unicodedata,subprocess,numpy as np,soundfile as sf,os
S='/tmp/claude-0/s/316158959075/scratchpad/';R='/home/user/video-design-ai-environnement/';sys.path.insert(0,S+'v3');from tr import TR
from faster_whisper import WhisperModel
T=json.load(open(R+'tools/remotion/src/ugc2/timeline.json'));P=json.load(open(S+'v3/tts/pick.json'));p=R+'tools/remotion/src/ugc2/dubs.json';DB=json.load(open(p))
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4);nz=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
pw=lambda K,x,i,j:float(np.interp(x,[k[i] for k in K],[k[j] for k in K])) if x<=K[-1][i] else K[-1][j]+x-K[-1][i]
for key in sys.argv[1:]:
    n,l=key.split('_');sr=24000;mp0=json.load(open(S+f'v2/{n}_map.json'));cuts=[round(c*30) for c in json.load(open(S+f'cut/{n}.json'))['cuts']]+[10**6];N=np.load(S+f'v3/seg/{n}.npz')['l'].shape[0]
    t=0;K=[];mp=[];A=[];info=[]
    for i,(seg,a,b) in enumerate(T[n]['segs']):
        w,_=sf.read(S+'v3/tts/'+P[f'{key}_{seg}'][0]);d=len(w)/sr
        # natural pace (client, 22/12: "trop speed"): a voice is never sped up, a hurried take is slowed a little
        cps=len(TR[(n,l)][seg])/d;sp=float(np.clip(14.5/cps,.9,1.0)) if d>.8 else 1.
        if sp<.98:
            sf.write('/tmp/claude-0/t_.wav',w,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/claude-0/t_.wav','-af',f'atempo={sp}','/tmp/claude-0/u_.wav'],check=True);w,_=sf.read('/tmp/claude-0/u_.wav');d=len(w)/sr
        gap=.20 if TR[(n,l)][seg].rstrip()[-1]==',' else .42
        nf=round((d+gap)*30);D=nf/30;w=np.pad(w,(0,max(0,round(D*sr)-len(w))))[:round(D*sr)];w=w/ (np.sqrt((w[np.abs(w)>.01]**2).mean())+1e-9)*.1
        fa,fb=mp0[round(a*30)],mp0[min(len(mp0),round(b*30))-1];r=(fb-fa)/max(1,nf-1)
        if r<.9:
            nx=min(c for c in cuts if c>fb+1);fb2=min(nx-1,N-1,fa+round(.95*nf));pv=max([c for c in cuts if c<=fa]+[0])
            if (fb2-fa)/nf<.9: fa2=max(pv,fb2-round(.95*nf))
            else: fa2=fa
            if (fb2-fa2)/nf<.72: fb2=min(N-1,fa2+round(.8*nf))
            fa,fb=fa2,max(fb,fb2);r=(fb-fa)/max(1,nf-1)
        r=min(r,1.12);mp+=[round(min(N-1,fa+k*r),3) for k in range(nf)];K.append([round(t,4),a]);A.append(w);info.append(f'{seg} {D:.2f}s x{r:.2f}');t+=D
    K.append([round(t,4),T[n]['end']]);W=np.concatenate(A);f=S+f'v3/dub/{key}';sf.write(f+'.wav',np.clip(W,-1,1).astype(np.float32),sr);json.dump(dict(map=mp,knots=K),open(f+'.json','w'))
    # caption words: known text, times from speech recognition
    asr=[[x.word,x.start,x.end] for q in m.transcribe(f+'.wav',language=l,word_timestamps=True,beam_size=3,condition_on_previous_text=False,initial_prompt='WeLockIn, App Store, TikTok, Polytechnique Paris, EPFL.')[0] for x in q.words]
    words=[]
    for i,(seg,a,b) in enumerate(T[n]['segs']):
        t0,t1=K[i][0],K[i+1][0]-(.16 if TR[(n,l)][seg].rstrip()[-1]==',' else .36);txt=re.sub(r' ([?!:;»])','\u00a0\\1',TR[(n,l)][seg]).replace('« ','«\u00a0').split(' ')
        h=[x for x in asr if x[1]>t0-.15 and x[1]<t1+.05];ca=''.join(nz(x) for x in txt);pos=[];q=0
        for x in txt: pos.append((q,q+len(nz(x))));q+=len(nz(x))
        cb='';tm=[]
        for x in h:
            z=nz(x[0]);
            for c in range(len(z)): tm.append(x[1]+(x[2]-x[1])*c/max(1,len(z)))
            cb+=z
        at=[None]*(len(ca)+1)
        for bl in difflib.SequenceMatcher(None,ca,cb,autojunk=False).get_matching_blocks():
            for c in range(bl.size): at[bl.a+c]=tm[bl.b+c]
        at[0]=t0+.02 if at[0] is None else max(t0,min(at[0],t0+.25));at[-1]=t1;ix=[c for c,v in enumerate(at) if v is not None];v=np.maximum.accumulate(np.interp(range(len(at)),ix,[at[c] for c in ix]))
        for x,(c0,c1) in zip(txt,pos): words.append([x,float(np.clip(v[c0],t0,t1-.05)),float(np.clip(v[c1],t0+.05,t1))])
    ed=[[w,round(pw(K,a,0,1),3),round(pw(K,b,0,1),3)] for w,a,b in words]
    DB[key]=dict(end=T[n]['end'],frames=len(mp),segs=T[n]['segs'],words=ed,knots=K)
    V=R+f'video/video-{n}/';s=json.load(open(V+'sound_v2.json'));q=lambda x:round(pw(K,x,1,0),3);s.update(dur=round(t+3.2,4),end=round(t,4),reveal=q(s['reveal']),voice=f'assets/voice_v4_{l}.m4a',out=f'out/mix_v4_{l}.wav',sfx=[[q(a),b,c] for a,b,c in s['sfx']]);json.dump(s,open(V+f'sound_v4_{l}.json','w'))
    subprocess.run(['ffmpeg','-y','-v','error','-i',f+'.wav','-c:a','aac','-b:a','192k','-ar','48000',V+f'assets/voice_v4_{l}.m4a'],check=True)
    fm=lambda x:'%02d:%02d:%02d,%03d'%(x//3600,x//60%60,x%60,round(x%1*1000)%1000);g=[];c=[]
    for w in words:
        if c and (len(c)>=6 or w[1]-c[-1][2]>.35 or c[-1][0][-1] in '.!?,:'): g.append(c);c=[]
        c.append(w)
    g.append(c);open(V+f'output/subtitles_{l}_v4.srt','w').write('\n'.join(f"{i+1}\n{fm(q[0][1])} --> {fm(q[-1][2])}\n{' '.join(x[0].replace(chr(160),' ') for x in q)}\n" for i,q in enumerate(g)))
    print(key,f'{t:.1f}s (v2 {T[n]["end"]:.1f})',' | '.join(info),flush=True)
json.dump(DB,open(p,'w'),ensure_ascii=False)
