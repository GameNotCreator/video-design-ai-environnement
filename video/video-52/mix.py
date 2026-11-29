"""video-52 mix ("Le dîner de famille"): catalogue #2 "Can You Hear The Music" from track 10.98 s, so its rise (track
24.98 s) lands on the verdict (film 14.0); its intro is ~10 dB under the rise, so the dinner is lifted ×2.4. A padlock
click when the lower floor locks the phone, cutlery clinking, a short burst of laughter, a short rise on the verdict, a
chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('4JZ-o3iAJv4')
place(mix, mus, 24.98 - V, 0, DUR, .6, .05, 1.6)
mix *= np.interp(tt, [0, 13.4, 14.0, DUR], [2.4, 2.4, 1.0, 1.0])[:, None]
room = bp(noise(DUR), 100, 600)[:N]; add(mix, norm(room), 0, .01)
rng = np.random.default_rng(52)
for x in EV:
    ty = x['type']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'clink':
        for k in range(3): add(mix, tone(2600 + 400 * k, .25, .05), x['t'] + .1 + k * .22 + rng.uniform(0, .05), .02)
    if ty == 'laugh':
        for k in range(5):
            d = .14; s = bp(noise(d), 300, 1500) * np.sin(np.pi * t_(d) / d) * (1 + .6 * np.sin(2 * np.pi * 9 * t_(d))); add(mix, norm(s), x['t'] + .1 + k * .17, .018)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
