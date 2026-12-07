"""video-78 mix ("La recette de maman"): catalogue #5 from track 9.30 s, so its drop (track 17.00 s) lands on the cut to
"a month later" (film 7.70), when the two floors split into the plain pasta and the gratin; the build before the drop
carries the kitchen, lifted x1.6.
The kitchen (a low room tone), the knife on the chopping board, a padlock click when the lower floor locks the phone, the
stool scraping, steps, the wooden spoon tapping the dish, the pen writing the recipe; a month later the oven door and
its hot breath, the flat's door, the dish set down on the table, a chair, cutlery on plates; her text: the phone's
camera shutter, then the vibration of her answer.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
CUT = e('oven')   # the jump to a month later (film 7.70)
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('kn5HyDC8q7c')
place(mix, mus, 17.00 - CUT, 0, DUR, .5, .05, 1.6)
mix *= np.interp(tt, [0, CUT - .3, CUT, DUR], [1.6, 1.6, 1.0, 1.0])[:, None]   # the build, lifted until the drop
room = lp(noise(DUR), 240)[:N]; add(mix, norm(room), 0, .007)
rng = np.random.default_rng(78)
def click(at, g, lo=1500, hi=6000, d=.035):
    add(mix, norm(bp(noise(d), lo, hi) * np.exp(-t_(d) / .006)), at, g)
def thud(at, g, f=1400, d=.09, tau=.02):
    add(mix, norm(lp(noise(d), f) * np.exp(-t_(d) / tau)), at, g)
def scratch(at, d, g, lo=2500, hi=8000):   # pen: short bursts
    k = 0.
    while k < d:
        b = rng.uniform(.08, .18); env = np.sin(np.pi * t_(b) / b) ** 2; add(mix, norm(bp(noise(b), lo, hi) * env), at + k, g); k += b + rng.uniform(.03, .1)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'knife':   # slicing potatoes on the board
        for k in range(6): thud(at + k * .19 + rng.uniform(0, .02), .03, 2600, .04, .008)
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'stool':
        d = .22; add(mix, norm(bp(noise(d), 300, 1600) * np.sin(np.pi * t_(d) / d)), at, .03)
    if ty == 'steps':
        for k in range(4): d = .05; add(mix, norm(lp(noise(d), 900) * np.exp(-t_(d) / .012)), at + k * .25 + rng.uniform(0, .02), .025)
    if ty == 'spoon':   # wood on ceramic, twice
        for k in range(2): add(mix, tone(880, .12, .02) * .6 + tone(1320, .12, .015) * .3, at + k * .16, .04); thud(at + k * .16, .02, 3000, .03, .006)
    if ty == 'pen': scratch(at, 1.0, .02)
    if ty == 'oven':   # the oven door, then the hot air
        thud(at, .06, 900, .14, .04); d = .9; add(mix, norm(bp(noise(d), 400, 2500) * np.exp(-t_(d) / .35)), at + .05, .025)
    if ty == 'door': click(at, .05, 800, 4000, .05); d = .4; add(mix, norm(bp(noise(d), 500, 1800) * np.sin(np.pi * t_(d) / d)), at + .05, .012)
    if ty == 'dish':   # the dish set down on the table
        thud(at, .08, 1200, .1, .025); add(mix, tone(660, .2, .04) * .5, at, .02)
    if ty == 'chair':
        d = .25; add(mix, norm(bp(noise(d), 300, 1600) * np.sin(np.pi * t_(d) / d)), at, .03)
    if ty == 'plates':   # forks on plates, a few clinks
        for k in range(7): add(mix, tone(rng.choice([2400, 2800, 3300]), .15, .03), at + k * .23 + rng.uniform(0, .05), .022)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'shutter': click(at, .07, 1000, 7000, .03); click(at + .07, .05, 1500, 8000, .025)
    if ty == 'buzz':   # her answer: the phone vibrates twice
        for k in range(2): d = .14; add(mix, norm(np.sin(2 * np.pi * 165 * t_(d)) * (np.abs(np.sin(2 * np.pi * 26 * t_(d))) > .3)) * np.sin(np.pi * t_(d) / d), at + k * .22, .03)
finish(mix, HERE)
