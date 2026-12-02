"""video-69 mix ("La collecte"): catalogue #7 "Acid Rain (Slowed)" from track 59.82 s, so its late rise (track 73.82 s)
lands on the verdict (film 14.0); its quiet bars are lifted x2 until then. A padlock click when the lower floor locks
the phone, footsteps and the bedroom door, then the street in front of the supermarket (traffic hum, a till beeping
inside), cans and packets dropped into the boxes, the sliding doors, the bag of pasta handed over, a handshake, a run,
the camera shutter on the group photo, a short rise and a small cheer on the verdict, a chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V, ARR = e('verdict'), 3.0
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('A9hzqHsocEA')
place(mix, mus, 73.82 - V, 0, DUR, .5, .05, 1.6)
mix *= np.interp(tt, [0, V - .6, V, DUR], [2.0, 2.0, 1.0, 1.0])[:, None]
room = bp(noise(DUR), 150, 900)[:N] * np.interp(tt, [0, ARR, ARR + .01, DUR], [1, 1, 0, 0]); add(mix, norm(room), 0, .010)   # the bedroom
street = lp(noise(DUR), 500)[:N] * (1 + .3 * np.sin(2 * np.pi * .13 * tt)) * np.interp(tt, [0, ARR, ARR + .3, 16.9, 17.2, DUR], [0, 0, 1, 1, 0, 0])
add(mix, norm(street), 0, .016)   # traffic hum in front of the shop
for at in [4.1, 9.7, 12.9]:   # a till beeping inside the shop
    for k in range(2): add(mix, tone(1850, .07, .01), at + k * .16, .012)
rng = np.random.default_rng(69)
step = lambda at, g: add(mix, norm(lp(noise(.06), 900) * np.exp(-t_(.06) / .015)), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'steps':
        for k in range(4): step(at - .75 + k * .22 + rng.uniform(0, .03), .03)
    if ty == 'door':
        d = .25; add(mix, norm(bp(noise(d), 200, 1200) * np.exp(-t_(d) / .07)), at, .05)
    if ty == 'drop':   # a can or a packet landing in a cardboard box
        d = .12; add(mix, norm(lp(noise(d), 700) * np.exp(-t_(d) / .03)), at, .06); add(mix, tone(520 + rng.uniform(-60, 60), .08, .02), at, .02)
    if ty == 'slide':   # the automatic doors
        d = .6; s = bp(noise(d), 300, 2500) * np.sin(np.pi * np.clip(t_(d) / d, 0, 1)); add(mix, norm(s), at, .025)
    if ty == 'bag':
        d = .18; add(mix, norm(bp(noise(d), 2500, 9000) * np.exp(-t_(d) / .05)), at, .03)
    if ty == 'shake':
        d = .06; add(mix, norm(bp(noise(d), 500, 2500) * np.exp(-t_(d) / .015)), at, .04)
    if ty == 'run':
        for k in range(5): step(at - .7 + k * .14 + rng.uniform(0, .02), .035)
    if ty == 'flash':
        for k, g in [(0, .07), (.07, .05)]:
            d = .03; add(mix, norm(bp(noise(d), 2000, 9000) * np.exp(-t_(d) / .006)), at - .04 + k, g)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'cheer':   # three short claps
        for k in range(3): d = .04; add(mix, norm(bp(noise(d), 900, 5000) * np.exp(-t_(d) / .01)), at + k * .21, .05)
    if ty == 'chime': add(mix, chime(), at, .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), at, .06)
finish(mix, HERE)
