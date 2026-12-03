"""video-74 mix ("La tablette de mamie"): catalogue #6 "you lost - Scheming (slowed)" from track 0.4 s: its quiet, sad
opening under Sunday and the empty Christmas, its fuller section arriving on the verdict (track 14.4 s at film 14.0).
Grandma's living room (a soft room tone, the wall clock ticking), a padlock click when the lower floor locks the phone,
the sofa cushion as he slides next to her, her taps on the glass, the video-call ring, the connect chime, the tablet set
down on the sofa, a low swell and small bells on Christmas Eve, the failed-call tones upstairs, a soft blip for each
family tile, a rise and warm bells on the verdict.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('BYGz4ttihm8')
place(mix, mus, 14.4 - V, 0, DUR, .55, .05, 1.6)
fade = np.interp(tt, [0, 16.9, 17.2, DUR], [1, 1, 0, 0])
room = lp(noise(DUR), 220)[:N] * fade; add(mix, norm(room), 0, .008)                      # the quiet room
rng = np.random.default_rng(74)
for k in np.arange(.3, 16.9, 1.0):                                                       # the wall clock
    d = .02; add(mix, norm(bp(noise(d), 2500, 7000) * np.exp(-t_(d) / .004)), k, .012)
def tap(at, g=.05):   # a fingertip on glass: a short bright click with a faint tone
    d = .02; add(mix, norm(bp(noise(d), 2000, 8000) * np.exp(-t_(d) / .004)), at, g); add(mix, tone(1200, .05, .015), at, g * .3)
def ring(at, n):   # a soft video-call ring: two rising notes, repeated
    for i in range(n): add(mix, tone(660, .16, .08), at + i * .55, .035); add(mix, tone(880, .2, .1), at + i * .55 + .16, .035)
def bells(at, n, g):
    for i in range(n): f = [2093, 2637, 3136, 2349, 2794][i % 5]; add(mix, tone(f, .9, .25) + tone(f * 2.01, .9, .12) * .3, at + i * .14 + rng.uniform(0, .03), g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'slide':
        d = .4; add(mix, norm(bp(noise(d), 300, 2000) * np.sin(np.pi * t_(d) / d) ** 2), at, .03)
    if ty == 'tap': tap(at)
    if ty == 'ring1': ring(at, 1)
    if ty == 'ring': ring(at, 2)
    if ty == 'connect':
        for i, f in enumerate([1047, 1319, 1568]): add(mix, tone(f, .5, .14), at + i * .07, .04)
    if ty == 'down':
        d = .12; add(mix, norm(lp(noise(d), 400) * np.exp(-t_(d) / .03)), at, .06)
    if ty == 'noel':
        d = .5; add(mix, norm(lp(noise(d), 300) * np.exp(-t_(d) / .18)), at, .03); bells(at + .1, 4, .02)
    if ty == 'fail':
        add(mix, tone(494, .22, .12), at, .04); add(mix, tone(370, .32, .16), at + .22, .04)
    if ty == 'pop': add(mix, tone(990, .12, .04), at, .035)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'bells': bells(at, 5, .025)
finish(mix, HERE)
