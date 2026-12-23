"""Build WeLockIn voice takes and extract per-phoneme durations from Kokoro v1.

From the studio root:
  mkdir -p .tools/voix
  python3 -m venv .tools/voix/venv
  .tools/voix/venv/bin/pip install kokoro-onnx==0.6.1 onnx==1.19.1 scipy
  for f in voices-v1.0.bin kokoro-v1.0.onnx; do
    curl -fLsS "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f" -o ".tools/voix/$f"
  done
  .tools/voix/venv/bin/python video/video-152/voice.py

The original v1 ONNX graph exposes audio only. We read the matching durations
from its length regulator. Durations use units of 600 samples at 24 kHz.
The IPA is manually reviewed to avoid language changes, false liaisons and
misread spellings of WeLockIn, TikTok and App Store.
"""
from pathlib import Path
import hashlib, json
import numpy as np
import onnx, onnxruntime as rt
from kokoro_onnx.tokenizer import Tokenizer
from scipy.io.wavfile import write
from scipy.signal import butter, sosfilt

HERE = Path(__file__).resolve().parent
TOOLS = HERE.parents[1]/".tools"/"voix"
OUT = HERE/"out"/"voix"
OUT.mkdir(exist_ok=True, parents=True)
CACHE = OUT/"cache"
CACHE.mkdir(exist_ok=True)
SR=24000

# Written caption, spoken IPA, vocal tempo, pause afterwards.
FR=[
    ("Je ferme Insta pour réviser.", "ʒə fˌɛʁm ɛ̃stˈa puʁ ʁevizˈe.", 1.07, .09),
    ("J’ouvre TikTok.", "ʒˌuvʁ tˈik tˈɔk.", 1.05, .10),
    ("Je ferme TikTok…", "ʒə fˌɛʁm tˈik tˈɔk,", 1.03, .13),
    ("je rouvre Insta.", "ʒə ʁˌuvʁ ɛ̃stˈa.", 1.00, .28),
    ("Et en vingt minutes, tu sais ce que j’ai écrit sur ma fiche ?", "e ɑ̃ vˌɛ̃ minˈyt, ty sɛ sə kə ʒe ekʁˈi syʁ ma fˈiʃ?", .98, .43),
    ("La date.", "la dˈat.", .92, .36),
    ("Du coup, avec mes potes, on a installé WeLockIn.", "dy kˈu, avˌɛk me pˈɔt, ɔ̃n a ɛ̃stalˈe wi lˈɔk ˌin.", .95, .18),
    ("Je bloque les deux applis pendant une heure.", "ʒə blˈɔk le døz aplˈi pɑ̃dɑ̃ yn ˈœʁ.", .95, .18),
    ("Et même si je craque, impossible de les rouvrir avant la fin.", "e mˈɛm si ʒə kʁˈak, ɛ̃pɔsˈibl də le ʁuvʁˈiʁ avˌɑ̃ la fˈɛ̃.", .97, .28),
    ("Bon, là, j’ai enfin écrit un truc sous la date.", "bˈɔ̃, lˌa, ʒe ɑ̃fˈɛ̃ ekʁˌi ɛ̃ tʁˈyk su la dˈat.", .99, .25),
    ("Allez checker WeLockIn dans l’App Store.", "alˈe tʃɛkˈe wi lˈɔk ˌin dɑ̃ lˈap stˈɔʁ.", .95, .25),
]

def start():
    path=TOOLS/'kokoro-phon.onnx'
    if not path.is_file():
        graph=onnx.load(TOOLS/'kokoro-v1.0.onnx')
        graph.graph.output.append(onnx.helper.make_tensor_value_info(
            '/encoder/Gather_output_0',onnx.TensorProto.INT64,['length']))
        onnx.save(graph,path)
        del graph
    settings=rt.SessionOptions()
    settings.inter_op_num_threads=1
    settings.intra_op_num_threads=1
    settings.log_severity_level=3
    return rt.InferenceSession(str(path),settings,providers=['CPUExecutionProvider'])

