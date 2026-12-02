"""video-67 mix ("Le match du samedi"): catalogue #3 "Nightcrawler (Instrumental)" from track 32.25 s, so its drop
(track 45 s) lands on his goal (film 12.75). A padlock click when the lower floor locks the phone, the zip of the bag,
the ball on each pass (soft taps), the referee's whistle at 9:00, the strike, the net and a short cheer with claps on
the goal, a rise on the verdict, a chime on each line.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
G = e('goal')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('aQkfOkFvx2U')
place(mix, mus, 45.0 - G, 0, DUR, .45, .05, 1.6)
air = bp(noise(DUR), 150, 900)[:N]; add(mix, norm(air), 0, .012)   # open air, a light wind
rng = np.random.default_rng(67)
clap = lambda at, g: add(mix, norm(bp(noise(.04), 900, 5000) * np.exp(-t_(.04) / .007)), at, g)
thump = lambda at, g: (add(mix, norm(lp(noise(.08), 500) * np.exp(-t_(.08) / .02)), at, g), add(mix, tone(110, .12, .03), at, g * .6))
for at in [.5, 1.8, 3.1, 4.4, 5.7, 7.0, 8.3, 9.5, 11.6]: thump(at, .035)   # the passes (warm-up, then the match)
for x in EV:
    ty = x['type']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), x['t'], .08); add(mix, tone(1760, .25, .06), x['t'] + .06, .05)
    if ty == 'zip':
        d = .35; s = bp(noise(d), 2500, 7000) * (1 + .6 * np.sin(2 * np.pi * 38 * t_(d))) * np.minimum(1, t_(d) / .03) * np.exp(-t_(d) / .25); add(mix, norm(s), x['t'], .035)
    if ty == 'whistle':
        d = .55; tw = t_(d); s = np.sin(2 * np.pi * (2900 * tw + 30 * np.sin(2 * np.pi * 28 * tw))) * np.minimum(1, tw / .02) * np.minimum(1, (d - tw) / .05); add(mix, s, x['t'], .05)
    if ty == 'kick': thump(x['t'], .09)
    if ty == 'goal':
        d = .3; add(mix, norm(bp(noise(d), 300, 2500) * np.exp(-t_(d) / .08)), x['t'], .05)   # the net
        d = 1.4; s = bp(noise(d), 400, 2600) * (1 + .3 * np.sin(2 * np.pi * 6 * t_(d))) * np.minimum(1, t_(d) / .12) * np.exp(-t_(d) / .7); add(mix, norm(s), x['t'] + .05, .045)
        for k in range(16): clap(x['t'] + .3 + k * .11 + rng.uniform(0, .04), .028)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), x['t'] - .45, .04)
    if ty == 'chime': add(mix, chime(), x['t'], .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), x['t'], .06)
finish(mix, HERE)
