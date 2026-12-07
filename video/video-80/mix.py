"""video-80 mix ("Le tutorat"): catalogue #2 "Can You Hear The Music" from track 11.3 s, so its first hit (track 19.0 s)
lands on the cut to "1 h après" (film 7.70) and its rise (track 25.0 s) on the results (film 13.70); the quiet intro is
lifted x2.4 until the hit, the bars after it x1.5.
The library (a low room tone), the coffee slid across the table, a padlock click when the lower floor locks the phone, a
chair, steps, the marker on the whiteboard for each stroke; upstairs her cup put down, the zip of her bag, her chair, her
steps away; an hour later her marker on the board, his tick and a small bell; results day: a rise, her steps, the
vibration of her message upstairs, the sheet, the cup put down in front of him.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
CUT, V = 7.7, e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('4JZ-o3iAJv4')
place(mix, mus, 19.0 - CUT, 0, DUR, .6, .3, 1.6)
mix *= np.interp(tt, [0, CUT - .1, CUT + .05, V - .6, V, DUR], [2.4, 2.4, 1.5, 1.5, 1.0, 1.0])[:, None]   # its first hit on the cut
room = lp(noise(DUR), 240)[:N]; add(mix, norm(room), 0, .007)
rng = np.random.default_rng(80)
def click(at, g, lo=1500, hi=6000, d=.035):
    add(mix, norm(bp(noise(d), lo, hi) * np.exp(-t_(d) / .006)), at, g)
def creak(at, g, d=.22, lo=300, hi=1600):
    add(mix, norm(bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d)), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'cupslide':   # the paper cup slid across the table
        d = .3; add(mix, norm(bp(noise(d), 600, 3000) * np.sin(np.pi * t_(d) / d) ** 2), at, .02)
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'chair': creak(at, .025, .18, 250, 1200)
    if ty == 'steps':
        for k in range(4): d = .05; add(mix, norm(lp(noise(d), 900) * np.exp(-t_(d) / .012)), at + k * .25 + rng.uniform(0, .02), .025)
    if ty == 'marker':   # a felt marker squeaking on the whiteboard: two short strokes
        for k in range(2): d = .12 + rng.uniform(0, .05); add(mix, norm(bp(noise(d), 2200, 5200) * (1 + .6 * np.sin(2 * np.pi * 38 * t_(d))) * np.sin(np.pi * t_(d) / d)), at + k * .18, .018)
    if ty == 'cup': click(at, .035, 300, 1800, .05)
    if ty == 'zip':
        d = .45; add(mix, norm(bp(noise(d), 2500, 7000) * (np.abs(np.sin(2 * np.pi * 45 * t_(d))) ** 4) * np.sin(np.pi * t_(d) / d)), at, .02)
    if ty == 'tick':
        d = .25; add(mix, norm(bp(noise(d), 2400, 5600) * np.sin(np.pi * t_(d) / d)), at, .02)
    if ty == 'ding':   # a small warm bell: she got it right
        add(mix, tone(1318.5, .9, .35), at + .1, .03); add(mix, tone(1975.5, .7, .3), at + .14, .016)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'buzz':   # her message arrives: the phone vibrates twice
        for k in range(2): d = .14; add(mix, norm(np.sin(2 * np.pi * 165 * t_(d)) * (np.abs(np.sin(2 * np.pi * 26 * t_(d))) > .3)) * np.sin(np.pi * t_(d) / d), at + k * .22, .03)
    if ty == 'paper':
        d = .18; add(mix, norm(bp(noise(d), 2500, 9000) * np.sin(np.pi * t_(d) / d) ** 2), at, .025)
finish(mix, HERE)
