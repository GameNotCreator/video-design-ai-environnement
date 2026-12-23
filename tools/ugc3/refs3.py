# synthetic reference voices (Kokoro); pitch AND formants moved together by resampling, so a voice really gets smaller / bigger
import soundfile as sf,subprocess
from kokoro_onnx import Kokoro
L='/home/user/video-design-ai-environnement/.lemo-opuscar/core/tts/';S='/tmp/claude-0/s/316158959075/scratchpad/v3/ref/'
import os;os.makedirs(S,exist_ok=True);k=Kokoro(L+'kokoro-v1.0.onnx',L+'voices-v1.0.bin');g=k.get_voice_style
EN="Okay so listen, this is what happened to me last week. I sat down at my desk, I had everything ready, and I really wanted to finish the whole chapter before dinner. Honestly, it went better than I thought."
FR="Bon alors écoute, je te raconte ce qui m'est arrivé la semaine dernière. Je me suis mis à mon bureau, j'avais tout préparé, et je voulais vraiment finir le chapitre avant de manger. Franchement, ça s'est mieux passé que prévu."
ES="A ver, te cuento lo que me pasó la semana pasada. Me senté en mi escritorio, lo tenía todo preparado, y de verdad quería terminar el capítulo antes de cenar. La verdad, salió mejor de lo que pensaba."
T={'en':(EN,'en-us'),'fr':(FR,'fr-fr'),'es':(ES,'es')}
R={'153_v3':('ff_siwis',.7,'af_sky',.3,'fr',6.5),'154_v3':('ff_siwis',.6,'if_sara',.4,'fr',-3.5),'155_v3':('am_onyx',.6,'am_adam',.4,'en',-1.5),'156_v3':('af_sky',.5,'af_jessica',.5,'en',6.),'157_v3':('am_puck',.5,'am_liam',.5,'en',5.5),'158_v3':('af_kore',.5,'bf_isabella',.5,'en',-3.),'159_v3':('af_bella',.5,'af_heart',.5,'en',4.5),
'155_fr':('em_alex',.5,'am_michael',.5,'fr',0),'156_fr':('ff_siwis',.6,'ef_dora',.4,'fr',1.),'157_fr':('im_nicola',.6,'am_fenrir',.4,'fr',-1.),'158_fr':('ff_siwis',.5,'pf_dora',.5,'fr',-1.5),'159_fr':('ff_siwis',.7,'af_heart',.3,'fr',0),
'153_es':('ef_dora',.6,'pf_dora',.4,'es',1.5),'154_es':('ef_dora',.5,'if_sara',.5,'es',-1.5),'155_es':('em_alex',.8,'am_michael',.2,'es',-1.),'159_es':('ef_dora',.7,'af_nova',.3,'es',0)}
import sys
for n,(a,x,b,y,l,st) in R.items():
    if len(sys.argv)>1 and n not in sys.argv[1:]: continue
    w,sr=k.create(T[l][0],voice=g(a)*x+g(b)*y,speed=1.,lang=T[l][1]);sf.write(S+'t.wav',w,sr);r=2**(st/12)
    subprocess.run(['ffmpeg','-y','-v','error','-i',S+'t.wav','-af',f'asetrate={int(sr*r)},aresample=24000,atempo={1/r}',S+n+'.wav'],check=True)
print(len(R),'refs')
