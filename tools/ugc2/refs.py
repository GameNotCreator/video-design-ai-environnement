# synthetic reference voices (Kokoro, offline TTS): nobody's real voice is copied
import os,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
L=os.environ['LIB']+'/core/tts/';S=os.environ['UGC2_WORK']+'/vc/'
k=Kokoro(L+'kokoro-v1.0.onnx',L+'voices-v1.0.bin');print(sorted(k.get_voices()))
g=k.get_voice_style
EN="Okay so listen, this is what happened to me last week. I sat down at my desk, I had everything ready, and I really wanted to finish the whole chapter before dinner. Honestly, it went better than I thought."
FR="Bon alors écoute, je te raconte ce qui m'est arrivé la semaine dernière. Je me suis assise à mon bureau, j'avais tout préparé, et je voulais vraiment finir le chapitre avant de manger. Franchement, ça s'est mieux passé que prévu."
R={'153':(g('ff_siwis')*.7+g('af_nicole')*0+g('af_bella')*.3,FR,'fr-fr',1.05),'154':(g('ff_siwis')*.45+g('if_sara')*.55,FR,'fr-fr',1.0),'155':(g('am_michael'),EN,'en-us',1.05),'156':(g('af_heart'),EN,'en-us',1.0),'157':(g('am_fenrir')*.6+g('am_puck')*.4,EN,'en-us',.98),'158':(g('af_kore')*.6+g('af_sarah')*.4,EN,'en-us',1.05),'159':(g('bf_emma')*.3+g('af_nova')*.7,EN,'en-us',1.05)}
for n,(v,t,l,sp) in R.items():
    a,sr=k.create(t,voice=v,speed=sp,lang=l);sf.write(S+f'ref{n}.wav',a,sr);print(n,len(a)/sr)
