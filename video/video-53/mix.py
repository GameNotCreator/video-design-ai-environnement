"""video-53 mix ("Minuit"): catalogue #5 "I'll Do It (Instrumental)" from track 3.0 s, so its rise (track 17.0 s) lands
on the verdict (film 14.0); its intro is ~11 dB under the rise, so the evening is lifted ×2.4. A padlock click when the
lower floor locks the phone, keys typing (calm at 21:00, frantic at 23:58), a soft confirmation tone when he submits at
22:04, an error buzz when the platform closes at 00:01, a short rise on the verdict, a chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('kn5HyDC8q7c')
place(mix, mus, 17.0 - V, 0, DUR, .55, .05, 1.6)
mix *= np.interp(tt, [0, 13.4, 14.0, DUR], [2.4, 2.4, 1.0, 1.0])[:, None]
room = bp(noise(DUR), 100, 600)[:N]; add(mix, norm(room), 0, .01)
rng = np.random.default_rng(53)
key = lambda at, g: add(mix, norm(bp(noise(.03), 1800, 6000) * np.exp(-t_(.03) / .006)), at, g)
for x in EV:
    ty = x['type']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'keys':
        for k in range(12): key(x['t'] + .1 + k * .12 + rng.uniform(0, .04), .02)
    if ty == 'keysfast':
        for k in range(30): key(x['t'] + .1 + k * .07 + rng.uniform(0, .02), .025)
    if ty == 'sent': add(mix, tone(988, .3, .1), x['t'], .04); add(mix, tone(1319, .5, .2), x['t'] + .12, .04)
    if ty == 'buzz':
        d = .45; b = np.sign(np.sin(2 * np.pi * 140 * t_(d))) * np.minimum(1, t_(d) / .01) * np.minimum(1, (d - t_(d)) / .05); add(mix, norm(lp(b, 2500)), x['t'], .03)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
