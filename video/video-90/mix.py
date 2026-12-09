"""video-90 mix ("Le meilleur ami de papi"): catalogue #2 "Can You Hear The Music" from track 11.3 s, so its first hit
(track 19.0 s) lands on the cut to one week later (film 7.70) and its rise (track 25.0 s) on the hug (film 13.70); the
quiet intro is lifted x2.4 until the hit, the bars after it x1.5.
Papi's living room in the evening (a low room tone, the wall clock ticking), a padlock click when the lower floor locks
the phone, the laptop opened, the sofa as Papi sits down, the keys typed, a soft ding for each lead and a brighter one
for the number; upstairs the photo put down on the coffee table, his steps, the armchair. One week later: the platform
(a brighter, open tone), the train coming in and braking, the doors, Michel's steps, the photo, both walking to each
other, the hug (a rise), a small bell on Papi's wink, the grandson clapping.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
CUT = e('hit')   # the cut to one week later (film 7.70)
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('4JZ-o3iAJv4')
place(mix, mus, 19.0 - CUT, 0, DUR, .6, .3, 1.6)
mix *= np.interp(tt, [0, CUT - .35, CUT, CUT + 2.5, DUR], [2.4, 2.4, 1.5, 1.5, 1.0])[:, None]
eve = lp(noise(DUR), 220)[:N] * np.interp(tt, [0, CUT - .05, CUT, DUR], [1, 1, 0, 0]); add(mix, norm(eve), 0, .007)        # the evening
sta = lp(noise(DUR), 700)[:N] * np.interp(tt, [0, CUT - .05, CUT, DUR], [0, 0, 1, 1]); add(mix, norm(sta), 0, .006)       # the platform
rng = np.random.default_rng(90)
for k in range(int(CUT / 1.0)):   # the wall clock, one tick a second, through the evening
    d = .02; add(mix, norm(bp(noise(d), 2500, 6000) * np.exp(-t_(d) / .004)), .5 + k * 1.0, .006)
def swish(at, g, d=.22, lo=300, hi=1600):
    add(mix, norm(bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d)), at, g)
def steps(at, n=3, g=.025, gap=.2):
    for k in range(n): d = .05; add(mix, norm(lp(noise(d), 900) * np.exp(-t_(d) / .012)), at + k * gap + rng.uniform(0, .02), g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'laptop':   # the lid lifted: a soft click, the start-up chime is left out
        d = .03; add(mix, norm(bp(noise(d), 1200, 5000) * np.exp(-t_(d) / .006)), at + .32, .03)
    if ty == 'sofa':   # someone sits down: a soft cushion thump
        d = .16; add(mix, norm(lp(noise(d), 260) * np.exp(-t_(d) / .04)), at + .35, .05)
    if ty == 'keys':   # typing: short clicks, irregular
        for k in range(9): d = .018; add(mix, norm(bp(noise(d), 2000, 7000) * np.exp(-t_(d) / .004)), at + k * .09 + rng.uniform(0, .03), .014)
    if ty == 'ding': add(mix, tone(1318, .5, .2) * .7 + tone(1976, .5, .15) * .3, at, .035)        # a lead
    if ty == 'found': add(mix, tone(1568, .7, .3) * .6 + tone(2349, .7, .22) * .4, at, .05)         # his number
    if ty == 'photo': swish(at + .15, .015, .14, 1800, 6000)                                          # the photo put down
    if ty == 'steps': steps(at, 3, .022, .2)
    if ty == 'train':   # the train coming in: a low rumble that grows then fades, the brakes
        d = 2.2; env = np.interp(t_(d), [0, .6, 1.4, 2.2], [0, 1, .7, 0]); add(mix, norm(lp(noise(d), 160) * env), at, .05)
        d = .9; env = np.interp(t_(d), [0, .2, .7, .9], [0, 1, .6, 0]); add(mix, norm(bp(noise(d), 2800, 4200) * env), at + 1.0, .012)
    if ty == 'doors':   # the doors: a pneumatic hiss, then the slide
        d = .45; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .15)), at, .03); swish(at + .1, .02, .3, 300, 1200)
    if ty == 'paper': swish(at, .018, .16, 1800, 7000)                                                 # Michel's photo out of his coat
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'hug': swish(at, .025, .35, 200, 900)                                                    # coats pressed together
    if ty == 'chime' and x.get('who') is None: add(mix, norm(tone(2093, .9, .25) * .6 + tone(3136, .9, .18) * .3), at, .05)   # his wink
    if ty == 'laugh':   # the grandson clapping
        for k in range(5): d = .035; add(mix, norm(bp(noise(d), 900, 6000) * np.exp(-t_(d) / .007)), at + k * .21 + rng.uniform(0, .02), .03)
finish(mix, HERE)
