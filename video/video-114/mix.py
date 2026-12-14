"""video-114 mix (« Le mur de diamants »): python mix.py
The reference reel's own soundtrack (a song), laid as it is from 0; the film's times are the reel's. Ours: when his phone
locks, the song stops dead on the padlock click; a glassy shimmer when he looks up at the wall; the end chime under the logo.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys, json, subprocess; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
j = json.load(open(os.path.join(HERE, 'events.json'))); DUR, EV = j['dur'], j['ev']
LOCK = next(x['t'] for x in EV if x['type'] == 'lock')
N = int(DUR * SR); mix = np.zeros((N, 2))
def dec(f):   # decode without normalising: the reel's level is kept
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).astype(np.float64)
reel = dec(os.path.join(HERE, 'assets', 'reel-audio.m4a'))
place(mix, reel, 0, 0, LOCK + .01, 1.0, 0, .02)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .09); add(mix, tone(1760, .25, .06), at + .08, .05)
        d = .12; add(mix, norm(bp(noise(d), 60, 400) * np.exp(-t_(d) / .03)), at, .12)
    if ty == 'look': add(mix, norm(tone(3136, 1.2, .35) * .4 + tone(4186, 1.2, .25) * .3 + tone(5274, 1.2, .18) * .2), at + .05, .03)
    if ty == 'end': add(mix, norm(tone(2093, .9, .25) * .6 + tone(3136, .9, .18) * .3), at, .035)
finish(mix, HERE, 'mix.wav')