tokenizer=Tokenizer()
styles=np.load(TOOLS/'voices-v1.0.bin')
session=None

def speak(ipa,speed,voice):
    global session
    key=hashlib.sha256(f"{ipa} {speed} {voice}".encode()).hexdigest()[:16]
    path=CACHE/(key+'.npz')
    if not path.is_file():
        if session is None: session=start()
        tokens=tokenizer.tokenize(ipa)
        assert len(tokens)==len(ipa), ipa
        y,d=session.run(None,dict(tokens=np.array([[0,*tokens,0]],np.int64),
                           style=styles[voice][len(tokens)-1],speed=np.array([speed],np.float32)))
        assert len(y)==d.sum()*600 and len(d)==len(tokens)+2
        np.savez(path,audio=y,units=d)
    with np.load(path) as f:
        return f['audio'],f['units']

def segment(voice, line, ipa, speed, pause):
    y,d=speak(ipa,speed,voice)
    # Cut only the near-silent preroll and final release.
    first,last=np.flatnonzero(abs(y)>.003)[[0,-1]]
    head=max(0,first-round(.022*SR))
    tail=min(len(y),last+round(.044*SR))
    y=sosfilt(butter(2,58,fs=SR,btype='highpass',output='sos'), y[head:tail])
    ramp=np.sin(np.linspace(0,np.pi/2,int(.010*SR)))**2
    y[:len(ramp)]*=ramp
    y[-len(ramp):]*=ramp[::-1]
    y*=min(.87/np.max(np.abs(y)), .129/np.std(y))
    # The decoder begins emitting sound a few frames before the
    # duration predictor's first token. Align to the first transient.
    edges=np.cumsum(d[:-1])*600-head
    correction=np.clip(d[0]*600-first,1200,3100)
    edges=np.clip(edges-correction,0,len(y))/SR
    phones=[]
    for i,p in enumerate(ipa):
        a,b=edges[i:i+2]
        if p in 'ˈˌ .!?;,…':continue
        if p in '̃ː':
            if phones:
                if p=='̃': phones[-1]['phone']+=p
                phones[-1]['end']=b
            continue
        if i and ipa[i-1] in 'ˈˌ':
            a=edges[i-1]
        if b>a:
            phones.append(dict(phone=p,start=a,end=b))
    return dict(text=line, audio=y, phones=phones, pause=pause, ipa=ipa)

def make():
    voice='ff_siwis'
    takes=[]
    for line,ipa,speed,pause in FR:
        take=segment(voice,line,ipa,speed,pause)
        takes.append(take)
        print(round(len(take['audio'])/SR,3),line,flush=True)
    pause_samples=lambda t:round(t*SR)
    samples=[np.zeros(pause_samples(.07))]
    position=len(samples[0])
    phrases=[]
    phonemes=[]
    for take in takes:
        t=position/SR
        n=len(take['audio'])
        phrases.append(dict(text=take['text'],start=round(t,4),end=round((position+n)/SR,4),ipa=take['ipa']))
        for phone in take['phones']:
            phonemes.append(dict(phone=phone['phone'],start=round(t+phone['start'],4),end=round(t+phone['end'],4)))
        rest=pause_samples(take['pause'])
        samples.extend([take['audio'],np.zeros(rest)])
        position+=n+rest
    mix=np.concatenate(samples)
    mix*=.70/np.max(abs(mix))
    duration=len(mix)/SR
    assert all(0<=p['start']<p['end']<=duration for p in phonemes)
    assert all(p['end']<=q['start'] for p,q in zip(phonemes,phonemes[1:]))
    payload=dict(duration=round(duration,6),sample_rate=SR,voice=voice,phrases=phrases,phonemes=phonemes)
    write(OUT/'fr.wav',SR,np.round(mix*32767).astype('<i2'))
    (OUT/'fr.json').write_text(json.dumps(payload,ensure_ascii=False,indent=2)+'\n')
    print('FR',duration,'s,',len(phonemes),'phonemes',flush=True)

if __name__=='__main__': make()
