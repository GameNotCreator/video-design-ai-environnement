"""video-123 mix (« One more scroll »): python mix.py
Library track #6 (« you lost - Scheming », slowed, 86 BPM) from its start: it comes in with the first ping (2.0) and drops on
the second high (14.4). As the world goes gray then dark, the track is muffled (low-passed) more and more; it opens again
when the phone locks (34.14, on a low hit of the track). Foley from the picture: the four pings, a shimmer on each high
(weaker each time), the fall, the phone landing, the padlock click, the end chime.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys, json; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
DUR, EV = events(HERE)
E = {x['type']: x['t'] for x in EV}; LOCK, CARD = E['lock'], E['card']
N = int(DUR * SR); mix = np.zeros((N, 2))
mus = track('BYGz4ttihm8')[:N + SR]
dry = np.zeros((N, 2)); place(dry, mus, 0, 0, CARD + 2.2, .5, .05, 1.6)
wet = np.stack([lp(lp(dry[:, c], 650), 650) for c in range(2)], 1)
tt = np.arange(N) / SR
def ramp(a, b): return np.clip((tt - a) / (b - a), 0, 1)
m = .25 * ramp(17.5, 19.6) + .65 * ramp(23.4, 28.0); m = m * (1 - ramp(LOCK, LOCK + 1.4))   # muffled as the colour goes
gain = 1 - .25 * ramp(24.0, 28.0) * (1 - ramp(LOCK, LOCK + 1.0))
mix += (dry * (1 - m)[:, None] + wet * m[:, None]) * gain[:, None]
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'ping': add(mix, ping(), at, .16 if x['n'] < 4 else .2)
    if ty == 'high':   # a soft rising shimmer, weaker each time
        d = 1.2; f = np.linspace(500, 1500, int(d * SR)); ph = 2 * np.pi * np.cumsum(f) / SR
        s = (np.sin(ph) + .5 * np.sin(2 * ph)) * np.sin(np.pi * t_(d) / d) ** 2; add(mix, norm(s), at - .1, .05 * x['k'])
    if ty == 'thud': d = .4; add(mix, norm(lp(noise(d), 180) * np.exp(-t_(d) / .07) + .6 * np.sin(2 * np.pi * 55 * t_(d)) * np.exp(-t_(d) / .1)), at, .3)
    if ty == 'clack': d = .08; add(mix, norm(bp(noise(d), 1200, 5000) * np.exp(-t_(d) / .012)), at, .06)
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .07); add(mix, tone(1760, .25, .06), at + .06, .04)
    if ty == 'end': add(mix, norm(chime()), at, .035)
finish(mix, HERE, 'mix.wav')
