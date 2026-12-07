"""video-82 mix ("Tous les écrans"): catalogue #1 "Stranger Things Main Theme" from track 42.45 s: its steady pulse
under the evening, the full pulse back on the verdict (track 56.0 s at film 13.55, the exam).
His room at night (a low room tone), the phone thrown onto the bed (a whoosh, a soft thud on the duvet), a padlock click
when the lower floor starts the session, Yanis's steps and the door; the mouse clicks; downstairs a soft low "denied"
tone when the site shows "Verrouillé"; upstairs the video's muffled sound until the exam; his pen on paper; the tick; the
chair, the lamp switch, steps, the bed; a rise on the verdict, the exam papers.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V = e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('01qStKYB7ts')
place(mix, mus, 56.0 - V, 0, DUR, .55, .05, 1.6)
fade = np.interp(tt, [0, 16.9, 17.2, DUR], [1, 1, 0, 0])
room = lp(noise(DUR), 240)[:N] * fade; add(mix, norm(room), 0, .007)   # the room at night
rng = np.random.default_rng(82)
def click(at, g, lo=1500, hi=6000, d=.035):
    add(mix, norm(bp(noise(d), lo, hi) * np.exp(-t_(d) / .006)), at, g)
def creak(at, g, d=.22, lo=300, hi=1600):
    add(mix, norm(bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d)), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'toss':   # the phone through the air: a short airy whoosh
        d = .38; env = np.sin(np.pi * t_(d) / d) ** 2; add(mix, norm(bp(noise(d), 600, 3000) * env), at, .02)
    if ty == 'thud':   # onto the duvet: soft and low
        d = .12; add(mix, norm(lp(noise(d), 300) * np.exp(-t_(d) / .03)), at, .06)
    if ty == 'steps':
        for k in range(4): d = .05; add(mix, norm(lp(noise(d), 900) * np.exp(-t_(d) / .012)), at + k * .23 + rng.uniform(0, .02), .025)
    if ty == 'door':   # the latch, then the door swinging
        click(at, .05, 800, 4000, .04); creak(at + .05, .02, .35, 200, 900)
    if ty == 'doorclose':
        d = .09; add(mix, norm(lp(noise(d), 500) * np.exp(-t_(d) / .025)), at, .05); click(at + .01, .03, 900, 4000, .03)
    if ty == 'click': click(at, .045, 2500, 8000, .02)   # the mouse
    if ty == 'deny':   # the site is locked: two soft low notes, down
        add(mix, tone(392, .25, .08), at + .05, .028); add(mix, tone(330, .35, .1), at + .2, .028)
    if ty == 'video':   # the video upstairs, heard through his earbuds and the room: a muffled, moving bed until the exam
        d = V - at; s = lp(bp(noise(d), 200, 2400) * (1 + .5 * np.sin(2 * np.pi * 3.1 * t_(d)) * np.sin(2 * np.pi * .4 * t_(d))), 1600)
        env = np.minimum(1, t_(d) / .3) * np.minimum(1, (d - t_(d)) / .5); add(mix, norm(s) * env, at, .006)
    if ty == 'write':   # his pen on paper: short scratches
        n = 9 if at < 7 else 6
        for k in range(n): d = .07 + rng.uniform(0, .05); add(mix, norm(bp(noise(d), 2500, 7000) * np.sin(np.pi * t_(d) / d)), at + k * .21 + rng.uniform(0, .04), .008)
    if ty == 'tick':   # the tick in the notebook: a quick firm stroke, then a soft chime
        d = .12; add(mix, norm(bp(noise(d), 2000, 6000) * np.sin(np.pi * t_(d) / d)), at, .016); add(mix, tone(1568, .5, .15), at + .1, .02)
    if ty == 'chair': creak(at, .025, .18, 250, 1200)
    if ty == 'switch': click(at, .05, 1200, 5000, .03)
    if ty == 'bed':   # lying down: the mattress, a soft creak
        d = .3; add(mix, norm(lp(noise(d), 600) * np.sin(np.pi * t_(d) / d) ** 2), at, .03); creak(at + .05, .008, .3, 200, 800)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'paper':   # the exam papers laid down
        d = .18; add(mix, norm(bp(noise(d), 1200, 7000) * np.exp(-t_(d) / .05)), at, .03)
finish(mix, HERE)
