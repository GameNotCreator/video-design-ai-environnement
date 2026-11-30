"""video-56 mix ("La lettre de motivation"): catalogue #4 "IMPXSTR - GALAXY!" from track 4.0 s, so the track's strongest
bar (track 18 s) lands on the reply (film 14.0). A padlock click when the lower floor locks the phone, keys typing (calm
downstairs, frantic upstairs on Friday night), a soft tone when the letter is sent, the bedroom door when his mother comes
in (and leaves upstairs), paper unfolding, a short rise on the verdict, a chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('Q_rAdk72b-k')
place(mix, mus, 18.0 - V, 0, DUR, .5, .05, 1.6)
room = bp(noise(DUR), 100, 600)[:N]; add(mix, norm(room), 0, .01)
rng = np.random.default_rng(56)
key = lambda at, g: add(mix, norm(bp(noise(.03), 1800, 6000) * np.exp(-t_(.03) / .006)), at, g)
for x in EV:
    ty = x['type']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'keys':
        for k in range(12): key(x['t'] + .1 + k * .12 + rng.uniform(0, .04), .02)
    if ty == 'keysfast':
        for k in range(22): key(x['t'] + .1 + k * .07 + rng.uniform(0, .02), .025)
    if ty == 'sent': add(mix, tone(988, .3, .1), x['t'], .04); add(mix, tone(1319, .5, .2), x['t'] + .12, .04)
    if ty == 'door':
        d = .3; add(mix, norm(lp(noise(d), 400) * np.exp(-t_(d) / .07)), x['t'], .08); add(mix, norm(bp(noise(.06), 1500, 4000) * np.exp(-t_(.06) / .01)), x['t'] - .05, .035)
    if ty == 'paper':
        for k in range(3):
            d = .12; s = bp(noise(d), 2000, 7000) * np.sin(np.pi * t_(d) / d); add(mix, norm(s), x['t'] - .3 + k * .1, .025)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
