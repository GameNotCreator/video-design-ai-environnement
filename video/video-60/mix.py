"""video-60 mix ("Le voisin"): catalogue #5 "I'll Do It (Instrumental)" from track 3.0 s, so its strongest bar (track
17 s) lands on the verdict (film 14.0); the quiet intro is lifted ×2.4. Slow footsteps on the stairs, a padlock click
when the lower floor locks the phone, the orange bouncing away, her door, two soft taps, a short rise on the verdict, a
chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('kn5HyDC8q7c')
place(mix, mus, 17.0 - V, 0, DUR, .55, .05, 1.6)
mix *= np.interp(tt, [0, 13.4, 14.0, DUR], [2.4, 2.4, 1.0, 1.0])[:, None]
room = bp(noise(DUR), 100, 600)[:N]; add(mix, norm(room), 0, .01)
thud = lambda d=.12: norm(lp(noise(d), 300) * np.exp(-t_(d) / .03))
for x in EV:
    ty = x['type']
    if ty == 'steps':
        for k in range(5): add(mix, thud(), x['t'] + k * .5, .03)
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'drop':
        for k, g in enumerate([.03, .02, .012, .007]): add(mix, thud(.08), x['t'] + .05 + k * .18 * (1 - k * .15), g)
    if ty == 'door':
        d = .3; add(mix, norm(lp(noise(d), 400) * np.exp(-t_(d) / .07)), x['t'], .08); add(mix, norm(bp(noise(.06), 1500, 4000) * np.exp(-t_(.06) / .01)), x['t'] - .05, .035)
    if ty == 'knock':
        for k in range(2): add(mix, norm(bp(noise(.05), 200, 1200) * np.exp(-t_(.05) / .012)), x['t'] + k * .22, .04)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
