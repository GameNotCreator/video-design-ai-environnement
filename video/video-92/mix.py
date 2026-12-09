"""video-92 mix ("La dernière soirée"): catalogue #4 (Q_rAdk72b-k) cut as in video-79, its hit (track 26.75 s) on the
cut to 6 a.m. (film 7.70), the quiet bars before it lifted; the evening in the flat: a low room tone, the padlock click,
the phone into a pocket, steps to the table, the chairs, the cards shuffled and dealt (three games), their laughter;
upstairs Nico's chair and the solitaire laid card by card. At 6 a.m. the suitcase wheels, the door, a rise before the
answer, a small bell on his wink, Nico's claps.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
CUT = e('hit')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('Q_rAdk72b-k')
place(mix, mus, 26.75 - CUT, 0, DUR, .3, .2, 1.6)
mix *= np.interp(tt, [0, 2.3, 2.6, CUT - .25, CUT, DUR], [1.0, 1.0, 1.3, 1.3, 1.0, 1.0])[:, None]   # the quiet bars, lifted
room = lp(noise(DUR), 240)[:N]; add(mix, norm(room), 0, .007)
rng = np.random.default_rng(92)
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
    if ty == 'chair': d = .14; add(mix, norm(bp(noise(d), 150, 900) * np.exp(-t_(d) / .04)), at, .03)
    if ty == 'deal':   # the shuffle (a riffle), then the cards dealt
        swish(at - .25, .018, .22, 2000, 7000)
        for k in range(6): tap(at + .05 + k * .07, .018)
    if ty == 'solo':
        for k in range(5): tap(at + k * .25, .014)
    if ty == 'laugh2':
        for k in range(4): d = .07; f0 = 300 + 40 * k; s = np.sin(2 * np.pi * f0 * t_(d)) * np.sin(np.pi * t_(d) / d); add(mix, s * .5 + norm(bp(noise(d), 800, 3000) * np.sin(np.pi * t_(d) / d)) * .2, at + k * .13, .014)
    if ty == 'wheels': d = .9; add(mix, norm(bp(noise(d), 80, 500) * (.6 + .4 * np.sin(2 * np.pi * 9 * t_(d)))), at, .02)
    if ty == 'door':
        d = .3; add(mix, norm(bp(noise(d), 200, 1200) * np.exp(-t_(d) / .08)), at, .03); d = .06; add(mix, norm(bp(noise(d), 1000, 4000) * np.exp(-t_(d) / .012)), at + 1.0, .03)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'chime' and x.get('who') is None: add(mix, norm(tone(2093, .9, .25) * .6 + tone(3136, .9, .18) * .3), at, .05)
    if ty == 'laugh':
        for k in range(5): d = .035; add(mix, norm(bp(noise(d), 900, 6000) * np.exp(-t_(d) / .007)), at + k * .21 + rng.uniform(0, .02), .03)
finish(mix, HERE)
