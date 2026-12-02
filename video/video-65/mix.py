"""video-65 mix ("La fête surprise"): catalogue #4 "IMPXSTR - GALAXY!" from track 4.0 s, so the track's strongest bar
(track 18 s) lands on the verdict (film 14.0). A padlock click when the lower floor locks the phone, the front door
each time it opens (he goes out, he comes back, Julie comes in), the cake box set on the table, the light switch at
8 p.m., the "Surprise!" (a short cheer and claps), her breath on the candles, applause on the verdict, a short rise,
a chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('Q_rAdk72b-k')
place(mix, mus, 18.0 - V, 0, DUR, .5, .05, 1.6)
room = bp(noise(DUR), 100, 600)[:N]; add(mix, norm(room), 0, .01)
rng = np.random.default_rng(65)
clap = lambda at, g: add(mix, norm(bp(noise(.04), 900, 5000) * np.exp(-t_(.04) / .007)), at, g)
for x in EV:
    ty = x['type']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'door':
        d = .3; add(mix, norm(lp(noise(d), 400) * np.exp(-t_(d) / .07)), x['t'], .07); add(mix, norm(bp(noise(.06), 1500, 4000) * np.exp(-t_(.06) / .01)), x['t'] - .05, .03)
    if ty == 'box': d = .12; add(mix, norm(lp(noise(d), 700) * np.exp(-t_(d) / .03)), x['t'], .06)
    if ty == 'switch': d = .03; add(mix, norm(bp(noise(d), 2000, 7000) * np.exp(-t_(d) / .004)), x['t'], .06)
    if ty == 'surprise':
        d = .9; s = bp(noise(d), 500, 2500) * (1 + .4 * np.sin(2 * np.pi * 7 * t_(d))) * np.minimum(1, t_(d) / .05) * np.exp(-t_(d) / .4); add(mix, norm(s), x['t'], .035)
        for k in range(10): clap(x['t'] + .25 + k * .14 + rng.uniform(0, .05), .03)
    if ty == 'blow':
        d = .55; s = bp(noise(d), 300, 3000) * np.minimum(1, t_(d) / .08) * np.exp(-t_(d) / .25); add(mix, norm(s), x['t'] - .05, .04)
        for k in range(26): clap(x['t'] + .45 + k * .085 + rng.uniform(0, .05), .028 * (1 - k / 40))
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
