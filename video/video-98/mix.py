"""video-98 mix (« Qui frappe ? »), one per language (the voice-over times the film): python mix.py fr|en
The voice (Kokoro: ff_siwis / am_michael) over catalogue #2 (4JZ-o3iAJv4, Can You Hear The Music), its swell at track
25.0 s landing on « C'est ton rêve qui frappe » (event 'hit'), ducked under every line; the sea outside, three knocks
on wood (three times), the clock's flips, the alarm until he gets up, the phone, the door, the padlock click.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py fr"""
import os, sys, json; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
import soundfile as sf
L = sys.argv[1] if len(sys.argv) > 1 else 'fr'; SUF = '_en' if L == 'en' else ''
j = json.load(open(os.path.join(HERE, f'events{SUF}.json'))); DUR, EV = j['dur'], j['ev']
e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]
# the voice, and where it speaks (for the ducking)
vo = np.zeros(N); speak = np.zeros(N)
for x in EV:
    if x['type'] != 'vo': continue
    w, sr = sf.read(os.path.join(HERE, 'voice', x['id'] + '.wav'))
    w = np.interp(np.arange(int(len(w) * SR / sr)) / SR, np.arange(len(w)) / sr, w)
    s = int(x['t'] * SR); n = min(len(w), N - s); vo[s:s + n] += w[:n]; speak[s:s + n] = 1
vo = vo / (np.abs(vo).max() + 1e-9)
duck = np.convolve(speak, np.ones(int(.12 * SR)) / int(.12 * SR), 'same')
# the music: its swell on the line « your dream knocking », quiet under the voice, fuller after the last line
HIT, CARD = e('hit'), e('card'); mus = track('4JZ-o3iAJv4')
off = 25.0 - HIT   # the track starts before the film (or, in English, a little after its start)
place(mix, mus, max(off, 0), max(-off, 0), DUR - max(-off, 0), 1.0, .8, 1.4)
mix *= (np.interp(tt, [0, HIT - .4, HIT, CARD, DUR], [.32, .32, .5, .55, .6]) * (1 - .45 * duck))[:, None]
add(mix, vo, 0, .92)
# the sea outside, very low
sea = lp(noise(DUR), 400)[:N] * (.6 + .4 * np.sin(2 * np.pi * tt / 3.1)); add(mix, norm(sea), 0, .012)
rng = np.random.default_rng(98)
def knock(at, g=.11):   # knuckles on a wooden door
    d = .09; x = lp(noise(d), 900) * np.exp(-t_(d) / .012) + np.sin(2 * np.pi * 170 * t_(d)) * np.exp(-t_(d) / .025) * .8; add(mix, norm(x), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'knock':
        for k in range(3): knock(at + k * .2 + rng.uniform(0, .015))
    if ty == 'flip': d = .03; add(mix, norm(bp(noise(d), 2000, 6000) * np.exp(-t_(d) / .005)), at, .03)
    if ty == 'alarm':
        stop = e('rise') + .3; k = 0
        while at + k * .25 < stop:
            if k % 4 != 3: add(mix, tone(2350, .11, .2) * np.minimum(1, (0.11 - t_(.11)) / .01 + .01), at + k * .25, .035)
            k += 1
    if ty == 'phone': d = .02; add(mix, norm(bp(noise(d), 2500, 7000) * np.exp(-t_(d) / .004)), at, .02); add(mix, tone(1320, .12, .05), at + .1, .015)
    if ty == 'door':   # a slow creak, then the latch
        d = .7; f = 300 + 500 * t_(d) / d; cr = np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 + .5 * np.sign(np.sin(2 * np.pi * 23 * t_(d)))) * np.sin(np.pi * t_(d) / d)
        add(mix, bp(cr, 200, 2500) * .5, at, .02); d = .05; add(mix, norm(bp(noise(d), 1000, 4000) * np.exp(-t_(d) / .01)), at - .05, .03)
    if ty == 'rise': d = .45; add(mix, norm(bp(noise(d), 400, 2500) * np.sin(np.pi * t_(d) / d)), at, .02)
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .06); add(mix, tone(1760, .25, .06), at + .06, .04)
    if ty == 'end': add(mix, norm(tone(2093, .9, .25) * .6 + tone(3136, .9, .18) * .3), at, .04)
finish(mix, HERE, f'mix{SUF}.wav')
