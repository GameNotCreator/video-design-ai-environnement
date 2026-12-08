"""video-84 mix ("Le mémoire"): catalogue #2 "Can You Hear The Music" from track 11.3 s, so its first hit (track 19.0 s)
lands on the cut to June (film 7.70) and its rise (track 25.0 s) on the verdict (film 13.70); the quiet intro is lifted
x2.4 until the hit, the bars after it x1.5 (the same cut as video-80, which held).
His room at night (a low room tone), a padlock click when the lower floor locks the phone, the phone put face down, the
keyboard all spring (soft keys, in bursts), his mother's steps to the door and the door closing, the laptop going to
sleep upstairs (two soft falling notes); June: the defence room, the slide remote clicking, the jury's pens, the verdict
(a rise), the applause (the jury and his mother), a chair pushed back as she stands up.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
CUT, V = 7.7, e('verdict')
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('4JZ-o3iAJv4')
place(mix, mus, 19.0 - CUT, 0, DUR, .6, .3, 1.6)
mix *= np.interp(tt, [0, CUT - .1, CUT + .05, V - .6, V, DUR], [2.4, 2.4, 1.5, 1.5, 1.0, 1.0])[:, None]   # its first hit on the cut
room = lp(noise(DUR), 240)[:N]; add(mix, norm(room), 0, .007)
rng = np.random.default_rng(84)
def click(at, g, lo=1500, hi=6000, d=.035):
    add(mix, norm(bp(noise(d), lo, hi) * np.exp(-t_(d) / .006)), at, g)
def creak(at, g, d=.22, lo=300, hi=1600):
    add(mix, norm(bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d)), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'tap':   # the phone put face down on the desk: a soft knock
        d = .06; add(mix, norm(bp(noise(d), 300, 2500) * np.exp(-t_(d) / .01)), at, .04)
    if ty == 'keys':   # the keyboard, in bursts, until the cut (quieter under the dialogue)
        k = at
        while k < CUT - .3:
            burst = rng.uniform(.6, 1.4)
            while burst > 0 and k < CUT - .3:
                click(k, .012 * (.6 if 4.3 < k < 7.0 else 1.0), 1800, 6500, .02); step = rng.uniform(.07, .16); k += step; burst -= step
            k += rng.uniform(.25, .6)
    if ty == 'steps':
        for k in range(4): d = .05; add(mix, norm(lp(noise(d), 900) * np.exp(-t_(d) / .012)), at + k * .25 + rng.uniform(0, .02), .025)
    if ty == 'door':   # the door closing: a low thud, the latch
        d = .18; add(mix, norm(lp(noise(d), 300) * np.exp(-t_(d) / .03)), at + .2, .05); click(at + .22, .03, 1200, 4000, .03)
    if ty == 'sleep':   # the laptop goes to sleep: two soft falling notes
        add(mix, tone(880, .3, .12), at, .012); add(mix, tone(659.3, .4, .16), at + .14, .012)
    if ty == 'remote': click(at, .025, 2500, 7000, .02)   # the slide remote
    if ty == 'pen':   # pens scratching on paper: short strokes
        for k in range(5): d = .08 + rng.uniform(0, .05); add(mix, norm(bp(noise(d), 3000, 8000) * np.sin(np.pi * t_(d) / d)), at + k * .17 + rng.uniform(0, .03), .01)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'applause':   # three people clapping (the jury and his mother), 2.3 s, a natural swell and fade
        for p in range(3):
            k = at + rng.uniform(0, .12); rate = rng.uniform(.19, .24)
            while k < at + 2.3:
                d = .04; g = .03 * min(1, (k - at) / .3 + .3) * max(0, 1 - max(0, k - at - 1.6) / .7)
                add(mix, norm(bp(noise(d), 700 + 300 * p, 5000) * np.exp(-t_(d) / .008)), k, g); k += rate + rng.uniform(-.02, .02)
    if ty == 'chair': creak(at, .02, .18, 250, 1200)
finish(mix, HERE)
