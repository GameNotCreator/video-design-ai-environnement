"""Sound of a UGC edit (video-153 …): cleaned voice, one library track whose drop lands on the reveal, synced effects.
usage: ugc_mix.py <video dir> [sound.json]   reads <dir>/sound.json and <dir>/assets/voice.m4a, writes <dir>/out/mix.wav (48 kHz)
sound.json: dur, end (end card), reveal, music {id, drop, gain}, sfx [[t, name, gain], …]"""
import json, os, subprocess, sys
import numpy as np
from scipy.signal import butter, sosfilt, sosfiltfilt
HERE = os.path.abspath(sys.argv[1]); STUDIO = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
import glob
SR = 48000; J = json.load(open(os.path.join(HERE, sys.argv[2] if len(sys.argv) > 2 else 'sound.json'))); N = int(J['dur'] * SR); R = np.random.default_rng(7)
def load(f, ss=0, d=None, af='anull', ch=2):
    c = ['ffmpeg', '-v', 'error', '-ss', str(max(0, ss))] + (['-t', str(d)] if d else []) + ['-i', f, '-af', af, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(c, capture_output=True, check=True).stdout, np.float32).reshape(-1, ch).astype(np.float64)
def T(d): return np.arange(int(d * SR)) / SR
def flt(x, f, kind): return sosfilt(butter(2, f, kind, fs=SR, output='sos'), x)
def nz(d): return R.standard_normal(int(d * SR))
def n1(x): return x / (np.abs(x).max() + 1e-9)
def sweep(d, a, b, w=.6):   # noise through a moving band: overlap-added 20 ms grains
    x = nz(d); y = np.zeros_like(x); h = int(.01 * SR); win = np.hanning(2 * h)
    for i in range(0, len(x) - 2 * h, h):
        f = a * (b / a) ** (i / len(x)); y[i:i + 2 * h] += flt(x[i:i + 2 * h] * win, [f * (1 - w / 2), min(f * (1 + w / 2), 20000)], 'band')
    return y
def s_whoosh(): t = T(.42); return n1(sweep(.42, 500, 5200) [:len(t)] * np.sin(np.pi * np.clip(t / .42, 0, 1)) ** 1.6)
def s_pop(): t = T(.11); return n1(np.sin(2 * np.pi * np.cumsum(420 + 900 * (t / .11)) / SR) * np.exp(-t / .03))
def s_boom():
    t = T(1.5); f = 44 + 90 * np.exp(-t / .05); b = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .42)
    return n1(np.tanh(3.2 * b) + .35 * flt(nz(1.5), 900, 'low') * np.exp(-t / .05))
def s_stamp(): t = T(.35); return n1(np.sin(2 * np.pi * np.cumsum(70 + 130 * np.exp(-t / .02)) / SR) * np.exp(-t / .07) + .6 * flt(nz(.35), 2400, 'low') * np.exp(-t / .018))
def bell(f, d, tau): t = T(d); return np.sin(2 * np.pi * f * t) * np.exp(-t / tau) + .35 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t / (tau * .35))
def s_notif(): x = np.zeros(int(.7 * SR)); a = bell(1318, .5, .1); b = bell(1760, .55, .14); x[:len(a)] += a; k = int(.1 * SR); x[k:k + len(b)] += b[:len(x) - k]; return n1(x)
def s_ding(): return n1(bell(2093, 1.1, .3))
def s_tick(): t = T(.05); return n1(flt(nz(.05), [2200, 6000], 'band') * np.exp(-t / .006) + .6 * np.sin(2 * np.pi * 1900 * t) * np.exp(-t / .008))
def s_lock():
    x = np.zeros(int(.4 * SR))
    for at, f, g in ((0, 2600, .6), (.075, 1500, 1.)):
        t = T(.25); c = (np.sin(2 * np.pi * f * t) + .7 * np.sin(2 * np.pi * f * 1.53 * t) + .5 * np.sin(2 * np.pi * f * 2.31 * t)) * np.exp(-t / .022) + 1.3 * flt(nz(.25), 3000, 'high') * np.exp(-t / .006) + .9 * np.sin(2 * np.pi * 160 * t) * np.exp(-t / .03)
        k = int(at * SR); x[k:k + len(c)] += g * c
    return n1(x)
def s_clank():
    t = T(1.1); x = sum(g * np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, g, d in ((212, 1, .25), (563, .8, .3), (941, .6, .22), (1487, .5, .16), (2310, .35, .1)))
    return n1(x + 1.4 * flt(nz(1.1), 1800, 'high') * np.exp(-t / .012) + 1.2 * np.sin(2 * np.pi * 58 * t) * np.exp(-t / .12))
