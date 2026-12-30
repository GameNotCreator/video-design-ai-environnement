"""video-196 mix. Everything here is made for this video: the score is written and synthesised below (pulse and triangle waves,
120 bpm, F G Em Am), the foley comes from tools/mixkit.py and core/audio/sfx.py, the voice is Kokoro (voice/).
No library track: this video sells something, so it carries no commercial music.
The score plays from 0, stops at the blueprint (14.5) and comes back on the word "sound" (17.5).
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py   (after events.mjs; writes out/mix.wav and bars.json)"""
import json, os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
import soundfile as sf
from scipy.signal import resample_poly
import sfx
DUR, EV = events(HERE); N = int(DUR * SR); BEAT = .5; rng = np.random.default_rng(196)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def pulse(m, d, duty=.5, cut=2600):
    t = t_(d); ph = (hz(m) * t) % 1; x = np.where(ph < duty, 1., -1.); return lp(x, cut) * np.minimum(1, t / .004) * np.minimum(1, np.maximum(0, d - t) / .03)
def tri(m, d): t = t_(d); return (2 * np.abs(2 * ((hz(m) * t) % 1) - 1) - 1) * np.minimum(1, t / .005) * np.minimum(1, np.maximum(0, d - t) / .04)
def kick(): t = t_(.26); return np.sin(2 * np.pi * (48 * t + 26 * (1 - np.exp(-t / .03)) * .11 * 10)) * np.exp(-t / .09)
def snare(): d = .16; return norm(bp(noise(d), 900, 6500) * np.exp(-t_(d) / .045)) + .4 * tone(190, d, .04)
def hat(): d = .05; return norm(hp(noise(d), 7000) * np.exp(-t_(d) / .012))

mus = np.zeros((N, 2))
CH = [(53, [65, 69, 72, 76]), (55, [67, 71, 74, 79]), (52, [64, 67, 71, 76]), (57, [69, 72, 76, 79])]      # Fmaj7 G Em Am
TUNE = {0: (81, 1.), 2: (79, .5), 3: (76, .5), 4: (77, 1.), 6: (76, .5), 7: (74, .5)}                     # eighth notes of a two-bar phrase
def bar(k): return CH[k % 4]
nb = int(DUR / (4 * BEAT)) + 1
for b in range(nb):
    t0 = b * 4 * BEAT; root, ch = bar(b)
    for q in range(4):                                                                                       # beats
        t = t0 + q * BEAT; full = t < 12.4 or t >= 17.5; big = t >= 18.5
        if t >= DUR - 1.2 or 14.45 <= t < 17.5: continue
        add(mus, tri(root - 12 if q in (0, 1, 3) else root, BEAT * .9), t, .30 if full else .18)
        if full and t >= 1.5: add(mus, kick(), t, .5 if big else .36) if q in (0, 2) else add(mus, snare(), t, .20 if big else .12)
        for s in range(4):                                                                                   # sixteenths: the arpeggio
            m = ch[[0, 2, 1, 3][s]] + (12 if big and s % 2 else 0); add(mus, pulse(m, BEAT / 4 * 1.5, .25) * np.exp(-t_(BEAT / 4 * 1.5) / .12), t + s * BEAT / 4, .085 if full else .05, (-.35, .35)[s % 2])
            if full and t >= 3.5: add(mus, hat(), t + s * BEAT / 4, .05 if s % 2 else .08, .2)
        for m in ch[:3]: add(mus, lp(pulse(m, BEAT * .98, .5), 900), t, .035 if full else .045)
    for e8 in range(8):                                                                                      # the tune: hook, sentences, then the wall
        t = t0 + e8 * BEAT / 2; k = e8 + 0
        if k in TUNE and (3.5 <= t < 12.4 and b % 2 == 0 or 17.5 <= t < DUR - 1.6):
            m, l = TUNE[k]; m += {0: 0, 1: 2, 2: -1, 3: 0}[b % 4]; add(mus, pulse(m, l * BEAT, .5, 3200) * np.exp(-t_(l * BEAT) / .35), t, .10 if t > 17 else .055, .05)
a = int(14.45 * SR); f = int(.06 * SR); mus[a - f:a] *= np.linspace(1, 0, f)[:, None]; mus[a:int(17.48 * SR)] = 0
for m in (53, 60, 65, 69, 72, 76, 81): add(mus, tri(m, 2.6) * np.exp(-t_(2.6) / .9), 24.0, .11)            # last chord
fo = int(.5 * SR); mus[-fo:] *= np.linspace(1, 0, fo)[:, None]

