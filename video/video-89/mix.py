"""video-89 mix ("La lettre au Père Noël"): catalogue #7 "Acid Rain (Slowed)" from track 16.8 s, so its first big hit
(track 24.5 s) lands on the cut to Christmas morning (film 7.70); its next hits, one bar apart (2.5 s), fall on her
reading the answer (10.45), the answer itself (12.95) and his wink (15.45). The quiet intro is lifted x1.9 until the hit.
The living room in the evening (a low room tone), a padlock click when the lower floor locks the phone, the phone slid
into a pocket, the sofa as she sits down, a pencil scratching each time she writes, her steps; Christmas morning (a
brighter room tone): her steps to the tree, the envelope taken and torn open, the answer (a rise), a small bell on his
wink, her hands clapping.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
CUT = e('hit')   # the cut to Christmas morning (film 7.70)
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('A9hzqHsocEA')
place(mix, mus, 24.5 - CUT, 0, DUR, .55, .05, 1.6)
mix *= np.interp(tt, [0, CUT - .35, CUT, DUR], [1.9, 1.9, 1.0, 1.0])[:, None]   # its first big hit (track 24.5 s) on the cut
eve = lp(noise(DUR), 220)[:N] * np.interp(tt, [0, CUT - .05, CUT, DUR], [1, 1, 0, 0]); add(mix, norm(eve), 0, .007)       # the evening
morn = lp(noise(DUR), 520)[:N] * np.interp(tt, [0, CUT - .05, CUT, DUR], [0, 0, 1, 1]); add(mix, norm(morn), 0, .005)     # the morning
rng = np.random.default_rng(89)
def swish(at, g, d=.22, lo=300, hi=1600):
    add(mix, norm(bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d)), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'pocket': swish(at, .02, .25, 400, 2500)   # the phone slid into a pocket
    if ty == 'sofa':   # she sits down: a soft cushion thump
        d = .16; add(mix, norm(lp(noise(d), 260) * np.exp(-t_(d) / .04)), at + .25, .05)
    if ty == 'pencil':   # a pencil on paper: short strokes, a child's slow hand
        for k in range(4): d = .09 + rng.uniform(0, .06); add(mix, norm(bp(noise(d), 2500, 7500) * np.sin(np.pi * t_(d) / d)), at + .3 + k * .2 + rng.uniform(0, .04), .012)
    if ty == 'steps':   # small steps on the wooden floor
        for k in range(3): d = .045; add(mix, norm(lp(noise(d), 1100) * np.exp(-t_(d) / .01)), at + k * .17 + rng.uniform(0, .02), .02)
    if ty == 'paper':   # the envelope taken from the branch, then torn open
        for k in range(2): swish(at + k * .12 + rng.uniform(0, .03), .02, .16, 1800, 7000)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'chime' and x.get('who') is None: add(mix, norm(tone(2093, .9, .25) * .6 + tone(3136, .9, .18) * .3), at, .05)   # his wink
    if ty == 'laugh':   # her hands clapping, quick and light
        for k in range(5): d = .035; add(mix, norm(bp(noise(d), 900, 6000) * np.exp(-t_(d) / .007)), at + k * .21 + rng.uniform(0, .02), .03)
finish(mix, HERE)
