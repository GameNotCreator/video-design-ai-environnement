"""video-51 mix ("La course"): catalogue #3 "Nightcrawler (Instrumental)" from track 5.82 s, so its drop (track 7.72 s)
lands when the lower floor starts running (film 1.9); the steady beat runs under the training months and the race. A
padlock click when he locks his phone, running steps, the crowd at the finish, a short rise and a cheer on the verdict,
a chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
RUN = e('steps')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('aQkfOkFvx2U')
place(mix, mus, 7.72 - RUN, 0, DUR, .45, .05, 1.6)
room = bp(noise(DUR), 100, 600)[:N]; add(mix, norm(room), 0, .008)
rng = np.random.default_rng(51)
for x in EV:
    ty = x['type']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'steps':
        for k in range(8): d = .06; add(mix, norm(lp(noise(d), 500) * np.exp(-t_(d) / .015)), x['t'] + k * .19, .03)
    if ty == 'crowd':
        d = 6.0; s = bp(noise(d), 250, 1500) * (.7 + .3 * np.sin(2 * np.pi * .5 * t_(d))) * np.minimum(1, t_(d) / .4) * np.minimum(1, (d - t_(d)) / .8); add(mix, norm(s), x['t'], .012)
    if ty == 'cheer':
        d = 2.0; s = bp(noise(d), 400, 3000) * np.minimum(1, t_(d) / .1) * np.exp(-t_(d) / .9); add(mix, norm(s), x['t'], .03)
        for k in range(30): d2 = .02; add(mix, norm(bp(noise(d2), 800, 5000) * np.exp(-t_(d2) / .004)), x['t'] + rng.uniform(0, 1.8), .01)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
