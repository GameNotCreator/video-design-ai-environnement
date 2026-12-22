"""tts.py key…  (key = id_lang): every line of tr.py -> v3/tts/<id>_<lang>_<seg>.wav, checked by speech recognition, up to 3 takes"""
import os,sys,glob,time,re,difflib,unicodedata,json,subprocess,numpy as np,torch,soundfile as sf,warnings;warnings.filterwarnings('ignore')
os.environ['HF_HUB_OFFLINE']='1';S='/tmp/claude-0/s/316158959075/scratchpad/v3/';sys.path.insert(0,S);from tr import TR
torch.set_num_threads(3)
from chatterbox.mtl_tts import ChatterboxMultilingualTTS as C
from pathlib import Path
import librosa
m=C.from_local(Path(glob.glob('/root/.cache/huggingface/hub/models--ResembleAI--chatterbox/snapshots/*/t3_mtl23ls_v2.safetensors')[0]).parent,'cpu')
os.makedirs(S+'tts',exist_ok=True)
SAY={'fr':[('WeLockIn','Oui Loquine'),("l'App Store","l'App Store")],'es':[('WeLockIn','Güi Loquin')]}
for key in sys.argv[1:]:
    n,l=key.split('_');m.prepare_conditionals(S+f'ref/{key}.wav',exaggeration=.6)
    for seg,t in TR[(n,l)].items():
        for k in range(3):
            f=S+f'tts/{key}_{seg}_{k}.wav'
            if os.path.exists(f): continue
            if k and not os.path.exists(S+f'tts/{key}_{seg}.redo'): break
            tx=t
            for a,b in SAY[l]: tx=tx.replace(a,b)
            torch.manual_seed(100*k+7);t0=time.time();w=m.generate(tx,language_id=l,exaggeration=.6,cfg_weight=.45,temperature=.7).squeeze(0).numpy()
            i=librosa.effects.split(w,top_db=38,frame_length=1024,hop_length=256);w=w[max(0,i[0][0]-600):i[-1][1]+1400];sf.write(f,w,m.sr);print(key,seg,k,round(len(w)/m.sr,2),'s in',round(time.time()-t0),flush=True)
