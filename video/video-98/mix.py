"""video-98 mix (« Qui frappe ? »), one per language (the voice-over times the film): python mix.py fr|en
v2: the voice (Kokoro: ff_siwis / af_heart) over the reference reel's own music (« meaningful love (instrumental) »,
Silo & Steven Cranberry), lifted out of the reel with its voice removed; the film's lines start where the reel's do, so
the music is laid 1:1 and stops on the door, rings its alarm on « alarm » and comes back after « Open the door » as in
the reel. The sea outside, three knocks on wood (three times), the clock's flips, the phone, the door, the padlock click.
Run: . tools/env.sh && "$LIB/.venv/bin/python" mix.py fr"""
import os, sys, json, glob; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../tools'))
from mixkit import *
import soundfile as sf
L = sys.argv[1] if len(sys.argv) > 1 else 'fr'; SUF = '_en' if L == 'en' else ''
j = json.load(open(os.path.join(HERE, f'events{SUF}.json'))); DUR, EV = j['dur'], j['ev']
e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
N = int(DUR * SR); mix = np.zeros((N, 2)); tt = t_(DUR)[:N]
# the voice, and where it speaks (for the ducking)
vo = np.zeros(N); speak = np.zeros(N)
for x in EV:
    if x['type'] != 'vo' or L == 'en': continue   # v3: the English film speaks with the reel's own voice (below)
    w, sr = sf.read(os.path.join(HERE, 'voice', x['id'] + '.wav'))
    w = np.interp(np.arange(int(len(w) * SR / sr)) / SR, np.arange(len(w)) / sr, w)
    s = int(x['t'] * SR); n = min(len(w), N - s); vo[s:s + n] += w[:n]; speak[s:s + n] = 1
vo = vo / (np.abs(vo).max() + 1e-9) if L != 'en' else vo
duck = np.convolve(speak, np.ones(int(.12 * SR)) / int(.12 * SR), 'same')
# the music, 1:1 with the reel; past 27.3 s it carries on from the bar that matches (reel 26.45 s = 5.37 s, measured),
# then fades out under the end card. Level as in the reel: about 4 dB under the voice, barely ducked.
CARD = e('card'); CUT = 27.3
def dec(f):   # decode without normalising, so the reel's mix and its music stem keep the same scale
    import subprocess
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).astype(np.float64)
mus = dec(glob.glob(os.path.join(HERE, '../../assets/music/reel-Dg04QQFOpy9__*.mp3'))[0])
if L == 'en':   # v3: the reel's whole soundtrack (its voice, music and alarm) as it is, then its music under the end card
    place(mix, dec(os.path.join(HERE, 'assets', 'reel-audio.m4a')), 0, 0, min(CUT, DUR), 1.0, 0, .08)
    if DUR > CUT - .08: place(mix, mus, CUT - 21.08 - .08, CUT - .08, DUR - CUT + .08, 1.0, .08, 1.2)
else:
    place(mix, mus, 0, 0, min(CUT, DUR), 1.0, 0, .08)
    if DUR > CUT - .08: place(mix, mus, CUT - 21.08 - .08, CUT - .08, DUR - CUT + .08, 1.0, .08, 1.2)
    rv = np.sqrt(np.mean(vo[speak > 0] ** 2)) * .92; rm = np.sqrt(np.mean(mix[:int(min(CUT, DUR) * SR)] ** 2))
    g = 10 ** (-4 / 20) * rv / rm
    mix *= (g * np.interp(tt, [0, CARD, DUR], [1, 1, 1.1]) * (1 - .2 * duck))[:, None]
    add(mix, vo, 0, .92)
# the sea outside, very low
sea = lp(noise(DUR), 400)[:N] * (.6 + .4 * np.sin(2 * np.pi * tt / 3.1)); add(mix, norm(sea), 0, .012)
rng = np.random.default_rng(98)
def knock(at, g=.11):   # knuckles on a wooden door
    d = .09; x = lp(noise(d), 900) * np.exp(-t_(d) / .012) + np.sin(2 * np.pi * 170 * t_(d)) * np.exp(-t_(d) / .025) * .8; add(mix, norm(x), at, g)
for x in EV:
    ty, at = x['type'], x['t']
    if ty == 'knock':
        for k in range(3): knock(at + k * .2 + rng.uniform(0, .015), .11 if L != 'en' else .07)
    if ty == 'flip': d = .03; add(mix, norm(bp(noise(d), 2000, 6000) * np.exp(-t_(d) / .005)), at, .03)
    # (the alarm is the reel's own, in its music)
    if ty == 'phone': d = .02; add(mix, norm(bp(noise(d), 2500, 7000) * np.exp(-t_(d) / .004)), at, .02); add(mix, tone(1320, .12, .05), at + .1, .015)
    if ty == 'door':   # a slow creak, then the latch
        d = .7; f = 300 + 500 * t_(d) / d; cr = np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 + .5 * np.sign(np.sin(2 * np.pi * 23 * t_(d)))) * np.sin(np.pi * t_(d) / d)
        add(mix, bp(cr, 200, 2500) * .5, at, .02); d = .05; add(mix, norm(bp(noise(d), 1000, 4000) * np.exp(-t_(d) / .01)), at - .05, .03)
    if ty == 'rise': d = .45; add(mix, norm(bp(noise(d), 400, 2500) * np.sin(np.pi * t_(d) / d)), at, .02)
    if ty == 'lock':
        d = .05; add(mix, norm(bp(noise(d), 1500, 6000) * np.exp(-t_(d) / .008)), at, .06); add(mix, tone(1760, .25, .06), at + .06, .04)
    if ty == 'end': add(mix, norm(tone(2093, .9, .25) * .6 + tone(3136, .9, .18) * .3), at, .04)
finish(mix, HERE, f'mix{SUF}.wav')
