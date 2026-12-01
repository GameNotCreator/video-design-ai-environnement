"""video-63 mix ("Le sapin"): catalogue #2 "Can You Hear The Music" from track 10.98 s, so its rise (track 24.98 s)
lands on the verdict (film 14.0); its intro is ~10 dB under the rise, so the afternoon and the evening are lifted ×2.4.
A padlock click when the lower floor locks the phone, a foot on the wooden stool, a small glass tink when the star is
hung on a low branch upstairs, a bright chime when it goes on top downstairs, the click of the tree lights in the evening
(with a soft shimmer), a short rise on the verdict.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('4JZ-o3iAJv4')
place(mix, mus, 24.98 - V, 0, DUR, .6, .05, 1.6)
mix *= np.interp(tt, [0, 13.4, 14.0, DUR], [2.4, 2.4, 1.0, 1.0])[:, None]
room = bp(noise(DUR), 100, 600)[:N]; add(mix, norm(room), 0, .01)
for x in EV:
    ty = x['type']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'step':
        d = .09; add(mix, norm(lp(noise(d), 500) * np.exp(-t_(d) / .025)), x['t'] + .1, .08)                 # a foot on the stool
        d = .05; add(mix, norm(bp(noise(d), 800, 2500) * np.exp(-t_(d) / .01)), x['t'] + .12, .03)           # the wood creaks
    if ty == 'tink': add(mix, tone(2600, .35, .06), x['t'], .025)
    if ty == 'star':
        for k, fq in enumerate([1568, 2093, 2637]): add(mix, tone(fq, .9, .25), x['t'] + k * .07, .03)
    if ty == 'switch':
        d = .03; add(mix, norm(bp(noise(d), 2000, 7000) * np.exp(-t_(d) / .005)), x['t'], .07)
        for k, fq in enumerate([2349, 2793, 3136, 3729]): add(mix, tone(fq, .7, .2), x['t'] + .1 + k * .09, .012)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
