"""video-59 mix ("L'appel de papa"): catalogue #2 "Can You Hear The Music" from track 10.98 s, so its rise (track 24.98 s)
lands on the verdict (film 14.0); its intro is ~10 dB under the rise, so the evening is lifted ×2.4. A padlock click when
the lower floor locks the phone, keys typing, the phone ringing at 8 p.m., a short low blip when the call is declined,
the call connecting at 10 p.m., a little laughter, a short rise on the verdict, a chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('4JZ-o3iAJv4')
place(mix, mus, 24.98 - V, 0, DUR, .6, .05, 1.6)
mix *= np.interp(tt, [0, 13.4, 14.0, DUR], [2.4, 2.4, 1.0, 1.0])[:, None]
room = bp(noise(DUR), 100, 600)[:N]; add(mix, norm(room), 0, .01)
rng = np.random.default_rng(59)
key = lambda at, g: add(mix, norm(bp(noise(.03), 1800, 6000) * np.exp(-t_(.03) / .006)), at, g)
for x in EV:
    ty = x['type']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'keys':
        for k in range(12): key(x['t'] + .1 + k * .12 + rng.uniform(0, .04), .02)
    if ty == 'ring':
        for k in range(2):
            d = .5; s = (np.sin(2 * np.pi * 880 * t_(d)) + np.sin(2 * np.pi * 1100 * t_(d))) * (1 + np.sign(np.sin(2 * np.pi * 20 * t_(d)))) / 2 * np.minimum(1, (d - t_(d)) / .05)
            add(mix, norm(s), x['t'] + .1 + k * .7, .03)
    if ty == 'decline': add(mix, tone(440, .25, .08), x['t'], .04); add(mix, tone(330, .3, .1), x['t'] + .12, .04)
    if ty == 'dial': add(mix, tone(660, .3, .1), x['t'], .03); add(mix, tone(880, .4, .15), x['t'] + .15, .03)
    if ty == 'laugh':
        for k in range(5):
            d = .14; s = bp(noise(d), 300, 1500) * np.sin(np.pi * t_(d) / d) * (1 + .6 * np.sin(2 * np.pi * 9 * t_(d))); add(mix, norm(s), x['t'] + .1 + k * .17, .016)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
