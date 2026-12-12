"""video-99 mix (« Le peintre au milieu »): python mix.py
The reference reel's own soundtrack (its voice over « Love Me », JMSN), laid as it is from 0 to its end (24.03 s, the
music already fading); the film's times are the reel's. On top, only what the picture adds: the padlock on « now », the
phone set down on the desk, a few keys, and the end chime under the logo.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys, json, subprocess; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
j = json.load(open(os.path.join(HERE, 'events.json'))); DUR, EV = j['dur'], j['ev']
N = int(DUR * SR); mix = np.zeros((N, 2))
def dec(f):   # decode without normalising: the reel's level is kept
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).astype(np.float64)
reel = dec(os.path.join(HERE, 'assets', 'reel-audio.m4a'))
place(mix, reel, 0, 0, min(len(reel) / SR, DUR), 1.0, 0, .05)
rng = np.random.default_rng(99)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .05); add(mix, tone(1760, .25, .06), at + .06, .03)
    if ty == 'set': d = .06; add(mix, norm(lp(noise(d), 1200) * np.exp(-t_(d) / .012)), at, .035)   # the phone down on the wood
    if ty == 'type':
        for k in range(9): d = .025; add(mix, norm(bp(noise(d), 1800, 7000) * np.exp(-t_(d) / .005)), at + k * .085 + rng.uniform(0, .02), .012)
    if ty == 'end': add(mix, norm(tone(2093, .9, .25) * .6 + tone(3136, .9, .18) * .3), at, .035)
finish(mix, HERE, 'mix.wav')
