"""speech check of every take: keeps the best, asks for a redo when words are wrong -> v3/tts/pick.json"""
import sys,os,glob,json,re,difflib,unicodedata,soundfile as sf
S='/tmp/claude-0/s/316158959075/scratchpad/v3/';sys.path.insert(0,S);from tr import TR
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
nz=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
NUM={'cinq':'5','deux':'2','dix':'10','dixhuit':'18','cinco':'5','dos':'2','seis':'6'}
P=json.load(open(S+'tts/pick.json')) if os.path.exists(S+'tts/pick.json') else {}
bad=0
for key in sys.argv[1:]:
    n,l=key.split('_')
    for seg,t in TR[(n,l)].items():
        best=P.get(f'{key}_{seg}',[None,0,'']);
        for f in sorted(glob.glob(S+f'tts/{key}_{seg}_?.wav')):
            if os.path.basename(f) in best[3:]: continue
            r=' '.join(q.text for q in m.transcribe(f,language=l,beam_size=3,condition_on_previous_text=False,initial_prompt='WeLockIn, App Store, TikTok, Polytechnique Paris, EPFL.')[0])
            a,b=nz(t),nz(r)
            for k,v in NUM.items(): a=a.replace(k,v);b=b.replace(k,v)
            q=difflib.SequenceMatcher(None,a,b,autojunk=False).ratio();d=sf.info(f).duration;cps=len(t)/d
            if cps<9: q-=.12   # dragged or babbled
            if best[0] is None or q>best[1]: best=[os.path.basename(f),round(q,3),r.strip()]+best[3:]
            best.append(os.path.basename(f))
        P[f'{key}_{seg}']=best
        if best[1]<.86: open(S+f'tts/{key}_{seg}.redo','w').write('');bad+=1;print('REDO',key,seg,best[1],'|',t,'|',best[2],flush=True)
        elif os.path.exists(S+f'tts/{key}_{seg}.redo'): os.remove(S+f'tts/{key}_{seg}.redo')
json.dump(P,open(S+'tts/pick.json','w'),ensure_ascii=False,indent=0);print('bad',bad)
