"""video-88 mix ("La première neige"): catalogue #6 "Scheming (Instrumental Slowed)" placed so its rise (track 14.42 s)
lands on the cut to the yard (film 7.70); the quiet intro before it is lifted x1.8 (the cut of video-83, which held).
His room at midnight (a low room tone), a snowball bursting on the window, a padlock click when the lower floor locks the
phone, the phone slid into a pocket, the bed creaking as he stands up, his steps on the floor, the door; the yard: the
winter wind, snowballs thrown (a swish, then the soft thud of the impact), the snowman rolled (a crunch of snow), the rise
before the photo, the shutter, their laughs and claps, snow thrown in the air (a soft whoosh).
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
CUT, V = e('hit'), e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('BYGz4ttihm8')
place(mix, mus, 14.42 - CUT, 0, DUR, .5, .05, 1.6)
mix *= np.interp(tt, [0, CUT - .3, CUT, DUR], [1.8, 1.8, 1.0, 1.0])[:, None]   # its rise on the cut
room = lp(noise(DUR), 240)[:N] * np.interp(tt, [0, CUT - .05, CUT, DUR], [1, 1, 0, 0]); add(mix, norm(room), 0, .007)   # his room
wind = bp(noise(DUR), 200, 900)[:N] * (1 + .4 * np.sin(tt * .9)) * np.interp(tt, [0, CUT - .05, CUT, DUR], [0, 0, 1, 1]); add(mix, norm(wind), 0, .009)   # the yard
rng = np.random.default_rng(88)
def swish(at, g, d=.22, lo=300, hi=1600):
    add(mix, norm(bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d)), at, g)
def step(at, g):
    d = .05; add(mix, norm(lp(noise(d), 900) * np.exp(-t_(d) / .012)), at, g)
def splat(at, g):   # a snowball bursting: a soft low thud and a short crunch of snow
    d = .1; add(mix, norm(lp(noise(d), 300) * np.exp(-t_(d) / .02)), at, g)
    d = .14; add(mix, norm(bp(noise(d), 1500, 5000) * np.exp(-t_(d) / .03)), at + .005, g * .5)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'splat': splat(at, .06)
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'pocket': swish(at, .02, .25, 400, 2500)   # the phone slid into a pocket
    if ty == 'chair': swish(at, .02, .2, 150, 700)      # the bed creaks as he gets up
    if ty == 'steps':   # three steps on the wooden floor
        for k in range(3): step(at + k * .22 + rng.uniform(0, .02), .025)
    if ty == 'door':     # the door handle and the door swinging open
        d = .04; add(mix, norm(bp(noise(d), 1200, 4000) * np.exp(-t_(d) / .006)), at - .15, .04); swish(at - .1, .015, .35, 200, 900)
    if ty == 'throw':    # a snowball thrown: a short swish, the thud on the coat 0.42 s later
        swish(at, .02, .2, 600, 2400); splat(at + .42, .05)
    if ty == 'crunch':   # the snowman rolled in the snow: a long soft crunch
        d = 1.4; env = np.sin(np.pi * t_(d) / d) * (1 + .5 * np.sin(t_(d) * 30)); add(mix, norm(bp(noise(d), 1200, 4500) * env), at, .014)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'shutter':  # the phone camera: two quick clicks
        for k, g in ((0, .05), (.07, .035)): d = .025; add(mix, norm(bp(noise(d), 2000, 7000) * np.exp(-t_(d) / .004)), at + k, g)
    if ty == 'cheer':    # their claps after the photo, 1.4 s, a natural swell and fade
        for p in range(3):
            k = at + rng.uniform(0, .12); rate = rng.uniform(.18, .24)
            while k < at + 1.4:
                d = .04; g = .02 * min(1, (k - at) / .25 + .3) * max(0, 1 - max(0, k - at - .9) / .5)
                add(mix, norm(bp(noise(d), 700 + 200 * p, 5000) * np.exp(-t_(d) / .008)), k, g); k += rate + rng.uniform(-.02, .02)
    if ty == 'whoosh': swish(at, .025, .6, 500, 3000)   # snow thrown in the air
finish(mix, HERE)
