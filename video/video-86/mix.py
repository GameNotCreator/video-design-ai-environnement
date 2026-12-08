"""video-86 mix ("Le chat de la coloc"): catalogue #5 "I'll Do It" from track 4.0 s, so its rise (track 17.0 s) lands on
the cut to her return (film 13.0); the quiet intro is lifted x1.6 until then.
The flat in the evening (a low room tone), a padlock click when the lower floor locks the phone, the phone set face down,
her steps to the door and the door shutting; each new day a soft chime; downstairs the feather swishing, the kibble
rattling into the bowl; upstairs a small meow (synthesised, two pitched glides); on day 3 a purr on his lap; her key and
the door opening, the door closing behind her, the cake box set down next to him.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
CUT = e('hit')   # her return (film 13.0)
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('kn5HyDC8q7c')
place(mix, mus, 17.0 - CUT, 0, DUR, .5, .05, 1.6)
mix *= np.interp(tt, [0, CUT - .3, CUT, DUR], [1.6, 1.6, 1.0, 1.0])[:, None]   # the build, lifted until the rise
room = lp(noise(DUR), 240)[:N]; add(mix, norm(room), 0, .006)   # the flat
rng = np.random.default_rng(86)
def swish(at, g, d=.22, lo=300, hi=1600):
    add(mix, norm(bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d)), at, g)
def door(at, g=.05):   # a door shutting: a low thump and the latch
    d = .18; add(mix, norm(lp(noise(d), 200) * np.exp(-t_(d) / .035)), at, g)
    d = .04; add(mix, norm(bp(noise(d), 1800, 6000) * np.exp(-t_(d) / .006)), at + .05, g * .5)
def glide(f0, f1, d):   # a pitched glide, for the meow
    tt_ = t_(d); f = f0 + (f1 - f0) * np.sin(np.pi * tt_ / d * .8) ; ph = 2 * np.pi * np.cumsum(f) / SR
    env = np.sin(np.pi * np.minimum(1, tt_ / d)) ** 1.5
    return (np.sin(ph) + .35 * np.sin(2 * ph) + .15 * np.sin(3 * ph)) * env
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'tap':   # the phone set face down on the side table
        d = .06; add(mix, norm(bp(noise(d), 800, 4000) * np.exp(-t_(d) / .01)), at, .04)
    if ty == 'steps':
        for k in range(4): d = .05; add(mix, norm(lp(noise(d), 900) * np.exp(-t_(d) / .012)), at + k * .2 + rng.uniform(0, .02), .025)
    if ty == 'door': door(at)
    if ty == 'day': add(mix, tone(1318.5, .6, .3), at, .02); add(mix, tone(1975.5, .5, .25), at + .08, .012)   # a soft chime
    if ty == 'feather':
        for k in range(4): swish(at + k * .38 + rng.uniform(0, .03), .014, .16, 1500, 5000)
    if ty == 'kibble':   # kibble rattling into the metal bowl
        for k in range(14): d = .025; add(mix, norm(bp(noise(d), 2500, 7000) * np.exp(-t_(d) / .004)), at + k * .03 + rng.uniform(0, .015), .02 * (1 - k / 20))
    if ty == 'meow':   # two small meows, the second lower
        add(mix, norm(glide(620, 820, .45)), at, .035); add(mix, norm(glide(560, 700, .5)), at + 1.1, .03)
    if ty == 'purr':   # a purr: low noise pulsed at ~25 Hz, swelling and fading over 1.2 s
        d = 1.2; tt_ = t_(d); env = np.sin(np.pi * tt_ / d) * (.6 + .4 * np.sin(2 * np.pi * 25 * tt_)); add(mix, norm(lp(noise(d), 300) * env), at, .03)
    if ty == 'open':   # her key in the lock, then the door opening
        for k in range(2): d = .03; add(mix, norm(bp(noise(d), 2500, 8000) * np.exp(-t_(d) / .005)), at - .25 + k * .09, .03)
        swish(at, .02, .35, 200, 900)
    if ty == 'box': d = .1; add(mix, norm(lp(noise(d), 500) * np.exp(-t_(d) / .02)), at + .45, .04)   # the cake box set down
finish(mix, HERE)
