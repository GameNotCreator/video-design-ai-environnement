"""video-54 mix ("Le train"): catalogue #6 "Scheming (Instrumental Slowed)" from track 0.4 s, so its drop (track 14.4 s)
lands on the verdict (film 14.0); its slow intro is lifted ×1.4. A padlock click when the lower floor locks the phone,
the 6:45 alarm beeping, the front door when he leaves, the train coming in at 10:30, a short rise on the verdict, a chime
on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('BYGz4ttihm8')
place(mix, mus, 14.4 - V, 0, DUR, .55, .05, 1.6)
mix *= np.interp(tt, [0, 13.4, 14.0, DUR], [1.4, 1.4, 1.0, 1.0])[:, None]
room = bp(noise(DUR), 100, 600)[:N]; add(mix, norm(room), 0, .01)
for x in EV:
    ty = x['type']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'alarm':
        for k in range(6):
            d = .12; b = np.sign(np.sin(2 * np.pi * 2000 * t_(d))) * np.minimum(1, t_(d) / .005) * np.minimum(1, (d - t_(d)) / .01)
            add(mix, norm(lp(b, 5000)), x['t'] + (k // 2) * .4 + (k % 2) * .16, .03)
    if ty == 'door':
        d = .3; add(mix, norm(lp(noise(d), 400) * np.exp(-t_(d) / .07)), x['t'], .08); add(mix, norm(bp(noise(.06), 1500, 4000) * np.exp(-t_(.06) / .01)), x['t'] - .05, .035)
    if ty == 'train':
        d = 1.4; s = lp(noise(d), 300) * np.minimum(1, t_(d) / .3) * np.minimum(1, (d - t_(d)) / .5) * (1 + .4 * np.sin(2 * np.pi * 6 * t_(d))); add(mix, norm(s), x['t'], .05)
        add(mix, tone(660, .6, .3), x['t'] + 1.2, .03); add(mix, tone(550, .8, .4), x['t'] + 1.5, .03)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
