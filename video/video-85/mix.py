"""video-85 mix ("L'oral d'éloquence"): catalogue #7 "Acid Rain (Slowed)" from track 16.8 s, so its first big hit (track
24.5 s) lands on the cut to the final (film 7.70); its next hits, one bar apart (2.5 s), fall on her second state
(10.45), the verdict (12.95) and her pointing at him (15.45). The quiet intro is lifted x1.9 until the hit.
His room the night before (a low room tone), a padlock click when the lower floor locks the phone, the phone slid into a
pocket, her pages turning each time she starts again, her breath after "Respire ici.", her steps to the mirror; the
final: a bigger room, a thump on the microphone, the jury's pens, the verdict (a rise), the hall applauding, a chair
pushed back as he stands up.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
CUT = e('hit')   # the cut to the final (film 7.70)
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]; mus = track('A9hzqHsocEA')
place(mix, mus, 24.5 - CUT, 0, DUR, .55, .05, 1.6)
mix *= np.interp(tt, [0, CUT - .35, CUT, DUR], [1.9, 1.9, 1.0, 1.0])[:, None]   # its first big hit (track 24.5 s) on the cut
room = lp(noise(DUR), 240)[:N] * np.interp(tt, [0, CUT - .05, CUT, DUR], [1, 1, 0, 0]); add(mix, norm(room), 0, .007)   # his room
hall = lp(noise(DUR), 420)[:N] * np.interp(tt, [0, CUT - .05, CUT, DUR], [0, 0, 1, 1]); add(mix, norm(hall), 0, .006)   # the hall
rng = np.random.default_rng(85)
def click(at, g, lo=1500, hi=6000, d=.035):
    add(mix, norm(bp(noise(d), lo, hi) * np.exp(-t_(d) / .006)), at, g)
def swish(at, g, d=.22, lo=300, hi=1600):
    add(mix, norm(bp(noise(d), lo, hi) * np.sin(np.pi * t_(d) / d)), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .08); add(mix, tone(1760, .25, .06), at + .06, .05)
    if ty == 'pocket': swish(at, .02, .25, 400, 2500)   # the phone slid into a pocket
    if ty == 'pages':   # her notes: two sheets turned
        for k in range(2): swish(at + k * .16 + rng.uniform(0, .03), .018, .14, 2200, 7500)
    if ty == 'breath':   # a slow breath in after "Respire ici."
        d = .8; env = np.sin(np.pi * np.minimum(1, t_(d) / d)) ** 2; add(mix, norm(bp(noise(d), 400, 2200) * env), at, .012)
    if ty == 'steps':
        for k in range(3): d = .05; add(mix, norm(lp(noise(d), 900) * np.exp(-t_(d) / .012)), at + k * .2 + rng.uniform(0, .02), .025)
    if ty == 'mic':   # a soft thump on the microphone, through the hall speakers
        d = .14; add(mix, norm(lp(noise(d), 180) * np.exp(-t_(d) / .03)), at, .06); add(mix, tone(110, .2, .12), at, .01)
    if ty == 'pen':   # pens scratching on paper: short strokes
        for k in range(5): d = .08 + rng.uniform(0, .05); add(mix, norm(bp(noise(d), 3000, 8000) * np.sin(np.pi * t_(d) / d)), at + k * .17 + rng.uniform(0, .03), .01)
    if ty == 'verdict': d = .5; env = np.minimum(1, t_(d) / .45) ** 2; add(mix, norm(lp(noise(d), 1200) * env), at - .45, .04)
    if ty == 'applause':   # the hall clapping (the jury, the audience), 2.6 s, a natural swell and fade
        for p in range(7):
            k = at + rng.uniform(0, .18); rate = rng.uniform(.17, .25)
            while k < at + 2.6:
                d = .04; g = .02 * min(1, (k - at) / .35 + .3) * max(0, 1 - max(0, k - at - 1.8) / .8)
                add(mix, norm(bp(noise(d), 600 + 150 * p, 5000) * np.exp(-t_(d) / .008)), k, g); k += rate + rng.uniform(-.02, .02)
    if ty == 'chair': swish(at, .02, .18, 250, 1200)
finish(mix, HERE)
