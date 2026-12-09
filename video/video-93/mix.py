"""video-93 mix ("La maison de famille"): catalogue #1 (01qStKYB7ts) cut as in video-82, its drop (track 56.0 s) on the
verdict; the attic: a low room tone, the padlock click, the phone into a pocket, steps to the box, the kneel on the
boards, the cardboard flaps, the papers pulled out (three drawings), their laughter; upstairs she tapes the boxes alone.
Sunday night: a box creaks when she sits, a rise before the answer, a small bell on his wink, her claps.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
CUT = e('hit')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('01qStKYB7ts')
V = e('verdict'); place(mix, mus, 56.0 - V, 0, DUR, .55, .05, 1.6)
room = lp(noise(DUR), 240)[:N]; add(mix, norm(room), 0, .007)
rng = np.random.default_rng(93)
def swish(at, g, d=.22, lo=300, hi=1600): add(mix, norm(bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d)), at, g)
def steps(at, n=3, g=.022, gap=.18):
    for k in range(n): d = .045; add(mix, norm(lp(noise(d), 1000) * np.exp(-t_(d) / .011)), at + k * gap + rng.uniform(0, .02), g)
def tap(at, g=.02): d = .02; add(mix, norm(bp(noise(d), 2500, 7000) * np.exp(-t_(d) / .004)), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'pocket': swish(at, .02, .25, 400, 2500)
    if ty == 'steps': steps(at)
    if ty == 'kneel': d = .12; add(mix, norm(bp(noise(d), 120, 700) * np.exp(-t_(d) / .035)), at, .03)
    if ty == 'box':   # cardboard: a dull thump, the flaps
        d = .16; add(mix, norm(bp(noise(d), 90, 500) * np.exp(-t_(d) / .05)), at, .03); swish(at + .08, .012, .18, 600, 2400)
    if ty == 'paper': swish(at, .02, .3, 2500, 8000)
    if ty == 'tape':   # the tape pulled off its roll
        d = .55; add(mix, norm(bp(noise(d), 1500, 6000) * (.6 + .4 * np.sin(2 * np.pi * 31 * t_(d))) * np.sin(np.pi * t_(d) / d)), at, .018)
    if ty == 'laugh2':
        for k in range(4): d = .07; f0 = 300 + 40 * k; s = np.sin(2 * np.pi * f0 * t_(d)) * np.sin(np.pi * t_(d) / d); add(mix, s * .5 + norm(bp(noise(d), 800, 3000) * np.sin(np.pi * t_(d) / d)) * .2, at + k * .13, .014)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'chime' and x.get('who') is None: add(mix, norm(tone(2093, .9, .25) * .6 + tone(3136, .9, .18) * .3), at, .05)
    if ty == 'laugh':
        for k in range(5): d = .035; add(mix, norm(bp(noise(d), 900, 6000) * np.exp(-t_(d) / .007)), at + k * .21 + rng.uniform(0, .02), .03)
finish(mix, HERE)