# the picture of the sound (17.5 to 19.0): level of the score in 24 bands, 30 times a second
edges = np.geomspace(70, 9000, 25); rows = []
for i in range(46):
    c = int((17.5 + i / 30) * SR); w = mus[c:c + 4096].mean(1) * np.hanning(4096); p = np.abs(np.fft.rfft(w)); fr = np.fft.rfftfreq(4096, 1 / SR)
    rows.append([float(p[(fr >= lo) & (fr < max(hi, lo + 13))].max()) for lo, hi in zip(edges, edges[1:])])
R = np.log10(np.array(rows) + 1e-3); R = (R - R.min(0)) / (np.ptp(R, axis=0) + .4); json.dump({'t0': 17.5, 'v': np.round(np.clip(R, 0, 1), 3).tolist()}, open(os.path.join(HERE, 'bars.json'), 'w'))

fx = np.zeros((N, 2)); tt = np.arange(N) / SR
fx += (norm(bp(noise(DUR)[:N], 100, 600)) * .012 * (tt < 14.5))[:, None]
steps = lambda t, g=.06: [add(fx, norm(lp(noise(.08), 700) * np.exp(-t_(.08) / .02)), t + k * .22, g, .4) for k in range(4)]
for x in EV:
    t, y = x['t'], x['type']
    if y == 'key': add(fx, norm(bp(noise(.03), 1800 + 900 * rng.random(), 6500) * np.exp(-t_(.03) / .005)), t, .028 + .012 * rng.random(), rng.uniform(-.15, .15))
    if y in ('step', 'back'): steps(t)
    if y == 'back': add(fx, norm(tone(2093, .8, .3) + tone(2637, .8, .25) * .6), t + .5 if t < 10 else t + .1, .06)
    if y == 'drop': add(fx, norm(bp(noise(.1), 800, 4000) * np.exp(-t_(.1) / .02)), t, .1)
    if y in ('panel', 'wall', 'end'): add(fx, norm(sfx.whoosh(.45)), t - .15, .16)
    if y == 'cut': add(fx, norm(sfx.click()), t, .10)
    if y == 'mark': add(fx, ping(), t, .09)
    if y == 'scan':                                                                                          # a pen drawing the plan
        d = .85; add(fx, norm(bp(noise(d), 2500, 7000)) * (.4 + .6 * np.abs(np.sin(2 * np.pi * 9 * t_(d)))) * np.sin(np.pi * t_(d) / d), t, .10)
        for q in range(6): add(fx, norm(tone(1318, .12, .03)), t + q * BEAT, .035)                           # the pulse kept while the score is silent
    if y == 'chars': [add(fx, norm(pulse(m, .09, .25)) * np.exp(-t_(.09) / .04), t + .05 * i, .07) for i, m in enumerate((72, 76, 79, 84, 88))]
    if y == 'light': add(fx, norm(sfx.clack()), t, .2); add(fx, lp(tone(110, 1.1, .5) + .5 * tone(220, 1.1, .4), 900), t + .02, .16)
    if y == 'sound': add(fx, norm(tone(2093, .9, .3) + tone(3136, .9, .25) * .6), t, .07)

vo = np.zeros(N); VO = json.load(open(os.path.join(HERE, 'out/vo.json')))
for k, t in VO.items():
    v, sr = sf.read(os.path.join(HERE, f'voice/{k}.wav')); v = resample_poly(v, SR // 8000, sr // 8000); v = compress(norm(hp(v, 80)), thr=.25, ratio=3); v = v / np.sqrt(np.mean(v[np.abs(v) > .02] ** 2)) * .16
    s = int(t * SR); vo[s:s + len(v)] += v[:N - s]
# the score steps back under the voice and stays back between its words (no pumping)
from scipy.ndimage import maximum_filter1d
e = lp(maximum_filter1d(np.sqrt(np.maximum(0, lp(vo ** 2, 20, 1))), int(.35 * SR)), 5, 1); duck = 1 - .68 * np.clip(e / .06, 0, 1); mus *= .6 * duck[:, None]
rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x[np.abs(x) > 1e-3] ** 2)) + 1e-9); on = np.abs(vo) > .02
print(f'voice {rms(vo[on]):.1f} dB, score under it {rms(mus.mean(1)[on & (np.abs(mus.mean(1)) > 1e-3)]):.1f} dB')
finish(mus + fx + vo[:, None], HERE)