def s_scratch():
    d = .42; t = T(d); r = np.abs(np.sin(2 * np.pi * 3.1 * t + .4)); x = nz(d); y = np.zeros_like(x); h = 240; w = np.hanning(2 * h)
    for i in range(0, len(x) - 2 * h, h): f = 500 + 3800 * r[i]; y[i:i + 2 * h] += flt(x[i:i + 2 * h] * w, [f * .8, f * 1.25], 'band')
    return n1(y * (r ** .7) * np.clip((d - t) / .05, 0, 1))
def s_error(): t = T(.5); return n1(np.sign(np.sin(2 * np.pi * 155 * t)) * ((t % .24) < .17) * np.clip((.45 - t) * 30, 0, 1)) * .8
def s_riser(): t = T(.9); return n1((sweep(.9, 300, 7000, .5) + 0) * (t / .9) ** 2.2)
def s_ticks(): x = np.zeros(int(1.3 * SR)); k = s_tick(); [x.__setitem__(slice(int(q * SR), int(q * SR) + len(k)), x[int(q * SR):int(q * SR) + len(k)] + k) for q in np.arange(0, 1.2, .085)]; return x
def s_siren(): t = T(.8); return n1(np.tanh(2 * np.sin(2 * np.pi * np.cumsum(np.where((t % .4) < .2, 880, 660)) / SR))) * np.clip((.8 - t) * 12, 0, 1) * .8
def s_chime(): x = np.zeros(int(2.2 * SR)); [x.__setitem__(slice(int(q * SR), int(q * SR) + int(1.6 * SR)), x[int(q * SR):int(q * SR) + int(1.6 * SR)] + bell(f, 1.6, .5)) for q, f in ((0, 784), (.1, 988), (.2, 1175), (.32, 1568))]; return n1(x)
def s_type(): x = np.zeros(int(.6 * SR)); k = s_tick(); [x.__setitem__(slice(int(q * SR), int(q * SR) + len(k)), k) for q in (0, .13, .25, .38)]; return x

