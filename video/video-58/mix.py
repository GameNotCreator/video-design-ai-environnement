"""video-58 mix ("Le concert"): catalogue #3 "Nightcrawler (Instrumental)" from track 31.0 s, so its late rise (track
45 s) lands on the verdict (film 14.0). A padlock click when the lower floor locks the phone, the door when he leaves,
the bar's murmur from 8:30, guitar strums at each hour, applause on the verdict, a short rise, a chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('aQkfOkFvx2U')
place(mix, mus, 45.0 - V, 0, DUR, .45, .05, 1.6)
room = bp(noise(DUR), 100, 600)[:N]; add(mix, norm(room), 0, .01)
B = e('crowd'); crowd = bp(noise(DUR - B), 250, 1400) * (1 + .35 * np.sin(2 * np.pi * .7 * t_(DUR - B))); add(mix, norm(crowd) * np.minimum(1, t_(DUR - B) / .6), B, .012)

def pluck(f, d=1.2):
    """a plucked string: decaying harmonics"""
    x = t_(d); return sum(np.sin(2 * np.pi * f * k * x) * np.exp(-x * (2.5 + k)) / k for k in range(1, 6))
CH = [196.0, 246.9, 293.7, 392.0]   # G major
for x in EV:
    ty = x['type']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'door':
        d = .3; add(mix, norm(lp(noise(d), 400) * np.exp(-t_(d) / .07)), x['t'], .08); add(mix, norm(bp(noise(.06), 1500, 4000) * np.exp(-t_(.06) / .01)), x['t'] - .05, .035)
    if ty == 'strum':
        for k, f in enumerate(CH): add(mix, norm(pluck(f)), x['t'] + .1 + k * .025, .03)
    if ty == 'applause':
        d = 2.6; s = bp(noise(d), 800, 6000) * (1 + .6 * np.sign(np.sin(2 * np.pi * 9 * t_(d)))) * np.minimum(1, t_(d) / .15) * np.minimum(1, (d - t_(d)) / 1.0); add(mix, norm(s), x['t'] + .05, .03)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
