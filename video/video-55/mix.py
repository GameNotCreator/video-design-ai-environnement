"""video-55 mix ("Le resto U"): catalogue #7 "Acid Rain (Slowed)" from track 59.82 s, so its late rise (track 73.82 s)
lands on the verdict (film 14.0); its quiet bars before the rise are lifted ×2. The murmur of the canteen, a padlock click
when the lower floor locks the phone, cutlery clinking, a short burst of laughter, two chairs scraping when the friends
leave upstairs, a short rise on the verdict, a chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('A9hzqHsocEA')
place(mix, mus, 73.82 - V, 0, DUR, .5, .05, 1.6)
mix *= np.interp(tt, [0, 13.4, 14.0, DUR], [2.0, 2.0, 1.0, 1.0])[:, None]
room = bp(noise(DUR), 150, 900)[:N] * (1 + .3 * np.sin(2 * np.pi * .23 * tt))
add(mix, norm(room), 0, .014)
rng = np.random.default_rng(55)
for x in EV:
    ty = x['type']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'clink':
        for k in range(3): add(mix, tone(2600 + 400 * k, .25, .05), x['t'] + .1 + k * .22 + rng.uniform(0, .05), .02)
    if ty == 'laugh':
        for k in range(5):
            d = .14; s = bp(noise(d), 300, 1500) * np.sin(np.pi * t_(d) / d) * (1 + .6 * np.sin(2 * np.pi * 9 * t_(d))); add(mix, norm(s), x['t'] + .1 + k * .17, .018)
    if ty == 'chairs':
        for k in range(2):
            d = .35; s = bp(noise(d), 400, 1800) * np.sin(np.pi * t_(d) / d) * (1 + .8 * np.sin(2 * np.pi * 34 * t_(d))); add(mix, norm(s), x['t'] + k * .12, .03)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
