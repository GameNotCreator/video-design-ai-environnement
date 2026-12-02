"""video-70 mix ("Le pote du lycée"): catalogue #2 "Can You Hear The Music" from track 10.98 s, so its first hit (track
19.0 s) lands on the cut to the platform (film 8.0) and its rise (track 24.98 s) on the verdict (film 14.0); the quiet
intro is lifted x2.4 until the hit, the bars after it x1.5.
The phone buzzing with his friend's text, a padlock click when the lower floor locks the phone, footsteps and the bedroom
door, then the kebab shop (the bell over the door, the spit sizzling, a pat on the back, hands slapping the table when
they laugh), then the platform at night (a low hum, the two-note chime, the train braking in, the buzz of the late
reply, the hug, the doors hissing shut upstairs), a short rise on the verdict and the train pulling out upstairs.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
V, ARR, PLAT = e('verdict'), 3.0, e('train')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('4JZ-o3iAJv4')
place(mix, mus, 24.98 - V, 0, DUR, .6, .05, 1.6)
mix *= np.interp(tt, [0, PLAT - .1, PLAT + .05, V - .6, V, DUR], [2.4, 2.4, 1.5, 1.5, 1.0, 1.0])[:, None]   # its first hit (track 19.0 s) on the platform cut
room = bp(noise(DUR), 150, 900)[:N] * np.interp(tt, [0, ARR, ARR + .01, DUR], [1, 1, 0, 0]); add(mix, norm(room), 0, .010)   # the bedroom
siz = bp(noise(DUR), 2500, 8000)[:N] * (.6 + .4 * np.abs(np.sin(2 * np.pi * 3.1 * tt))) * np.interp(tt, [0, ARR, ARR + .2, PLAT - .2, PLAT, DUR], [0, 0, 1, 1, 0, 0])
add(mix, norm(siz), 0, .008)   # the spit sizzling
mur = lp(noise(DUR), 700)[:N] * np.interp(tt, [0, ARR, ARR + .2, PLAT - .2, PLAT, DUR], [0, 0, 1, 1, 0, 0]); add(mix, norm(mur), 0, .012)   # the shop
hum = lp(noise(DUR), 260)[:N] * (1 + .2 * np.sin(2 * np.pi * .09 * tt)) * np.interp(tt, [0, PLAT, PLAT + .3, 16.9, 17.2, DUR], [0, 0, 1, 1, 0, 0])
add(mix, norm(hum), 0, .018)   # the station at night
for k, f in enumerate([659, 523]): add(mix, tone(f, .5, .25), PLAT + .35 + k * .32, .03)   # the platform chime
rng = np.random.default_rng(70)
step = lambda at, g: add(mix, norm(lp(noise(.06), 900) * np.exp(-t_(.06) / .015)), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'buzz':   # the phone vibrating twice
        for k in range(2): d = .14; add(mix, norm(np.sin(2 * np.pi * 175 * t_(d)) * (1 + .5 * np.sign(np.sin(2 * np.pi * 30 * t_(d))))), at + k * .22, .05)
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'steps':
        for k in range(4): step(at - .75 + k * .22 + rng.uniform(0, .03), .03)
    if ty == 'door':
        d = .25; add(mix, norm(bp(noise(d), 200, 1200) * np.exp(-t_(d) / .07)), at, .05)
    if ty == 'bell':   # the little bell over the shop door
        for k, f in enumerate([2093, 2637]): add(mix, tone(f, .6, .2), at + k * .06, .03)
    if ty == 'greet':   # two pats on the back
        for k in range(2): d = .05; add(mix, norm(lp(noise(d), 1200) * np.exp(-t_(d) / .012)), at + .1 + k * .2, .05)
    if ty == 'laugh':   # hands slapping the table
        for k in range(2): d = .05; add(mix, norm(bp(noise(d), 300, 2500) * np.exp(-t_(d) / .014)), at + k * .17 + rng.uniform(0, .02), .045)
    if ty == 'train':   # braking in: a low rumble and a faint squeal
        d = 1.3; env = np.interp(t_(d), [0, .2, 1.0, d], [0, 1, .6, 0]); add(mix, norm(lp(noise(d), 220) * env), at, .03)
        add(mix, tone(2350, .6, .3) * np.interp(t_(.6), [0, .3, .6], [0, 1, 0]), at + .55, .006)
    if ty == 'doors':   # the doors hissing shut
        d = .5; add(mix, norm(bp(noise(d), 1800, 7000) * np.exp(-t_(d) / .15)), at, .03); d = .06; add(mix, norm(lp(noise(d), 500) * np.exp(-t_(d) / .02)), at + .45, .05)
    if ty == 'depart':   # the train pulling out
        d = 2.0; env = np.interp(t_(d), [0, .6, 1.4, d], [0, 1, .7, 0]); add(mix, norm(lp(noise(d), 260) * env), at, .03)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'chime': add(mix, chime(), at, .06)
    if ty == 'card': add(mix, tone(294, 2.2, .9), at, .06)
finish(mix, HERE)
