"""video-73 mix ("La patinoire"): catalogue #1 "Stranger Things Main Theme" from track 42.0 s: its steady pulse under
the rink, the full pulse back on the verdict (track 56.0 s at film 14.0).
An open-air rink at dusk (a soft crowd murmur, the wind), a padlock click when the lower floor locks the phone,
footsteps to the ice, skate blades carving (scrapes), the fall on the ice upstairs, a short low swell an hour later,
claps, a rise on the verdict, a child's cheer.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('01qStKYB7ts')
place(mix, mus, 56.0 - V, 0, DUR, .55, .05, 1.6)
fade = np.interp(tt, [0, 16.9, 17.2, DUR], [1, 1, 0, 0])
crowd = bp(noise(DUR), 300, 1800)[:N] * (1 + .25 * np.sin(2 * np.pi * .13 * tt)) * fade; add(mix, norm(crowd), 0, .008)   # people around the rink
wind = lp(noise(DUR), 260)[:N] * (1 + .4 * np.sin(2 * np.pi * .07 * tt + 1)) * fade; add(mix, norm(wind), 0, .01)
rng = np.random.default_rng(73)
step = lambda at, g: add(mix, norm(lp(noise(.06), 900) * np.exp(-t_(.06) / .015)), at, g)
def scrape(at, d, g):   # a blade carving the ice: a bright hiss that swells and fades
    env = np.sin(np.pi * t_(d) / d) ** 1.5; add(mix, norm(bp(noise(d), 3500, 11000) * env * (1 + .3 * np.sin(2 * np.pi * 17 * t_(d)))), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'steps':
        for k in range(3): step(at + k * .2 + rng.uniform(0, .03), .03)
    if ty == 'skate':   # two strides
        for k in range(2): scrape(at + k * .45 + rng.uniform(0, .05), .35 + rng.uniform(0, .1), .016)
    if ty == 'fall':   # a slide and a thud on the ice
        scrape(at - .25, .25, .02); d = .12; add(mix, norm(lp(noise(d), 350) * np.exp(-t_(d) / .03)), at, .09)
    if ty == 'hour':
        d = .5; add(mix, norm(lp(noise(d), 300) * np.exp(-t_(d) / .18)), at, .03)
    if ty == 'clap':
        for k in range(4): d = .04; add(mix, norm(bp(noise(d), 600, 4000) * np.exp(-t_(d) / .01)), at + k * .2 + rng.uniform(0, .02), .045)
    if ty == 'cheer':   # quick claps from him on the verdict
        for k in range(5): d = .04; add(mix, norm(bp(noise(d), 600, 4000) * np.exp(-t_(d) / .01)), at + k * .22 + rng.uniform(0, .02), .04)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'rink':
        pass
finish(mix, HERE)
