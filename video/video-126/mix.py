"""video-126 mix (« The end of scrolling »): python mix.py
The voice (Kokoro am_michael, voice/*.wav) at the times prep.py set; under it « Acid Rain (Slowed) » (lucii., library
track 7), cut inside the track so its drop (73 s) lands on « This can actually be the end of scrolling »; the music
ducks under the voice, opens up after the drop and fades out under the end card. On the events: a soft swipe on each
swipe, the padlock click, the tap on the locked screen, the end chime.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py"""
import os, sys, json; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
import soundfile as sf
D = json.load(open(os.path.join(HERE, 'data.json'))); DUR, EV = D['dur'], D['ev']
e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]
vo = np.zeros(N); speak = np.zeros(N)
for x in EV:
    if x['type'] != 'vo': continue
    w, sr = sf.read(os.path.join(HERE, 'voice', x['id'] + '.wav')); w = w if w.ndim == 1 else w.mean(1)
    w = np.interp(np.arange(int(len(w) * SR / sr)) / SR, np.arange(len(w)) / sr, w)
    s = int(x['t'] * SR); n = min(len(w), N - s); vo[s:s + n] += w[:n]; speak[s:s + n] = 1
vo = compress(vo / (np.abs(vo).max() + 1e-9), thr=.35, ratio=3.0); vo = vo / (np.abs(vo).max() + 1e-9)
duck = np.convolve(speak, np.ones(int(.25 * SR)) / int(.25 * SR), 'same')
DROP, CARD = e('drop'), e('card'); OFF = 73.0 - DROP
mus = track('A9hzqHsocEA'); m = np.zeros((N, 2)); place(m, mus, OFF, 0, DUR, 1.0, 1.2, 2.0)
rv = np.sqrt(np.mean(vo[speak > 0] ** 2)); rm = np.sqrt(np.mean(m[:int(CARD * SR)] ** 2)) + 1e-9
lvl = np.interp(tt, [0, DROP - .3, DROP + .4, CARD, CARD + 1.5, DUR], [-13, -13, -9, -9, -7, -40])   # dB under the voice
gm = 10 ** (lvl / 20) * rv / rm * (1 - .35 * duck)
mix += m * gm[:, None]
add(mix, vo, 0, 1.0)
for x in EV:
    ty, at = x['type'], x['t']
    if ty in ('swipe', 'back'):
        d = .32; sw = bp(noise(d), 900, 5000) * np.sin(np.pi * np.clip(t_(d) / d, 0, 1)) ** 2; add(mix, norm(sw), at - .05, .05)
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at + .05, .07); add(mix, tone(1760, .25, .06), at + .11, .04)
    if ty == 'tap':
        d = .06; add(mix, norm(bp(noise(d), 300, 2500) * np.exp(-t_(d) / .012)), at, .06); add(mix, tone(220, .18, .05), at + .02, .05)
    if ty == 'end': add(mix, norm(tone(2093, .9, .25) * .6 + tone(3136, .9, .18) * .3), at, .035)
finish(mix, HERE, 'mix.wav')
