"""video-81 mix ("La raclette"): catalogue #3 "Nightcrawler (Instrumental)" from the top of the track, so its first big
hit (track 7.70 s) lands on the cut to 9 p.m. (film 7.70); the quiet intro is lifted x1.8 under Friday evening, the
beats after the hit carry the dinner, and the photo's beeps fall on the beat (13.55 = 7.70 + 12 beats at 123 BPM).
The flat (a low room tone), a padlock click when the lower floor locks the phone, the sofa, steps, the front door, the
wooden board put on the table, the chairs; at 9 p.m. the door again and the paper bag of cheese, the grill switched on
and its sizzle under the dinner, the lid of the pasta pot upstairs (a metal clank); the photo: a rise, the camera's
timer beeping twice, its shutter.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
CUT, V = 7.7, e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('aQkfOkFvx2U')
place(mix, mus, 7.70 - CUT, 0, DUR, .5, .05, 1.6)
mix *= np.interp(tt, [0, CUT - .3, CUT, DUR], [1.8, 1.8, 1.0, 1.0])[:, None]   # the quiet intro, lifted until the hit
room = lp(noise(DUR), 240)[:N]; add(mix, norm(room), 0, .007)   # the flat
rng = np.random.default_rng(81)
def click(at, g, lo=1500, hi=6000, d=.035):
    add(mix, norm(bp(noise(d), lo, hi) * np.exp(-t_(d) / .006)), at, g)
def creak(at, g, d=.22, lo=300, hi=1600):
    add(mix, norm(bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d)), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'sofa':   # getting up from the sofa: a soft cushion sigh
        d = .35; add(mix, norm(lp(noise(d), 700) * np.sin(np.pi * t_(d) / d) ** 2), at, .03)
    if ty == 'chair': creak(at, .025, .18, 250, 1200)
    if ty == 'steps':
        for k in range(4): d = .05; add(mix, norm(lp(noise(d), 900) * np.exp(-t_(d) / .012)), at + k * .25 + rng.uniform(0, .02), .025)
    if ty == 'door':   # the latch, then the door swinging
        click(at, .05, 800, 4000, .04); creak(at + .05, .02, .35, 200, 900)
    if ty == 'board':   # a wooden board put down on the cloth
        d = .08; add(mix, norm(bp(noise(d), 200, 1400) * np.exp(-t_(d) / .02)), at, .045)
    if ty == 'switch': click(at, .05, 1200, 5000, .03)
    if ty == 'sizzle':   # the raclette pans heating: a soft crackle under the dinner, until the photo
        d = V - at + 1.5; s = bp(noise(d), 3000, 9000) * (rng.random(len(t_(d))) > .985)
        env = np.minimum(1, t_(d) / .6) * np.minimum(1, (d - t_(d)) / .8); add(mix, norm(lp(s, 7000) + .25 * bp(noise(d), 2500, 8000)) * env, at, .012)
    if ty == 'lid':   # the lid of the pasta pot lifted: a metal clank
        add(mix, tone(1180, .5, .08), at, .03); add(mix, tone(1730, .4, .05), at + .004, .02); click(at, .04, 2000, 7000, .02)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'beep': add(mix, tone(2093, .12, .05), at, .035)   # the camera's self-timer
    if ty == 'shutter':
        click(at, .07, 2000, 8000, .03); click(at + .06, .05, 1500, 6000, .03); add(mix, tone(3136, .2, .04), at + .01, .02)
finish(mix, HERE)
