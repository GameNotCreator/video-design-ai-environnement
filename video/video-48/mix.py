"""video-48 mix ("L'exposé de groupe"): catalogue #6 "Scheming (Instrumental Slowed)" from track 0.4 s, so its drop
(track 14.4 s, "la reprise en main") lands on the verdict (film 14.0); its slow intro is lifted ×1.4 (the drop still stands out). A padlock click when
the lower floor locks the phone, keys typing while he writes his slides (22:00), the class bell at 8, a short rise and
applause on the verdict, a chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('BYGz4ttihm8')
place(mix, mus, 14.4 - V, 0, DUR, .55, .05, 1.6)
mix *= np.interp(tt, [0, 13.4, 14.0, DUR], [1.4, 1.4, 1.0, 1.0])[:, None]
room = bp(noise(DUR), 100, 600)[:N]; add(mix, norm(room), 0, .01)
rng = np.random.default_rng(48)
for x in EV:
    ty = x['type']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'keys':
        for k in range(14):
            d = .03; add(mix, norm(bp(noise(d), 1800, 6000) * np.exp(-t_(d) / .006)), x['t'] + .1 + k * .1 + rng.uniform(0, .04), .02)
    if ty == 'bell':
        d = 1.2; b = (np.sin(2 * np.pi * 880 * t_(d)) + .5 * np.sin(2 * np.pi * 1320 * t_(d))) * (1 + .5 * np.sin(2 * np.pi * 18 * t_(d))) * np.exp(-t_(d) / .5); add(mix, norm(b), x['t'], .05)
    if ty == 'applause':
        for k in range(40):
            d = .02; add(mix, norm(bp(noise(d), 800, 5000) * np.exp(-t_(d) / .004)), x['t'] + rng.uniform(0, 2.2), .012)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
