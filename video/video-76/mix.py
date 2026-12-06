"""video-76 mix ("Le télescope"): catalogue #7 "Acid Rain (Slowed)" from track 13.0 s, so its first big hit (track
24.0 s) lands on Saturn appearing in the eyepiece (film 11.0) and the bars after it carry the verdict and the end card;
the quiet intro is lifted x1.9 until the hit.
The living room (a soft room tone), a padlock click when the lower floor locks the phone, steps on the rug, the dust
cap popping off, the lamp switched off, a blanket rustling as the cousin falls asleep upstairs; then the garden (a
light winter wind, steps in the snow), two clicks of the focuser on the Moon, the tube swinging, a sparkle for Saturn,
the tree lights switched off upstairs; on Christmas Eve, the drawing unfolded, warm bells and the family clapping.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V, GARDEN, SAT = e('verdict'), e('garden'), e('saturn')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('A9hzqHsocEA')
place(mix, mus, 24.0 - SAT, 0, DUR, .55, .05, 1.6)
mix *= np.interp(tt, [0, SAT - .35, SAT, DUR], [1.9, 1.9, 1.0, 1.0])[:, None]   # its first big hit (track 24.0 s) on Saturn
room = lp(noise(DUR), 220)[:N] * np.interp(tt, [0, GARDEN - .05, GARDEN, V - .05, V, DUR], [1, 1, .4, .4, 1, 1]); add(mix, norm(room), 0, .008)   # the living room
wind = bp(noise(DUR), 180, 1100)[:N] * (.7 + .3 * np.sin(2 * np.pi * .23 * tt) * np.sin(2 * np.pi * .07 * tt + 1)) * np.interp(tt, [0, GARDEN, GARDEN + .3, V - .3, V, DUR], [0, 0, 1, 1, 0, 0])
add(mix, norm(wind), 0, .014)   # a light winter wind in the garden
rng = np.random.default_rng(76)
def rustle(at, d, g, lo=1800, hi=7000):   # paper or fabric
    env = np.sin(np.pi * t_(d) / d) ** 2 * (.6 + .4 * np.abs(np.sin(2 * np.pi * 23 * t_(d))))
    add(mix, norm(bp(noise(d), lo, hi) * env), at, g)
def click(at, g, lo=1500, hi=6000, d=.035):
    add(mix, norm(bp(noise(d), lo, hi) * np.exp(-t_(d) / .006)), at, g)
def bells(at, n, g):
    for i in range(n): f = [2093, 2637, 3136, 2349, 2794][i % 5]; add(mix, tone(f, .9, .25) + tone(f * 2.01, .9, .12) * .3, at + i * .14 + rng.uniform(0, .03), g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'steps':
        for k in range(4): d = .05; add(mix, norm(lp(noise(d), 900) * np.exp(-t_(d) / .012)), at + k * .25 + rng.uniform(0, .02), .025)
    if ty == 'cap':   # the dust cap popping off
        d = .06; add(mix, norm(bp(noise(d), 600, 2600) * np.exp(-t_(d) / .012)), at, .05); add(mix, tone(520, .08, .05), at, .02)
    if ty == 'switch': click(at, .06, 1200, 5000); click(at + .05, .03, 800, 3000)
    if ty == 'sleep': rustle(at, .6, .02, 500, 3000)
    if ty == 'snow':   # steps in the snow: a few crunchy grains each
        for k in range(4):
            s = at + k * .3
            for j in range(6): d = .015; add(mix, norm(bp(noise(d), 1200, 5000)), s + j * .012 + rng.uniform(0, .006), .012)
    if ty == 'focus': click(at, .035, 2500, 8000, .02); click(at + .16, .035, 2500, 8000, .02)
    if ty == 'swing':   # the tube turning on its mount
        d = .5; add(mix, norm(lp(noise(d), 700) * np.sin(np.pi * t_(d) / d) ** 2), at, .025)
    if ty == 'saturn':
        for i, f in enumerate([1568, 2093, 2637, 3136]): add(mix, tone(f, .6, .18), at + .05 + i * .07, .025)
    if ty == 'paper': rustle(at, .35, .03)
    if ty == 'applause':   # three people clapping on the sofa
        for k in range(22):
            u = rng.uniform(0, 1); d = .04; add(mix, norm(bp(noise(d), 700, 5000) * np.exp(-t_(d) / .01)), at + u * 1.8, .02 * np.sin(np.pi * min(1, u * 1.2)) + .006)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'bells': bells(at, 5, .025)
finish(mix, HERE)
