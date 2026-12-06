"""video-77 mix ("Le dernier cours"): catalogue #3 "Nightcrawler (Instrumental)" from the top of the track, so its
first big hit (track 7.70 s) lands on noon, the end of the lesson, when the class stands and claps (film 7.70); the
quiet intro is lifted x1.8 under the lesson, the beats after the hit carry the handshake and the photo's flash
(14.53 = 7.70 + 14 beats at 123 BPM).
The classroom (a soft room tone), chalk on the board, a padlock click when the lower floor locks the phone, the chair
pushed back, steps on the wooden floor, the card's paper and the pen signing it; at noon a book closed and the class
clapping; the light switched off upstairs; the camera's shutter and flash for the class photo.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V, BELL = e('verdict'), e('book')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('aQkfOkFvx2U')
place(mix, mus, 7.70 - BELL, 0, DUR, .5, .05, 1.6)
mix *= np.interp(tt, [0, BELL - .3, BELL, DUR], [1.8, 1.8, 1.0, 1.0])[:, None]   # the quiet intro, lifted until the hit
room = lp(noise(DUR), 260)[:N]; add(mix, norm(room), 0, .007)   # the classroom
rng = np.random.default_rng(77)
def rustle(at, d, g, lo=1800, hi=7000):   # paper
    env = np.sin(np.pi * t_(d) / d) ** 2 * (.6 + .4 * np.abs(np.sin(2 * np.pi * 23 * t_(d))))
    add(mix, norm(bp(noise(d), lo, hi) * env), at, g)
def click(at, g, lo=1500, hi=6000, d=.035):
    add(mix, norm(bp(noise(d), lo, hi) * np.exp(-t_(d) / .006)), at, g)
def scratch(at, d, g, lo=2500, hi=8000):   # chalk or pen: short bursts
    k = 0.
    while k < d:
        b = rng.uniform(.08, .18); env = np.sin(np.pi * t_(b) / b) ** 2; add(mix, norm(bp(noise(b), lo, hi) * env), at + k, g); k += b + rng.uniform(.03, .1)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'chalk': scratch(at, 1.6, .012, 1800, 6000)
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'chair':   # the chair pushed back on the floor
        d = .25; add(mix, norm(bp(noise(d), 300, 1600) * np.sin(np.pi * t_(d) / d)), at, .03)
    if ty == 'steps':
        for k in range(4): d = .05; add(mix, norm(lp(noise(d), 900) * np.exp(-t_(d) / .012)), at + k * .25 + rng.uniform(0, .02), .025)
    if ty == 'paper': rustle(at, .35, .03)
    if ty == 'pen': scratch(at, 1.0, .02)
    if ty == 'book':   # the book closed on the desk
        d = .09; add(mix, norm(lp(noise(d), 1400) * np.exp(-t_(d) / .02)), at, .07)
    if ty == 'applause':   # a small class clapping
        for k in range(46):
            u = rng.uniform(0, 1); d = .04; add(mix, norm(bp(noise(d), 700, 5000) * np.exp(-t_(d) / .01)), at + u * 2.1, .022 * np.sin(np.pi * min(1, u * 1.15)) + .006)
    if ty == 'shake':   # two hands meeting, a warm low note
        d = .06; add(mix, norm(lp(noise(d), 1200) * np.exp(-t_(d) / .015)), at, .03); add(mix, tone(392, 1.2, .5) + tone(587, 1.2, .4) * .5, at + .05, .02)
    if ty == 'switch': click(at, .06, 1200, 5000); click(at + .05, .03, 800, 3000)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'flash':   # the camera: the shutter, then the flash's whine
        click(at, .07, 1000, 7000, .03); click(at + .06, .05, 1500, 8000, .025)
        d = .5; add(mix, np.sin(2 * np.pi * (3000 + 2500 * t_(d) / d) * t_(d)) * np.exp(-t_(d) / .15), at + .02, .006)
finish(mix, HERE)
