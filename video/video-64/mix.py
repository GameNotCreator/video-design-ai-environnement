"""video-64 mix ("Le nouveau de la résidence"): catalogue #5 "I'll Do It (Instrumental)" from track 3.0 s, so its
strongest bar (track 17 s) lands on the verdict (film 14.0); the quiet intro is lifted ×2.4. Suitcase wheels on the
floor, a padlock click when the lower floor locks the phone, the gas catching (a soft whoosh), pasta poured into the pot,
a deck shuffled a month later, a card slapped on the pile, a short rise on the verdict, a chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('kn5HyDC8q7c')
place(mix, mus, 17.0 - V, 0, DUR, .55, .05, 1.6)
mix *= np.interp(tt, [0, 13.4, 14.0, DUR], [2.4, 2.4, 1.0, 1.0])[:, None]
room = bp(noise(DUR), 100, 600)[:N]; add(mix, norm(room), 0, .01)
rng = np.random.default_rng(64)
for x in EV:
    ty = x['type']
    if ty == 'wheels':
        d = .7; s = bp(noise(d), 200, 1400) * (1 + .5 * np.sin(2 * np.pi * 22 * t_(d))) * np.minimum(1, t_(d) / .1) * np.minimum(1, (d - t_(d)) / .2); add(mix, norm(s), x['t'], .02)
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'gas':
        d = .05; add(mix, norm(bp(noise(d), 3000, 8000) * np.exp(-t_(d) / .006)), x['t'] - .15, .04)        # the igniter click
        d = .6; add(mix, norm(lp(noise(d), 900) * np.minimum(1, t_(d) / .08) * np.exp(-t_(d) / .35)), x['t'], .05)  # whoosh
    if ty == 'pasta':
        for k in range(14):
            d = .03; at = x['t'] + k * .025 + rng.random() * .02; add(mix, norm(bp(noise(d), 2500, 7000) * np.exp(-t_(d) / .006)), at, .015)
    if ty == 'shuffle':
        d = .45; s = bp(noise(d), 1500, 6000) * (1 + .8 * np.sin(2 * np.pi * 30 * t_(d))) * np.exp(-t_(d) / .3); add(mix, norm(s), x['t'] + .1, .03)
    if ty == 'slap': d = .04; add(mix, norm(bp(noise(d), 800, 4000) * np.exp(-t_(d) / .008)), x['t'], .05)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
