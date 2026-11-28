"""video-47 mix ("Le job étudiant"): catalogue #1 "Stranger Things Main Theme" from track 42.0 s: the steady pulse under
the night and the morning, its quieter bars (track 52–55 s) under the boss's question, and the full pulse back on the
verdict (track 56.0 s at film 14.0). A padlock click when the lower floor locks the phone, the 7 a.m. alarm beeping, the
coffee machine's steam, the café door bell at 9:40, a short rise on the verdict, a chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('01qStKYB7ts')
place(mix, mus, 56.0 - V, 0, DUR, .55, .05, 1.6)
room = bp(noise(DUR), 100, 600)[:N]; add(mix, norm(room), 0, .01)
for x in EV:
    ty = x['type']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'alarm':
        for k in range(6):
            d = .12; b = np.sign(np.sin(2 * np.pi * 2000 * t_(d))) * np.minimum(1, t_(d) / .005) * np.minimum(1, (d - t_(d)) / .01)
            add(mix, norm(lp(b, 5000)), x['t'] + (k // 2) * .4 + (k % 2) * .16, .03)
    if ty == 'steam':
        d = 1.0; s = bp(noise(d), 2000, 8000) * np.minimum(1, t_(d) / .1) * np.minimum(1, (d - t_(d)) / .4); add(mix, norm(s), x['t'] + .1, .025)
    if ty == 'bell': add(mix, tone(1568, .9, .25), x['t'], .04); add(mix, tone(1318, 1.0, .3), x['t'] + .12, .035)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
