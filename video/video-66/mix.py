"""video-66 mix ("Le Nuclear lock"): catalogue #1 "Stranger Things Main Theme" from track 42.0 s: its steady pulse under
the night, the full pulse back on the verdict (track 56.0 s at film 14.0). A padlock click when the lower floor locks
the phone, a low double buzz each time the lock refuses (his tap, the deleted app), the phone powering down and back up
on the restart, a short whoosh when he drags the app to the bin, the phone set face down on the night table, the light
switch, a short rise on the verdict, a chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('01qStKYB7ts')
place(mix, mus, 56.0 - V, 0, DUR, .55, .05, 1.6)
room = bp(noise(DUR), 100, 600)[:N]; add(mix, norm(room), 0, .01)
def sweep(f0, f1, d, tau):
    tt_ = t_(d); f = f0 + (f1 - f0) * tt_ / d; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt_ / tau)
for x in EV:
    ty = x['type']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'deny':
        for k in range(2): d = .12; add(mix, norm(bp(noise(d), 120, 400) * np.sin(2 * np.pi * 150 * t_(d)) * np.exp(-t_(d) / .05)), x['t'] + k * .16, .07)
    if ty == 'off': add(mix, sweep(900, 180, .45, .2), x['t'], .05)
    if ty == 'boot': add(mix, tone(660, .4, .15), x['t'], .035); add(mix, tone(990, .5, .2), x['t'] + .12, .035)
    if ty == 'trash': d = .25; add(mix, norm(bp(noise(d), 1500, 6000) * np.sin(np.pi * t_(d) / d)), x['t'], .03)
    if ty == 'put': d = .06; add(mix, norm(lp(noise(d), 900) * np.exp(-t_(d) / .015)), x['t'], .06)
    if ty == 'switch': d = .03; add(mix, norm(bp(noise(d), 2000, 7000) * np.exp(-t_(d) / .004)), x['t'], .06)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
