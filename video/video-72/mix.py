"""video-72 mix ("La permanence"): catalogue #4 "GALAXY!" placed so its strongest bar (track 18 s) lands on the verdict
(film 14.0); the film opens on track 4 s, where the beat is already in.
The university corridor (a low room tone and the wall clock ticking), a padlock click when the lower floor locks the
phone, footsteps, her office door, the marker squeaking on the whiteboard, the answer circled, her clap, the door shut
upstairs at five, the exam hall (a quieter room tone), the sheet turned over, the pen scratching downstairs, the answer
boxed, a short rise on the verdict.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V, EX, W, DN = e('verdict'), e('hall'), e('pen'), [x['t'] for x in EV if x['type'] == 'circle'][-1]
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('Q_rAdk72b-k')
place(mix, mus, 18.0 - V, 0, DUR, .5, .05, 1.6)
room = lp(noise(DUR), 220)[:N] * np.interp(tt, [0, EX - .05, EX + .1, 16.9, 17.2, DUR], [1, 1, .6, .6, 0, 0]); add(mix, norm(room), 0, .012)
rng = np.random.default_rng(72)
tick = lambda at, g: add(mix, norm(bp(noise(.015), 2500, 7000) * np.exp(-t_(.015) / .003)), at, g)
for k in range(int(EX)): tick(.05 + k, .02)              # the corridor clock, one tick a second until exam day
step = lambda at, g: add(mix, norm(lp(noise(.06), 900) * np.exp(-t_(.06) / .015)), at, g)
squeak = lambda at, d, g: add(mix, norm(bp(noise(d), 1800, 4200) * (1 + .5 * np.sin(2 * np.pi * 23 * t_(d))) * np.interp(t_(d), [0, .02, d - .03, d], [0, 1, 1, 0])), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'steps':
        for k in range(4): step(at - .75 + k * .22 + rng.uniform(0, .03), .03)
    if ty == 'door':
        d = .25; add(mix, norm(bp(noise(d), 200, 1200) * np.exp(-t_(d) / .07)), at, .05)
    if ty == 'doorShut':   # a low thud and the latch
        d = .12; add(mix, norm(lp(noise(d), 400) * np.exp(-t_(d) / .03)), at, .08)
        d = .03; add(mix, norm(bp(noise(d), 1500, 5000) * np.exp(-t_(d) / .006)), at + .06, .03)
    if ty == 'marker':   # three short strokes on the whiteboard
        for k in range(3): squeak(at + k * .28 + rng.uniform(0, .04), .16 + rng.uniform(0, .06), .018)
    if ty == 'circle':   # one long round stroke
        squeak(at - .35, .4, .022)
    if ty == 'clap':
        for k in range(3): d = .04; add(mix, norm(bp(noise(d), 600, 4000) * np.exp(-t_(d) / .01)), at + k * .2 + rng.uniform(0, .02), .045)
    if ty == 'hall':   # the room changes: a short low swell into the quiet hall
        d = .5; env = np.exp(-t_(d) / .18); add(mix, norm(lp(noise(d), 300) * env), at, .03)
    if ty == 'paper':   # the sheet turned over
        d = .25; add(mix, norm(bp(noise(d), 2500, 8000) * np.exp(-t_(d) / .08) * (1 + .6 * np.sin(2 * np.pi * 40 * t_(d)))), at - .05, .03)
    if ty == 'pen':   # the pen scratching, in bursts, until the answer is boxed
        k = at
        while k < DN - .4:
            d = .18 + rng.uniform(0, .2); add(mix, norm(bp(noise(d), 3000, 9000) * np.interp(t_(d), [0, .02, d - .02, d], [0, 1, 1, 0]) * (1 + .4 * np.sin(2 * np.pi * 31 * t_(d)))), k, .012)
            k += d + rng.uniform(.06, .2)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
finish(mix, HERE)
