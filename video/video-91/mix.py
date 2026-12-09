"""video-91 mix ("La cabane"): catalogue #3 "Nightcrawler (Instrumental)" from the top of the track, so its first big hit
(track 7.70 s) lands on the cut to 6 p.m. (film 7.70); the quiet intro is lifted x1.8 under the afternoon, the beats after
the hit carry the evening (the cut of video-81, which held).
The living room on a Wednesday afternoon (a low room tone), a padlock click when the lower floor locks the phone, the
phone slid into a pocket, their steps to the chairs, the blanket thrown over the chairs, the floorboards as they kneel,
the flashlight's click, her giggles (short bright bursts); upstairs the blanket slipping off and its soft flop on the
floor. At 6 p.m. the door and her mother's steps, a rise before the answer, Léa's steps as she runs to her mother, a
small bell on his wink, her claps.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
CUT = e('hit')   # the cut to 6 p.m. (film 7.70)
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('aQkfOkFvx2U')
place(mix, mus, 7.70 - CUT, 0, DUR, .5, .05, 1.6)
mix *= np.interp(tt, [0, CUT - .3, CUT, DUR], [1.8, 1.8, 1.0, 1.0])[:, None]   # the quiet intro, lifted until the hit
room = lp(noise(DUR), 240)[:N]; add(mix, norm(room), 0, .007)
rng = np.random.default_rng(91)
def swish(at, g, d=.22, lo=300, hi=1600):
    add(mix, norm(bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d)), at, g)
def steps(at, n=3, g=.022, gap=.18):
    for k in range(n): d = .045; add(mix, norm(lp(noise(d), 1000) * np.exp(-t_(d) / .011)), at + k * gap + rng.uniform(0, .02), g)
def giggle(at, g=.02):   # a child's giggle: three short rising bright bursts
    for k in range(3):
        d = .08; f0 = 900 + 120 * k + rng.uniform(-40, 40); s = np.sin(2 * np.pi * (f0 * t_(d) + 400 * t_(d) ** 2)) * np.sin(np.pi * t_(d) / d)
        add(mix, s * .6 + norm(bp(noise(d), 1500, 4000) * np.sin(np.pi * t_(d) / d)) * .2, at + k * .11, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'pocket': swish(at, .02, .25, 400, 2500)
    if ty == 'steps': steps(at)
    if ty == 'blanket': swish(at, .03, .45, 250, 1800)                       # the blanket thrown over the chairs
    if ty == 'kneel': d = .12; add(mix, norm(lp(noise(d), 300) * np.exp(-t_(d) / .03)), at + .2, .04)
    if ty == 'torch': d = .025; add(mix, norm(bp(noise(d), 2000, 7000) * np.exp(-t_(d) / .005)), at, .05)   # the flashlight's click
    if ty == 'giggle': giggle(at)
    if ty == 'flop': d = .25; add(mix, norm(lp(noise(d), 400) * np.exp(-t_(d) / .06)), at + .1, .04)      # upstairs the blanket falls
    if ty == 'door':
        d = .3; add(mix, norm(bp(noise(d), 200, 1200) * np.exp(-t_(d) / .08)), at, .03); d = .06; add(mix, norm(bp(noise(d), 1000, 4000) * np.exp(-t_(d) / .012)), at + .9, .03)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'chime' and x.get('who') is None: add(mix, norm(tone(2093, .9, .25) * .6 + tone(3136, .9, .18) * .3), at, .05)
    if ty == 'laugh':
        for k in range(5): d = .035; add(mix, norm(bp(noise(d), 900, 6000) * np.exp(-t_(d) / .007)), at + k * .21 + rng.uniform(0, .02), .03)
finish(mix, HERE)
