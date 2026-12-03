"""video-71 mix ("La coloc en pleurs"): catalogue #5 "I'll Do It (Instrumental)" from track 3.0 s, so its strongest bar
(track 17 s) lands on the verdict (film 14.0); the quiet intro is lifted x2.4 until the bar before it.
The kitchen at night (a low fridge hum), her sobs, his bedroom door, footsteps, a padlock click when the lower floor locks
the phone, the kettle switch and the water coming to the boil, the fridge opening and the can, tea poured, two mugs set
down, a month later her door, the paper, the cheer, the candle blown out, the front door closing upstairs, a short rise
on the verdict.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('kn5HyDC8q7c')
place(mix, mus, 17.0 - V, 0, DUR, .55, .05, 1.6)
mix *= np.interp(tt, [0, 13.4, 14.0, DUR], [2.4, 2.4, 1.0, 1.0])[:, None]
hum = lp(noise(DUR), 160)[:N] * (1 + .15 * np.sin(2 * np.pi * .2 * tt)) * np.interp(tt, [0, 16.9, 17.2, DUR], [1, 1, 0, 0]); add(mix, norm(hum), 0, .012)   # the fridge hum
rng = np.random.default_rng(71)
step = lambda at, g: add(mix, norm(lp(noise(.06), 900) * np.exp(-t_(.06) / .015)), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'sob':   # two short breaths caught in the throat
        for k in range(2): d = .18; env = np.sin(np.pi * t_(d) / d) ** 2; add(mix, norm(bp(noise(d), 500, 2200) * env), at + k * .32, .018)
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'steps':
        for k in range(4): step(at - .75 + k * .22 + rng.uniform(0, .03), .03)
    if ty == 'door':
        d = .25; add(mix, norm(bp(noise(d), 200, 1200) * np.exp(-t_(d) / .07)), at, .05)
    if ty == 'click':   # the kettle switch
        d = .03; add(mix, norm(bp(noise(d), 1200, 5000) * np.exp(-t_(d) / .005)), at, .05)
    if ty == 'kettle':   # the water rumbling to the boil, then the switch clicking off
        d = 1.2; env = np.interp(t_(d), [0, .9, d], [0, 1, .2]); add(mix, norm(bp(noise(d), 300, 1800) * env * (1 + .4 * np.sin(2 * np.pi * 9 * t_(d)))), at - .6, .025)
        d = .03; add(mix, norm(bp(noise(d), 1200, 5000) * np.exp(-t_(d) / .005)), at + .6, .04)
    if ty == 'fridge':   # the seal letting go
        d = .12; add(mix, norm(bp(noise(d), 300, 1500) * np.exp(-t_(d) / .04)), at, .04)
    if ty == 'fridgeShut':
        d = .08; add(mix, norm(lp(noise(d), 500) * np.exp(-t_(d) / .02)), at + .2, .06)
    if ty == 'can':   # the tab and the hiss
        d = .02; add(mix, norm(bp(noise(d), 2000, 7000) * np.exp(-t_(d) / .004)), at + .5, .05)
        d = .35; add(mix, norm(bp(noise(d), 4000, 10000) * np.exp(-t_(d) / .12)), at + .52, .025)
    if ty == 'pour':   # tea poured into two mugs
        for k in range(2): d = .45; env = np.interp(t_(d), [0, .05, .35, d], [0, 1, .8, 0]); add(mix, norm(bp(noise(d), 600, 3000) * env * (1 + .3 * np.sin(2 * np.pi * 14 * t_(d)))), at + k * .5, .025)
    if ty == 'mugs':
        for k in range(2): d = .04; add(mix, norm(bp(noise(d), 600, 3500) * np.exp(-t_(d) / .01)), at + k * .12, .05)
    if ty == 'paper':   # a sheet unfolded
        d = .25; add(mix, norm(bp(noise(d), 2500, 8000) * np.exp(-t_(d) / .08) * (1 + .6 * np.sin(2 * np.pi * 40 * t_(d)))), at - .1, .025)
    if ty == 'cheer':   # quick claps
        for k in range(4): d = .04; add(mix, norm(bp(noise(d), 600, 4000) * np.exp(-t_(d) / .01)), at + k * .16 + rng.uniform(0, .02), .04)
    if ty == 'blow':   # a soft breath, the flame out
        d = .4; env = np.sin(np.pi * t_(d) / d); add(mix, norm(bp(noise(d), 400, 2500) * env), at - .3, .03)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
finish(mix, HERE)
