"""video-79 mix ("Le don du sang"): catalogue #4 from track 19.05 s: its dense opening carries the hook, its quieter
bars (track 21.5-26.5 s) sit under his two answers, and its re-entry (track 26.75 s) lands on the cut to "15 min
après" (film 7.70), when the nurse calls the next donor; lifted x1.3 under the answers so it never drops out.
The hall (a low room tone), the flyer held out, a padlock click when the lower floor locks the phone, the bench, steps;
fifteen minutes later the vinyl of the donation chair, the stool, the nurse's glove, a soft double heartbeat when she
squeezes his hand; afterwards the phone's camera shutter, the vibration of her message, a biscuit.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
CUT = 7.7   # the jump to fifteen minutes later
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('Q_rAdk72b-k')
place(mix, mus, 26.75 - CUT, 0, DUR, .3, .05, 1.6)
mix *= np.interp(tt, [0, 2.3, 2.6, CUT - .25, CUT, DUR], [1.0, 1.0, 1.3, 1.3, 1.0, 1.0])[:, None]   # the quiet bars, lifted
room = lp(noise(DUR), 260)[:N]; add(mix, norm(room), 0, .008)
rng = np.random.default_rng(79)
def click(at, g, lo=1500, hi=6000, d=.035):
    add(mix, norm(bp(noise(d), lo, hi) * np.exp(-t_(d) / .006)), at, g)
def thud(at, g, f=1400, d=.09, tau=.02):
    add(mix, norm(lp(noise(d), f) * np.exp(-t_(d) / tau)), at, g)
def creak(at, g, d=.22, lo=300, hi=1600):
    add(mix, norm(bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d)), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'paper':   # the flyer, held out
        d = .18; add(mix, norm(bp(noise(d), 2500, 9000) * np.sin(np.pi * t_(d) / d) ** 2), at, .025)
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'bench': creak(at, .03)
    if ty == 'steps':
        for k in range(4): d = .05; add(mix, norm(lp(noise(d), 900) * np.exp(-t_(d) / .012)), at + k * .25 + rng.uniform(0, .02), .025)
    if ty == 'vinyl':   # sitting down in the donation chair
        creak(at, .03, .3, 200, 900); thud(at + .05, .03, 600, .12, .04)
    if ty == 'stool': creak(at, .02, .15, 500, 2200)
    if ty == 'glove':   # the nurse's latex glove
        click(at, .045, 1200, 5000, .04)
    if ty == 'beat':   # her heart, while she squeezes his hand
        for k in range(2):
            for j, g in ((0, .06), (.16, .04)): add(mix, norm(lp(noise(.12), 120) * np.exp(-t_(.12) / .03)), at + k * .75 + j, g)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'shutter': click(at, .07, 1000, 7000, .03); click(at + .07, .05, 1500, 8000, .025)
    if ty == 'buzz':   # her message arrives: the phone vibrates twice
        for k in range(2): d = .14; add(mix, norm(np.sin(2 * np.pi * 165 * t_(d)) * (np.abs(np.sin(2 * np.pi * 26 * t_(d))) > .3)) * np.sin(np.pi * t_(d) / d), at + k * .22, .03)
    if ty == 'crunch':   # a biscuit
        for k in range(3): d = .06; add(mix, norm(bp(noise(d), 1800, 7000) * np.exp(-t_(d) / .015)), at + k * .09 + rng.uniform(0, .02), .03)
finish(mix, HERE)
