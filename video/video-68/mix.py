"""video-68 mix ("La sœur qui déménage"): catalogue #6 "Scheming (Instrumental Slowed)" from track 2.6 s, so its drop
(track 14.4 s) lands on the photo flash of the housewarming (film 11.8); the quiet intro is lifted ×1.4 until then.
The tape ripped across a box, a padlock click when the lower floor locks the phone, the card thump of each box picked
up, footsteps out of the door, a high five at 11:30, a cork and a soft party murmur a year later, a camera shutter on
the flash, a short rise on the verdict, the pillow landing, a chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
FL, PARTY = e('flash'), e('pop') - .3
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('BYGz4ttihm8')
place(mix, mus, 14.4 - FL, 0, DUR, .55, .05, 1.6)
mix *= np.interp(tt, [0, FL - .6, FL, DUR], [1.4, 1.4, 1.0, 1.0])[:, None]
air = bp(noise(DUR), 150, 900)[:N] * np.interp(tt, [0, PARTY, PARTY + .01, DUR], [1, 1, 0, 0]); add(mix, norm(air), 0, .012)   # the house, morning
rng = np.random.default_rng(68)
thump = lambda at, g: (add(mix, norm(lp(noise(.1), 420) * np.exp(-t_(.1) / .03)), at, g), add(mix, tone(90, .14, .04), at, g * .5))
step = lambda at, g: add(mix, norm(lp(noise(.06), 900) * np.exp(-t_(.06) / .015)), at, g)
for at in [4.55, 4.75, 6.25]: thump(at, .05)   # the other boxes picked up (downstairs, two per trip)
for x in EV:
    ty = x['type']
    if ty == 'tape':
        d = .55; tw = t_(d); s = bp(noise(d), 1800, 7000) * (1 + .8 * np.sin(2 * np.pi * 55 * tw)) * np.minimum(1, tw / .02) * np.exp(-tw / .4); add(mix, norm(s), x['t'], .04)
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'lift': thump(x['t'] + .1, .07)
    if ty == 'steps':
        for k in range(4): step(x['t'] - .75 + k * .22 + rng.uniform(0, .03), .03)
    if ty == 'slap':
        d = .05; add(mix, norm(bp(noise(d), 800, 5000) * np.exp(-t_(d) / .01)), x['t'], .07)
    if ty == 'pop':
        d = .06; add(mix, norm(bp(noise(d), 400, 3000) * np.exp(-t_(d) / .012)), x['t'], .08)
        d = DUR - x['t']; s = bp(noise(d), 300, 1400) * (1 + .25 * np.sin(2 * np.pi * 3.1 * t_(d))) * np.minimum(1, t_(d) / .6); add(mix, norm(s), x['t'], .01)   # the party murmur
    if ty == 'flash':
        for k, g in [(0, .07), (.07, .05)]:
            d = .03; add(mix, norm(bp(noise(d), 2000, 9000) * np.exp(-t_(d) / .006)), x['t'] - .04 + k, g)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'pillow': d = .12; add(mix, norm(lp(noise(d), 600) * np.exp(-t_(d) / .04)), x['t'] + .15, .05)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
