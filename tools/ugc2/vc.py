"""vc.py <id>…: new timbre on the same timing (lip sync kept). Own venv: uv venv && uv pip install chatterbox-tts 'setuptools<81'.
In: UGC2_WORK/cut/<id>.wav (voice of the cut clip) and UGC2_WORK/vc/ref<id>.wav (synthetic Kokoro voice, refs.py); out: vc/<id>.wav.
Never give it the recording of a real person as a reference."""
import os
import sys,time,torch,torchaudio,librosa,numpy as np,soundfile as sf
torch.set_num_threads(3)
from chatterbox.vc import ChatterboxVC
S=os.environ['UGC2_WORK']+'/'
from huggingface_hub import hf_hub_download as h
from pathlib import Path
d=Path(h('ResembleAI/chatterbox','s3gen.safetensors')).parent
m=ChatterboxVC.from_local(d,'cpu')
for n in sys.argv[1:]:
    t=time.time();src=S+f'cut/{n}.wav';D=sf.info(src).duration
    w=m.generate(src,target_voice_path=S+f'vc/ref{n}.wav').squeeze(0).numpy()
    sf.write(S+f'vc/{n}.wav',w,m.sr);print(n,'src',round(D,2),'out',round(len(w)/m.sr,2),'sr',m.sr,round(time.time()-t),'s',flush=True)
