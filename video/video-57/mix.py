"""video-57 mix ("Le chat"): catalogue #1 "Stranger Things Main Theme" from track 42.0 s: the steady pulse under the
evening, its quieter bars under his calls to the cat, and the full pulse back on the verdict (track 56.0 s at film 14.0).
A meow when the cat comes with its string, a padlock click when the lower floor locks the phone, a little bell when they
play, a short sad meow when it gives up upstairs, purring on his lap, a short rise on the verdict, a chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('01qStKYB7ts')
place(mix, mus, 56.0 - V, 0, DUR, .55, .05, 1.6)
room = bp(noise(DUR), 100, 600)[:N]; add(mix, norm(room), 0, .01)

def meow(d, f0, f1, f2):
    """a synthetic meow: a rising then falling pitch, a nasal band-pass, a soft attack"""
    tt_ = t_(d); f = np.interp(tt_, [0, d * .35, d], [f0, f1, f2]); ph = 2 * np.pi * np.cumsum(f) / SR
    s = (np.sin(ph) + .5 * np.sin(2 * ph) + .25 * np.sin(3 * ph)) * np.minimum(1, tt_ / .04) * np.minimum(1, (d - tt_) / .12)
    return norm(bp(s, 400, 3000))
for x in EV:
    ty = x['type']
    if ty == 'meow': add(mix, meow(.55, 520, 760, 480), x['t'], .05)
    if ty == 'meowsad': add(mix, meow(.7, 600, 520, 360), x['t'], .04)
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'jingle':
        for k in range(4): add(mix, tone(3520 + 220 * (k % 2), .18, .05), x['t'] + .15 + k * .09, .02)
    if ty == 'purr':
        d = 2.4; s = lp(noise(d), 180) * (1 + .9 * np.sin(2 * np.pi * 25 * t_(d))) * np.minimum(1, t_(d) / .4) * np.minimum(1, (d - t_(d)) / .6); add(mix, norm(s), x['t'], .03)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
