"""video-75 mix ("Le spectacle de Noël"): catalogue #2 "Can You Hear The Music" from track 10.98 s, so its first hit
(track 19.0 s) lands on the cut to the school hall (film 8.0) and its rise (track 24.98 s) on the verdict (film 14.0); the
quiet intro is lifted x2.4 until the hit, the bars after it x1.5.
The living room (a soft room tone), a padlock click when the lower floor locks the phone, the sheet changing hands, her
small steps on the rug, a pencil tick for each rehearsal, a little sparkle for the gold star, the costume rustling as
she spins; then the hall (the audience murmuring, the curtains drawn open, the spotlight's clunk, then quiet), a cough
in the silence when she freezes upstairs, the hall applauding downstairs, a rise and warm bells on the verdict.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V, HALL, SPOT = e('verdict'), e('hall'), e('spot')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('4JZ-o3iAJv4')
place(mix, mus, 24.98 - V, 0, DUR, .6, .05, 1.6)
mix *= np.interp(tt, [0, HALL - .1, HALL + .05, V - .6, V, DUR], [2.4, 2.4, 1.5, 1.5, 1.0, 1.0])[:, None]   # its first hit (track 19.0 s) on the cut to the hall
room = lp(noise(DUR), 220)[:N] * np.interp(tt, [0, HALL - .05, HALL, DUR], [1, 1, 0, 0]); add(mix, norm(room), 0, .008)   # the living room
mur = bp(noise(DUR), 250, 1400)[:N] * (1 + .25 * np.sin(2 * np.pi * .7 * tt)) * np.interp(tt, [0, HALL, HALL + .15, SPOT - .4, SPOT + .3, DUR], [0, 0, 1, 1, 0, 0])
add(mix, norm(mur), 0, .016)   # the audience murmuring before the curtain
hall = lp(noise(DUR), 160)[:N] * np.interp(tt, [0, HALL, HALL + .2, 16.9, 17.2, DUR], [0, 0, 1, 1, 0, 0]); add(mix, norm(hall), 0, .007)   # the hall, quiet
rng = np.random.default_rng(75)
def rustle(at, d, g, lo=1800, hi=7000):   # paper or costume fabric
    env = np.sin(np.pi * t_(d) / d) ** 2 * (.6 + .4 * np.abs(np.sin(2 * np.pi * 23 * t_(d))))
    add(mix, norm(bp(noise(d), lo, hi) * env), at, g)
def bells(at, n, g):
    for i in range(n): f = [2093, 2637, 3136, 2349, 2794][i % 5]; add(mix, tone(f, .9, .25) + tone(f * 2.01, .9, .12) * .3, at + i * .14 + rng.uniform(0, .03), g)
def clap(at, g):   # one pair of hands
    d = .04; add(mix, norm(bp(noise(d), 700, 5000) * np.exp(-t_(d) / .01)), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'paper': rustle(at, .3, .035)
    if ty == 'steps':
        for k in range(3): d = .05; add(mix, norm(lp(noise(d), 900) * np.exp(-t_(d) / .012)), at + k * .23 + rng.uniform(0, .02), .025)
    if ty == 'mark':   # a pencil tick: two short scratches
        for k, d in enumerate([.06, .1]): add(mix, norm(bp(noise(d), 2500, 7500) * np.sin(np.pi * t_(d) / d)), at + k * .08, .03)
    if ty == 'gold':
        for i, f in enumerate([1568, 2093, 2637]): add(mix, tone(f, .5, .14), at + i * .06, .03)
    if ty == 'spin':
        rustle(at, .5, .03, 900, 5000)
        for i, f in enumerate([1319, 1568, 1976, 2349]): add(mix, tone(f, .4, .12), at + .05 + i * .08, .02)
    if ty == 'down': rustle(at, .25, .025)
    if ty == 'curtain': rustle(at, .65, .03, 250, 2200)
    if ty == 'spot':
        d = .12; add(mix, norm(lp(noise(d), 500) * np.exp(-t_(d) / .025)), at, .07)
    if ty == 'cough':
        for k in range(2): d = .11; add(mix, norm(bp(noise(d), 300, 1800) * np.exp(-t_(d) / .04)), at + k * .2, .035)
    if ty == 'applause':   # the hall clapping: many hands, building and fading over two seconds
        for k in range(150):
            u = rng.uniform(0, 1); s = at + u * 2.0; clap(s, .016 * np.sin(np.pi * min(1, u * 1.25)) + .004)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'bells': bells(at, 5, .025)
finish(mix, HERE)
