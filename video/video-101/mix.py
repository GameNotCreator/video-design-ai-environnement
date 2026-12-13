"""video-101 mix (« Assez fort »): python mix.py
The reference reel's own soundtrack (its voice over its music), laid as it is from 0 to its end (30.44 s); the film's
times are the reel's. On top, only what the picture adds: the padlock on « EVERYTHING », the phone picked up when the
session ends, and the end chime under the logo.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys, json, subprocess; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
j = json.load(open(os.path.join(HERE, 'events.json'))); DUR, EV = j['dur'], j['ev']
N = int(DUR * SR); mix = np.zeros((N, 2))
def dec(f):   # decode without normalising: the reel's level is kept
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).astype(np.float64)
reel = dec(os.path.join(HERE, 'assets', 'reel-audio.m4a'))
place(mix, reel, 0, 0, min(len(reel) / SR, DUR), 1.0, 0, .08)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .05); add(mix, tone(1760, .25, .06), at + .06, .03)
    if ty == 'unlock': d = .04; add(mix, norm(bp(noise(d), 1200, 5000) * np.exp(-t_(d) / .01)), at, .03); add(mix, tone(1318, .18, .05), at + .05, .02)
    if ty == 'end': add(mix, norm(tone(2093, .9, .25) * .6 + tone(3136, .9, .18) * .3), at, .035)
finish(mix, HERE, 'mix.wav')