# second set (v2 edits): paper, desk, call and stadium sounds
def s_rip(): t = T(.38); g = np.repeat(R.random(int(.38 * 90) + 1), SR // 90)[:len(t)]; return n1(flt(nz(.38), [1400, 9000], 'band') * (.25 + g) * np.clip(t / .02, 0, 1) * np.clip((.38 - t) / .08, 0, 1))
def s_thud(): t = T(.3); return n1(np.sin(2 * np.pi * np.cumsum(95 + 70 * np.exp(-t / .015)) / SR) * np.exp(-t / .05) + .8 * flt(nz(.3), [500, 3200], 'band') * np.exp(-t / .012))
def s_click(): x = np.zeros(int(.12 * SR)); t = T(.03); c = flt(nz(.03), [1800, 7000], 'band') * np.exp(-t / .003); x[:len(c)] += c; k = int(.07 * SR); x[k:k + len(c)] += .6 * c; return n1(x)
def s_dlg(): t = T(.7); return n1(sum(g * np.sin(2 * np.pi * f * t) for f, g in ((392, 1), (311, .8), (784, .3))) * np.exp(-t / .16) * np.clip(t / .004, 0, 1))
def _two(a, b): x = np.zeros(int(.6 * SR)); [x.__setitem__(slice(int(q * SR), int(q * SR) + int(.4 * SR)), x[int(q * SR):int(q * SR) + int(.4 * SR)] + np.sin(2 * np.pi * f * T(.4)) * np.exp(-T(.4) / .1) * np.clip(T(.4) / .01, 0, 1)) for q, f in ((0, a), (.13, b))]; return n1(x)
def s_join(): return _two(523, 784)
def s_leave(): return _two(622, 415)
def s_buzz(): t = T(.55); return n1(flt(np.sign(np.sin(2 * np.pi * 148 * t)), [100, 1600], 'band') * ((t % .3) < .22) * np.clip((.52 - t) * 40, 0, 1)) * .8
def s_horn(): t = T(1.1); return n1(np.tanh(1.6 * flt(sum(2 * ((f * t) % 1) - 1 for f in (233, 294, 349, 235)), 2600, 'low')) * np.clip(t / .03, 0, 1) * np.clip((1.1 - t) / .3, 0, 1))
def s_chomp(): x = np.zeros(int(.9 * SR)); [x.__setitem__(slice(int(q * SR), int(q * SR) + int(.12 * SR)), flt(nz(.12), [300, 2600], 'band') * np.exp(-T(.12) / .03) * (.5 + .5 * (np.sin(2 * np.pi * 60 * T(.12)) > 0))) for q in (0, .35, .7)]; return n1(x)
def s_heart(): x = np.zeros(int(1.1 * SR)); [x.__setitem__(slice(int(q * SR), int(q * SR) + int(.22 * SR)), g * np.sin(2 * np.pi * 52 * T(.22)) * np.exp(-T(.22) / .06)) for q, g in ((0, 1), (.24, .7), (.8, .9))]; return n1(np.tanh(2 * x))
def s_print(): x = np.zeros(int(.8 * SR)); k = s_click()[:int(.02 * SR)]; [x.__setitem__(slice(int(q * SR), int(q * SR) + len(k)), k) for q in np.arange(0, .7, .043)]; return x
def s_flap(): x = np.zeros(int(.5 * SR)); k = s_thud()[:int(.09 * SR)]; [x.__setitem__(slice(int(q * SR), int(q * SR) + len(k)), k * g) for q, g in ((0, .7), (.13, .85), (.26, 1))]; return n1(x)
def s_switch(): t = T(.16); return n1(np.sin(2 * np.pi * 900 * t) * np.exp(-t / .006) + flt(nz(.16), [900, 5000], 'band') * np.exp(-t / .01) + .8 * np.sin(2 * np.pi * 180 * t) * np.exp(-t / .02))
def s_crowd(): t = T(1.6); return n1(flt(nz(1.6), [350, 2400], 'band') * np.sin(np.pi * np.clip(t / 1.6, 0, 1)) ** .8)
def s_pluck(): x = np.zeros(int(2.0 * SR)); [x.__setitem__(slice(int(q * SR), int(q * SR) + int(1.4 * SR)), x[int(q * SR):int(q * SR) + int(1.4 * SR)] + np.sin(2 * np.pi * f * T(1.4)) * np.exp(-T(1.4) / .35) + .3 * np.sin(4 * np.pi * f * T(1.4)) * np.exp(-T(1.4) / .12)) for q, f in ((0, 440), (.09, 554), (.18, 659), (.27, 880))]; return n1(x)

# third set (video-160 to 166)
def s_cash(): x = np.zeros(int(1.3 * SR)); a = s_click(); x[:len(a)] += .8 * a; k = int(.11 * SR); b = bell(2637, 1.1, .28) + .7 * bell(3136, 1.1, .24); x[k:k + len(b)] += b[:len(x) - k]; return n1(x)
def s_shutter(): x = np.zeros(int(.2 * SR)); [x.__setitem__(slice(int(q * SR), int(q * SR) + int(.05 * SR)), g * flt(nz(.05), [1200, 8000], 'band') * np.exp(-T(.05) / .009)) for q, g in ((0, 1), (.085, .7))]; return n1(x)
def s_page(): t = T(.42); return n1(flt(nz(.42), [900, 7000], 'band') * np.sin(np.pi * np.clip(t / .42, 0, 1)) ** 2 * (.6 + .4 * np.sin(2 * np.pi * 23 * t)))
def s_tape(): t = T(.36); return n1(flt(nz(.36), [1800, 9000], 'band') * (.4 + .6 * (np.sin(2 * np.pi * 95 * t) > 0)) * np.clip(t / .02, 0, 1) * np.clip((.36 - t) / .03, 0, 1))
def s_shine(): x = np.zeros(int(1.5 * SR)); [x.__setitem__(slice(int(q * SR), int(q * SR) + int(.9 * SR)), x[int(q * SR):int(q * SR) + int(.9 * SR)] + bell(f, .9, .22)) for q, f in ((0, 2093), (.07, 2637), (.14, 3136), (.21, 4186))]; return n1(x)
def s_msg(): return _two(1175, 1568)
def s_hit():  # low impact with a long tail
    t = T(2.2); return n1(np.tanh(3 * np.sin(2 * np.pi * np.cumsum(34 + 80 * np.exp(-t / .04)) / SR) * np.exp(-t / .7)) + .5 * flt(nz(2.2), 1400, 'low') * np.exp(-t / .09))
def s_meow():
    t = T(.62); f = 520 + 420 * np.sin(np.pi * np.clip(t / .5, 0, 1)) ** 1.2; ph = 2 * np.pi * np.cumsum(f) / SR; y = sum(np.sin(k * ph) / k ** 1.1 for k in range(1, 9)); return n1(flt(y, [700, 3400], 'band') * np.sin(np.pi * np.clip(t / .62, 0, 1)) ** .7)
def s_tick12(): x = np.zeros(int(.8 * SR)); k = s_tick(); [x.__setitem__(slice(int(q * SR), int(q * SR) + len(k)), k) for q in np.arange(0, .67, .056)]; return n1(x)
def amb_rain(d):
    n = int(d * SR); y = .35 * flt(R.standard_normal(n), [900, 9000], 'band'); hits = R.integers(0, n - 400, int(d * 220)); g = R.random(len(hits)) ** 3; t = np.arange(300) / SR
    for h, q in zip(hits, g): y[h:h + 300] += q * 1.6 * np.sin(2 * np.pi * (1800 + 2600 * q) * t) * np.exp(-t / .0016)
    return y / (np.sqrt((y ** 2).mean()) + 1e-9)

# fourth set (video-186 to 188): court and CCTV, night match, slides
def _put(d, parts):
    x = np.zeros(int(d * SR))
    for q, g, y in parts: k = int(q * SR); y = y[:len(x) - k]; x[k:k + len(y)] += g * y
    return n1(x)
def s_swipe(): t = T(.26); return n1(sweep(.26, 900, 3400, .9)[:len(t)] * np.sin(np.pi * np.clip(t / .26, 0, 1)) ** 2)
def s_static(): t = T(.15); return n1(flt(nz(.15), [600, 9000], 'band') * np.clip((.15 - t) / .02, 0, 1))
def s_beep(): t = T(.09); return n1(np.sin(2 * np.pi * 1046 * t) * np.clip(t / .004, 0, 1) * np.clip((.09 - t) / .012, 0, 1))
def _whis(d): t = T(d); w = np.sin(2 * np.pi * 34 * t); return (np.sin(2 * np.pi * np.cumsum(2750 + 90 * w) / SR) + .5 * np.sin(2 * np.pi * np.cumsum(3270 + 90 * w) / SR) + .3 * flt(nz(d), [2200, 5200], 'band')) * (.55 + .45 * w) * np.clip(t / .012, 0, 1) * np.clip((d - t) / .05, 0, 1)
def s_whistle(): return n1(_whis(.42))
def s_whistle3(): return _put(1.9, ((0, 1, _whis(.24)), (.36, 1, _whis(.24)), (.74, 1, _whis(.85))))
def _wave(n, step, lo): g = np.arange(0, n / SR + 2 * step, step); return np.interp(np.arange(n) / SR, g, lo + (1 - lo) * R.random(len(g)))
def s_roar(): t = T(3.2); y = flt(nz(3.2), [260, 900], 'band') + .8 * flt(nz(3.2), [900, 2600], 'band') * _wave(len(t), .11, .5); return n1(y * np.clip(t / .2, 0, 1) ** .7 * np.clip((3.2 - t) / 2, 0, 1) ** 1.3)
def s_cell(): c = s_clank(); return _put(1.7, ((0, 1, c), (0, .9, s_boom()), (.075, .5, c), (.17, .28, c)))
def s_gavel(): t = T(.16); k = np.sin(2 * np.pi * 310 * t) * np.exp(-t / .018) + .7 * np.sin(2 * np.pi * 720 * t) * np.exp(-t / .01) + .6 * flt(nz(.16), [400, 3500], 'band') * np.exp(-t / .005); return _put(.6, ((0, 1, k), (.2, .85, k)))
def s_slap(): t = T(.2); return n1(flt(nz(.2), [300, 1500], 'band') * np.exp(-t / .02) + .7 * flt(nz(.2), [2500, 9000], 'band') * np.exp(-t / .009) + .8 * np.sin(2 * np.pi * 120 * t) * np.exp(-t / .03))
def s_dundun():  # two low struck chords, the sting of a crime programme
    t = T(1.2); h = lambda k: sum(g * np.sin(2 * np.pi * f * k * t) * np.exp(-t / d) for f, g, d in ((65.4, 1, .5), (98, .8, .4), (130.8, .5, .3), (155.6, .45, .28), (311, .2, .15))) + .5 * flt(nz(1.2), [150, 1400], 'band') * np.exp(-t / .02)
    return _put(1.5, ((0, .85, h(1)), (.19, 1, h(.89))))
def amb_crowd(d): n = int(d * SR); y = (flt(R.standard_normal(n), [220, 1100], 'band') + .3 * flt(R.standard_normal(n), [1100, 3200], 'band')) * _wave(n, .4, .55); return y / (np.sqrt((y ** 2).mean()) + 1e-9)
def amb_hum(d): t = np.arange(int(d * SR)) / SR; y = np.sin(2 * np.pi * 50 * t) + .5 * np.sin(2 * np.pi * 100 * t) + .25 * np.sin(2 * np.pi * 150 * t) + .35 * flt(R.standard_normal(len(t)), [1500, 7000], 'band'); return y / (np.sqrt((y ** 2).mean()) + 1e-9)
# fourth set bis (video-172 to 175): popcorn, chalkboard, projector, gallery (its swipe is s_swipe4: video-187 and 188 have their own s_swipe)
def _lay(d, L):  # [(t, sound, gain)] on one strip
    x = np.zeros(int(d * SR)); [x.__setitem__(slice(int(q * SR), int(q * SR) + len(c)), x[int(q * SR):int(q * SR) + len(c)] + g * c[:max(0, len(x) - int(q * SR))]) for q, c, g in L if int(q * SR) + len(c) <= len(x)]; return x
def s_kern(): t = T(.09); return n1(1.1 * np.sin(2 * np.pi * np.cumsum(210 + 520 * np.exp(-t / .006)) / SR) * np.exp(-t / .016) + .9 * flt(nz(.09), [1200, 6500], 'band') * np.exp(-t / .005))
def s_burst(): return n1(_lay(.95, [(q, s_kern(), g) for q, g in zip(np.sort(R.random(15) ** 1.4 * .8), .35 + .65 * R.random(15))]))
def s_pour(): return n1(_lay(2.2, [(q, flt(s_kern(), 3200, 'low'), g) for q, g in zip(np.sort(R.random(120)) * 2.05, .15 + .5 * R.random(120))]))
def s_suck(): t = T(1.35); w = (t / 1.35) ** 1.6; return n1(sweep(1.35, 240, 4200, .7)[:len(t)] * w * np.clip((1.35 - t) / .02, 0, 1) + .5 * np.pad(s_burst(), (0, len(t) - int(.95 * SR)))[:len(t)] * (1 - t / 1.35))
def s_swipe4(): t = T(.24); return n1(sweep(.24, 900, 3600)[:len(t)] * np.sin(np.pi * np.clip(t / .24, 0, 1)) ** 2)
def s_chalk(): d = .42; t = T(d); g = np.repeat(.35 + .65 * R.random(int(d * 46) + 1), SR // 46)[:len(t)]; return n1((flt(nz(d), [2300, 6800], 'band') + .5 * flt(nz(d), [700, 1500], 'band')) * g * np.clip(t / .012, 0, 1) * np.clip((d - t) / .06, 0, 1) + _lay(d, [(0, s_thud()[:int(.05 * SR)], .8)]))
def s_tapc(): return n1(_lay(.3, [(q, flt(s_tick(), 2600, 'low'), g) for q, g in ((0, 1), (.09, .7), (.17, .85))]))
def s_erase(): t = T(.4); return n1(flt(nz(.4), [350, 1900], 'band') * np.sin(np.pi * np.clip(t / .4, 0, 1)) ** 1.3)
def s_unroll(): t = T(.86); return n1(flt(nz(.86), [500, 3000], 'band') * (.5 + .5 * (np.sin(2 * np.pi * np.cumsum(46 - 24 * t) / SR) > .2)) * np.clip(t / .04, 0, 1) * np.clip((.8 - t) / .05, 0, 1) + _lay(.86, [(.7, s_thud()[:int(.15 * SR)], 1.7)]))
def s_steps(): return n1(_lay(.8, [(q, flt(s_thud(), 1500, 'low')[:int(.2 * SR)], g) for q, g in ((0, .8), (.27, 1), (.54, .75))]))
def s_spot(): t = T(1.2); return n1(_lay(1.2, [(0, s_switch(), 1.0), (.0, s_stamp(), .8)]) + .22 * np.sin(2 * np.pi * 100 * t) * np.exp(-t / .5))
def s_call(): return n1(_lay(.7, [(0, bell(784, .4, .09), 1), (.12, bell(1047, .5, .13), 1)]))

# voice: rumble out, a little presence, gentle compression, −17 LUFS before the final master
v = load(os.path.join(HERE, J.get('voice', 'assets/voice.m4a')), ch=1, af='highpass=f=85,equalizer=f=280:t=q:w=1:g=-2,equalizer=f=3600:t=q:w=1.1:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=6:release=90:makeup=2,loudnorm=I=-17:TP=-2:LRA=7')[:, 0]
v = np.pad(v, (0, max(0, N - len(v))))[:N]
for a, b in J.get('bleep', []):  # censored word: the voice gives way to a tone
    i, j = int(a * SR), int(b * SR); v[i:j] = .16 * np.sin(2 * np.pi * 1000 * np.arange(j - i) / SR) * np.clip(np.minimum(np.arange(j - i), j - i - np.arange(j - i)) / 200, 0, 1)
env = np.sqrt(sosfiltfilt(butter(1, 5, fs=SR, output='sos'), v ** 2).clip(0)); duck = 1 - .5 * np.clip(env / .05, 0, 1)
# music: its drop on the reveal; before it, muffled; 0.16 s of air just before the hit
M = J['music']; f = glob.glob(os.path.join(STUDIO, f"assets/music/{M['id']}__*.mp3"))[0]; rev = J['reveal']; ss = M['drop'] - rev
m = load(f, ss, J['dur'] + 1); m = np.vstack([np.zeros((int(max(0, -ss) * SR), 2)), m]); m = np.pad(m, ((0, max(0, N - len(m))), (0, 0)))[:N]
k = int(rev * SR); post = m[k:k + 8 * SR]; m = m / (np.sqrt((post ** 2).mean()) + 1e-9) * 10 ** (-26 / 20) * M.get('gain', 1)
pre = np.stack([sosfilt(butter(2, M.get('pre_lp', 900), fs=SR, output='sos'), m[:, c]) for c in range(2)], 1); prms = np.sqrt((pre[:k] ** 2).mean()) + 1e-9
pre *= min(4, 10 ** (M.get('pre_db', -30) / 20) / prms); x = np.arange(N) / SR
g = np.clip((x - rev) / .012, 0, 1)[:, None]; mus = pre * (1 - g) + m * g; mus *= (1 - np.clip((x - rev + .18) / .03, 0, 1) * (x < rev))[:, None]
e = J['end']; lift = 1 + J.get('lift', 1.5) * np.clip((x - e) / .25, 0, 1); mus *= (duck * lift * np.clip((J['dur'] - x) / .7, 0, 1) * np.clip(x / .05, 0, 1))[:, None]
fx = np.zeros((N + 3 * SR, 2)); cache = {}
for a, b, name, gain in J.get('amb', []):
    y = globals()['amb_' + name](b - a); x2 = np.arange(len(y)) / SR; y = y * 10 ** (-32 / 20) * gain * np.clip(x2 / .4, 0, 1) * np.clip((b - a - x2) / .5, 0, 1); i = int(a * SR); fx[i:i + len(y)] += y[:, None]
for i, (t, name, gain) in enumerate(J['sfx']):
    s = cache.setdefault(name, globals()['s_' + name]()); a = int(max(0, t) * SR); pan = (0, -.18, .18)[i % 3] if name in ('pop', 'whoosh', 'notif', 'tick') else 0
    fx[a:a + len(s), 0] += s * gain * (1 - pan) * .32; fx[a:a + len(s), 1] += s * gain * (1 + pan) * .32
wet = np.stack([sosfilt(butter(2, 5000, fs=SR, output='sos'), np.convolve(fx[:, c], (nz(.5) * np.exp(-T(.5) / .11))[::1], 'full')[:len(fx)]) if False else fx[:, c] for c in range(2)], 1)
wet[:N] *= (1 - J.get('fx_duck', 0) * np.clip(env / .05, 0, 1))[:, None]  # effects step back under the words
out = v[:, None] + mus + wet[:N]; out = np.tanh(out * 1.02)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
import soundfile as sf
if os.environ.get('STEMS'): [sf.write(os.path.join(HERE, 'out', n), y.astype(np.float32), SR, subtype='FLOAT') for n, y in (('voice.wav', v), ('bed.wav', mus + wet[:N]))]  # to measure how clear the voice stays
sf.write(os.path.join(HERE, J.get('out', 'out/mix.wav')), out.astype(np.float32), SR, subtype='FLOAT')
db = lambda y: 20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9)
print(os.path.basename(HERE), f"voice {db(v[:int(e*SR)]):.1f} music pre {db(mus[:k]):.1f} post {db(mus[k:int(e*SR)]):.1f} end {db(mus[int(e*SR):]):.1f} fx {db(wet[:N]):.1f} dBFS, music from {ss:.2f}s")
