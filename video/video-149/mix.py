"""Format B mix (shared, copied by tools/reeltpl/mk.sh): python mix.py
The reference reel's own soundtrack (assets/reel-audio.m4a), laid from 0 at its own level; the film's times are the reel's,
minus the cuts listed by the 'audio' event ({cuts: [[a, b], …] in reel seconds, end: reel second where it stops}). Each cut
is a 40 ms crossfade. On top, only what the picture adds: the padlock click when the phone locks, the end chime.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys, json, subprocess; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
j = json.load(open(os.path.join(HERE, 'events.json'))); DUR, EV = j['dur'], j['ev']
N = int(DUR * SR); mix = np.zeros((N, 2))
def dec(f):   # decode without normalising: the reel's level is kept
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).astype(np.float64)
reel = dec(os.path.join(HERE, 'assets', 'reel-audio.m4a'))
A = next((x for x in EV if x['type'] == 'audio'), {'cuts': [], 'end': len(reel) / SR})
end = min(A.get('end', 1e9), len(reel) / SR); cuts = sorted(A.get('cuts', []))
keep, a = [], 0.0
for c0, c1 in cuts: keep.append((a, c0)); a = c1
keep.append((a, end)); at = 0.0
for i, (s0, s1) in enumerate(keep):
    last = i == len(keep) - 1
    place(mix, reel, s0, at, s1 - s0 + (0 if last else .04), 1.0, 0 if i == 0 else .04, A.get('fade', .4) if last else .04)
    at += s1 - s0
for x in EV:
    ty, t0 = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), t0, .07); add(mix, tone(1760, .25, .06), t0 + .06, .04)
    if ty == 'end': add(mix, norm(tone(2093, .9, .25) * .6 + tone(3136, .9, .18) * .3), t0, .035)
finish(mix, HERE, 'mix.wav')
