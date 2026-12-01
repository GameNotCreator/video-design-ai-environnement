"""video-62 mix ("Le coloc malade"): catalogue #7 "Acid Rain (Slowed)" from track 59.82 s, so its late rise (track
73.82 s) lands on the verdict (film 14.0); its quiet bars are lifted ×2. A sneeze and a cough (the sick one), a padlock
click when the lower floor locks the phone, the kettle whistling, a spoon on the bowl, a short rise on the verdict, a
chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('A9hzqHsocEA')
place(mix, mus, 73.82 - V, 0, DUR, .5, .05, 1.6)
mix *= np.interp(tt, [0, 13.4, 14.0, DUR], [2.0, 2.0, 1.0, 1.0])[:, None]
room = bp(noise(DUR), 100, 600)[:N]; add(mix, norm(room), 0, .01)
for x in EV:
    ty = x['type']
    if ty == 'sneeze':
        d = .08; add(mix, norm(bp(noise(d), 600, 2500) * np.minimum(1, t_(d) / .03)), x['t'], .02)        # the breath in
        d = .22; add(mix, norm(bp(noise(d), 1500, 7000) * np.exp(-t_(d) / .06)), x['t'] + .12, .05)       # "atchoum"
    if ty == 'cough':
        for k in range(2): d = .14; add(mix, norm(bp(noise(d), 300, 1800) * np.exp(-t_(d) / .05)), x['t'] + k * .25, .04)
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'kettle':
        d = 1.0; f = np.interp(t_(d), [0, d], [1800, 2300]); ph = 2 * np.pi * np.cumsum(f) / SR
        s = np.sin(ph) * np.minimum(1, t_(d) / .5) * np.minimum(1, (d - t_(d)) / .2); add(mix, norm(s), x['t'] + .4, .015)
    if ty == 'clink':
        for k in range(2): add(mix, tone(3100 + 300 * k, .25, .05), x['t'] + .9 + k * .18, .02)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
