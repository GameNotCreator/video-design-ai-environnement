"""video-87 mix ("Le gala"): catalogue #2 "Can You Hear The Music" from track 11.3 s, so its first hit (track 19.0 s)
lands on the cut to the gala (film 7.70) and its rise (track 25.0 s) on the last waltz (film 13.70); the quiet intro is
lifted x2.4 until the hit, the bars after it x1.5 (the cut of video-84, which held).
His room the night before (a low room tone), a padlock click when the lower floor locks the phone, the phone slid into a
pocket, the chair pushed back as he stands up, their steps on the floor (one, two, three), a soft count each time they
start again; the gala: a bigger room, the murmur of the guests, a stamp on the parquet and her "Aïe !", the guests
whispering, the last waltz (a rise), the applause, the chair as she sits down alone.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
CUT, V = e('hit'), e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('4JZ-o3iAJv4')
place(mix, mus, 19.0 - CUT, 0, DUR, .6, .3, 1.6)
mix *= np.interp(tt, [0, CUT - .1, CUT + .05, V - .6, V, DUR], [2.4, 2.4, 1.5, 1.5, 1.0, 1.0])[:, None]   # its first hit on the cut
room = lp(noise(DUR), 240)[:N] * np.interp(tt, [0, CUT - .05, CUT, DUR], [1, 1, 0, 0]); add(mix, norm(room), 0, .007)   # his room
hall = lp(noise(DUR), 420)[:N] * np.interp(tt, [0, CUT - .05, CUT, DUR], [0, 0, 1, 1]); add(mix, norm(hall), 0, .006)   # the ballroom
rng = np.random.default_rng(87)
def swish(at, g, d=.22, lo=300, hi=1600):
    add(mix, norm(bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d)), at, g)
def step(at, g):
    d = .05; add(mix, norm(lp(noise(d), 900) * np.exp(-t_(d) / .012)), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'pocket': swish(at, .02, .25, 400, 2500)   # the phone slid into a pocket
    if ty == 'chair': swish(at, .02, .18, 250, 1200)
    if ty == 'steps':   # three steps on the wooden floor: one, two, three
        for k in range(3): step(at + k * .22 + rng.uniform(0, .02), .025)
    if ty == 'count':   # they start again: three soft steps, the first one a little louder
        for k in range(3): step(at + k * .22 + rng.uniform(0, .02), .03 if k == 0 else .02)
    if ty == 'stomp':   # he steps on her foot: a dull thud on the parquet
        d = .12; add(mix, norm(lp(noise(d), 260) * np.exp(-t_(d) / .025)), at - .05, .07)
    if ty == 'murmur':   # the guests whisper: a short band of soft voices
        d = 1.6; env = np.sin(np.pi * np.minimum(1, t_(d) / d)) ** 2; add(mix, norm(bp(noise(d), 300, 1800) * env * (1 + .5 * np.sin(t_(d) * 23))), at, .012)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'applause':   # the guests clapping, 2.6 s, a natural swell and fade
        for p in range(6):
            k = at + rng.uniform(0, .18); rate = rng.uniform(.17, .25)
            while k < at + 2.6:
                d = .04; g = .02 * min(1, (k - at) / .35 + .3) * max(0, 1 - max(0, k - at - 1.8) / .8)
                add(mix, norm(bp(noise(d), 600 + 150 * p, 5000) * np.exp(-t_(d) / .008)), k, g); k += rate + rng.uniform(-.02, .02)
finish(mix, HERE)
