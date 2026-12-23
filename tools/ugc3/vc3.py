import sys,time,torch,torchaudio,librosa,numpy as np,soundfile as sf
torch.set_num_threads(3)
from chatterbox.vc import ChatterboxVC
S='/tmp/claude-0/s/316158959075/scratchpad/'
from huggingface_hub import hf_hub_download as h
from pathlib import Path
d=Path(h('ResembleAI/chatterbox','s3gen.safetensors')).parent
m=ChatterboxVC.from_local(d,'cpu')
for n in sys.argv[1:]:
    if __import__('os').path.exists(S+f'v3/voice/{n}.wav'): continue
    t=time.time();src=S+f'cut/{n}.wav';D=sf.info(src).duration
    w=m.generate(src,target_voice_path=S+f'v3/ref/{n}_v3.wav').squeeze(0).numpy()
    sf.write(S+f'v3/voice/{n}.wav',w,m.sr);print(n,'src',round(D,2),'out',round(len(w)/m.sr,2),'sr',m.sr,round(time.time()-t),'s',flush=True)
