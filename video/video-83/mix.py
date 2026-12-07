"""video-83 mix ("Le premier Noël loin"): catalogue #6 "you lost - Scheming (Instrumental Slowed)", cut so its rise
(track 14.42 s) lands on the jump to Christmas Eve (film 7.70); the quiet, sad part of the track before it is lifted
x1.8 under the 23rd in the kitchen. The residence kitchen (a low room tone and the fridge hum, until the cut), a
padlock click when the lower floor locks the phone, the phone put face down on the table, Matteo's three happy claps;
at the cut a soft sleigh-bell shimmer; Matteo's phone picked up and the chat opening (a soft pop); the plate set down on
the table (a ceramic clink), the mother's steps to her chair; the photo: a rise, the camera's timer beeping twice, its
shutter.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
CUT, V = 7.7, e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('BYGz4ttihm8')
place(mix, mus, 14.42 - CUT, 0, DUR, .5, .05, 1.6)
mix *= np.interp(tt, [0, CUT - .3, CUT, DUR], [1.8, 1.8, 1.0, 1.0])[:, None]   # the quiet part, lifted until the rise
room = lp(noise(DUR), 240)[:N]; add(mix, norm(room), 0, .007)   # the room
hum = (np.sin(2 * np.pi * 100 * tt) + .4 * np.sin(2 * np.pi * 200 * tt)) * np.interp(tt, [0, CUT - .4, CUT, DUR], [1, 1, 0, 0])
add(mix, norm(hum), 0, .004)   # the fridge in the kitchen, until the cut
rng = np.random.default_rng(83)
def click(at, g, lo=1500, hi=6000, d=.035):
    add(mix, norm(bp(noise(d), lo, hi) * np.exp(-t_(d) / .006)), at, g)
def creak(at, g, d=.22, lo=300, hi=1600):
    add(mix, norm(bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d)), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'tap':   # a phone put down on the formica / picked up: a soft knock
        d = .06; add(mix, norm(bp(noise(d), 300, 2500) * np.exp(-t_(d) / .01)), at, .04)
    if ty == 'clap':   # Matteo's three happy claps (hands meet at +0, +0.4, +0.8)
        for k in range(3): d = .05; add(mix, norm(bp(noise(d), 800, 5000) * np.exp(-t_(d) / .009)), at + k * .4 + rng.uniform(0, .01), .045)
    if ty == 'bells':   # Christmas Eve: a soft sleigh-bell shimmer
        for k in range(7):
            d = .25; s = bp(noise(d), 5000, 11000) * np.exp(-t_(d) / .05) + .5 * tone(2637 + 220 * (k % 3), d, .06)[:len(t_(d))]
            add(mix, norm(s), at + k * .11 + rng.uniform(0, .02), .018 * (1 - k / 9))
    if ty == 'pop':   # the chat opening on his phone
        add(mix, tone(1320, .12, .03), at, .025); click(at, .02, 2000, 6000, .02)
    if ty == 'plate':   # the plate set down on the table: a ceramic clink once it lands
        add(mix, tone(2350, .35, .05), at + .25, .03); add(mix, tone(3520, .25, .03), at + .253, .015); click(at + .25, .04, 1500, 7000, .02)
    if ty == 'steps':
        for k in range(4): d = .05; add(mix, norm(lp(noise(d), 900) * np.exp(-t_(d) / .012)), at + k * .24 + rng.uniform(0, .02), .025)
    if ty == 'chair': creak(at, .025, .18, 250, 1200)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'beep': add(mix, tone(2093, .12, .05), at, .035)   # the camera's self-timer
    if ty == 'shutter':
        click(at, .07, 2000, 8000, .03); click(at + .06, .05, 1500, 6000, .03); add(mix, tone(3136, .2, .04), at + .01, .02)
finish(mix, HERE)
