#!/usr/bin/env python3
"""Mixe voix + musique + effets et masterise à -14 LUFS, crête vraie <= -1 dBTP. Dépend de numpy et ffmpeg seulement.

usage : mixer.py son.json sortie.wav            (chemins relatifs au dossier de son.json)
        mixer.py --effets                       liste les effets intégrés
son.json : {
  "dur": 24.0,
  "voix": "voix.wav"  ou  [[0.4, "l1.wav"], [3.2, "l2.wav"]],
  "musique": {"fichier": "piste.mp3", "drop": 41.0, "revelation": 10.0, "gain_db": 0, "etouffer_avant": true},
  "effets": [[10.0, "interrupteur", 1.0], [12.4, "clip/porte.wav", 0.8]],
  "evenements": "events.json",                  (optionnel : [{t, type, gain}] exporté du film)
  "fin": 21.0                                   (la musique remonte sur la carte de fin)
}
`drop` = seconde du morceau où il éclate ; `revelation` = seconde du film où l'image bascule : les deux tombent ensemble."""
import json, os, subprocess, sys
import numpy as np
SR = 48000; R = np.random.default_rng(7)
T = lambda d: np.arange(int(d * SR)) / SR
n1 = lambda x: x / (np.abs(x).max() + 1e-9)
def bande(x, lo, hi):
    F = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(F / np.sqrt(1 + (lo / np.maximum(f, 1)) ** 6) / np.sqrt(1 + (f / hi) ** 6), len(x))
bruit = lambda d, lo, hi: bande(R.standard_normal(int(d * SR)), lo, hi)
sin = lambda f, t: np.sin(2 * np.pi * f * t)
glisse = lambda f: np.sin(2 * np.pi * np.cumsum(f) / SR)
def cloche(f, d, tau): t = T(d); return sin(f, t) * np.exp(-t / tau) + .35 * sin(2.76 * f, t) * np.exp(-t / tau / .35)
def pose(d, parts):
    x = np.zeros(int(d * SR))
    for q, g, y in parts: k = int(q * SR); y = y[:len(x) - k]; x[k:k + len(y)] += g * y
    return n1(x)
def _clic(): t = T(.05); return bruit(.05, 1800, 7000) * np.exp(-t / .004)
def balai(d, a, b):
    y = np.zeros(int(d * SR)); h = int(.012 * SR); w = np.hanning(2 * h); x = R.standard_normal(len(y))
    for i in range(0, len(y) - 2 * h, h): f = a * (b / a) ** (i / len(y)); y[i:i + 2 * h] += bande(x[i:i + 2 * h] * w, f * .7, f * 1.4)
    return y
E = {
 'clic': lambda: pose(.14, [(0, 1, _clic()), (.07, .6, _clic())]),
 'tic': lambda: n1(_clic() + .02 * sin(1900, T(.05)) * np.exp(-T(.05) / .008)),
 'pop': lambda: n1(glisse(420 + 900 * T(.11) / .11) * np.exp(-T(.11) / .03)),
 'notif': lambda: pose(.8, [(0, 1, cloche(1318, .5, .1)), (.1, 1, cloche(1760, .6, .14))]),
 'dialogue': lambda: pose(.5, [(0, .6, cloche(660, .4, .07)), (.05, .6, cloche(990, .4, .09))]),
 'whoosh': lambda: n1(balai(.42, 500, 5200) * np.sin(np.pi * T(.42) / .42) ** 1.6),
 'montee': lambda: n1(balai(.9, 300, 7000) * (T(.9) / .9) ** 2.2),
 'papier': lambda: n1(bruit(.22, 900, 7000) * np.sin(np.pi * T(.22) / .22) ** 2 * (.6 + .4 * sin(23, T(.22)))),
 'pas': lambda: pose(.7, [(q, g, (sin(95, T(.12)) + .3 * n1(bruit(.12, 300, 1500))) * np.exp(-T(.12) / .03)) for q, g in ((0, .8), (.3, 1))]),
 'interrupteur': lambda: n1(.5 * sin(900, T(.16)) * np.exp(-T(.16) / .006) + n1(bruit(.16, 900, 5000)) * np.exp(-T(.16) / .01) + .8 * sin(180, T(.16)) * np.exp(-T(.16) / .02)),
 'eclat': lambda: pose(1.5, [(q, 1, cloche(f, .9, .22)) for q, f in ((0, 2093), (.07, 2637), (.14, 3136), (.21, 4186))]),
 'victoire': lambda: pose(2.2, [(q, 1, cloche(f, 1.6, .5)) for q, f in ((0, 784), (.1, 988), (.2, 1175), (.32, 1568))]),
 'verrou': lambda: pose(.45, [(q, g, (sin(f, T(.25)) + .7 * sin(1.53 * f, T(.25)) + .5 * sin(2.31 * f, T(.25))) * np.exp(-T(.25) / .022) + n1(bruit(.25, 3000, 12000)) * np.exp(-T(.25) / .006)) for q, f, g in ((0, 2600, .6), (.075, 1500, 1))]),
 'grave': lambda: n1(np.tanh(3 * glisse(44 + 90 * np.exp(-T(1.5) / .05)) * np.exp(-T(1.5) / .42))),
 'impact': lambda: n1(glisse(70 + 130 * np.exp(-T(.35) / .02)) * np.exp(-T(.35) / .07) + .6 * n1(bruit(.35, 60, 2400)) * np.exp(-T(.35) / .018)),
 'erreur': lambda: n1(np.sign(sin(155, T(.5))) * ((T(.5) % .24) < .17) * np.clip((.45 - T(.5)) * 30, 0, 1)) * .6,
}
def lire(f, ss=0., d=None, ch=2, af='anull'):
    if not os.path.exists(f): sys.exit(f'✗ fichier introuvable : {f}')
    c = ['ffmpeg', '-v', 'error', '-ss', f'{max(0, ss):.4f}'] + (['-t', f'{d:.4f}'] if d else []) + ['-i', f, '-af', af, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-']
    p = subprocess.run(c, capture_output=True)
    if p.returncode: sys.exit(f'✗ ffmpeg ne lit pas {f} : {p.stderr.decode()[-300:]}')
    return np.frombuffer(p.stdout, np.float32).reshape(-1, ch).astype(np.float64)
rms = lambda x: np.sqrt((x ** 2).mean() + 1e-12)
db = lambda x: 20 * np.log10(rms(x))
def mixer(J, base):
    P = lambda f: f if os.path.isabs(f) else os.path.join(base, f)
    N = int(J['dur'] * SR); x = np.arange(N) / SR; v = np.zeros(N)
    voix = J.get('voix') or []; voix = [[0, voix]] if isinstance(voix, str) else voix
    for t, f in voix:
        y = lire(P(f), ch=1, af=J.get('chaine_voix', 'highpass=f=80,equalizer=f=280:t=q:w=1:g=-2,equalizer=f=3600:t=q:w=1.1:g=2,acompressor=threshold=-20dB:ratio=3:attack=6:release=90'))[:, 0]
        k = int(t * SR); y = y[:max(0, N - k)]; v[k:k + len(y)] += y
    fort = np.abs(v) > .01
    if fort.any(): v *= 10 ** (-19 / 20) / rms(v[fort])
    w = int(.09 * SR); c = np.cumsum(np.concatenate([[0], np.pad(v ** 2, w)])); env = np.sqrt(np.maximum(0, c[2 * w:2 * w + N] - c[:N]) / (2 * w)); parle = np.clip(env / .03, 0, 1)
    mus = np.zeros((N, 2)); M = J.get('musique')
    if M:
        rev = M.get('revelation', 0); ss = M.get('drop', rev) - rev; m = lire(P(M['fichier']), ss, J['dur'] + 1); m = np.vstack([np.zeros((int(max(0, -ss) * SR), 2)), m])[:N]
        if len(m) < N - SR: print(f'! la musique s’arrête à {len(m) / SR:.1f} s pour un film de {J["dur"]} s')
        m = np.pad(m, ((0, N - len(m)), (0, 0))); m *= 10 ** ((-25 + M.get('gain_db', 0)) / 20) / rms(m[int(rev * SR):][:8 * SR])
        if M.get('etouffer_avant', True) and rev > 1:   # avant la bascule : étouffée, puis 0,16 s d'air, puis le drop
            av = np.stack([bande(m[:, i], 20, 900) for i in (0, 1)], 1); g = (x >= rev)[:, None]; m = np.where(g, m, av * .7) * (1 - ((x > rev - .16) & (x < rev)))[:, None]
        g = 10 ** (-10 * parle / 20) * np.clip(x / .05, 0, 1) * np.clip((J['dur'] - x) / .7, 0, 1)
        if 'fin' in J: g *= 1 + .6 * np.clip((x - J['fin']) / .3, 0, 1)
        mus = m * g[:, None]
    fx = np.zeros((N, 2)); ev = [list(e) + [1.0] * (3 - len(e)) for e in J.get('effets', [])]
    if J.get('evenements'):
        d = json.load(open(P(J['evenements']))); ev += [[e['t'], e['type'], e.get('gain', 1.0)] for e in (d.get('ev', d) if isinstance(d, dict) else d)]
    for i, (t, nom, g) in enumerate(ev):
        if nom in E: y = np.repeat(E[nom]()[:, None], 2, 1) * .22
        elif os.path.splitext(nom)[1]: y = lire(P(nom)); y = y / (np.abs(y).max() + 1e-9) * .3
        else: sys.exit(f'✗ effet inconnu « {nom} » à {t} s. Effets : {", ".join(E)}')
        k = int(max(0, t) * SR); y = y[:max(0, N - k)]; fx[k:k + len(y)] += y * g
    fx *= (1 - .35 * parle)[:, None]
    if fort.any() and M:
        ecart = 20 * np.log10(rms(v[parle > .5]) / rms(mus[parle > .5])); print(f'voix au-dessus de la musique : {ecart:.1f} dB' + ('' if ecart >= 8 else '  ! viser 8 dB ou plus : baisser musique.gain_db'))
    return np.tanh(v[:, None] + mus + fx)
def ecrire(y, f):
    raw = np.clip(y, -1, 1).astype(np.float32).tobytes(); src = ['-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-']
    p = subprocess.run(['ffmpeg', '-hide_banner', *src, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], input=raw, capture_output=True).stderr.decode()
    m = json.loads(p[p.rindex('{'):p.rindex('}') + 1]); af = 'anull'
    if float(m['input_i']) > -70: af = 'volume={:.2f}dB,alimiter=limit=0.82:level=false:attack=2:release=60'.format(-14 - float(m['input_i']))
    subprocess.run(['ffmpeg', '-y', '-v', 'error', *src, '-af', af, '-ar', str(SR), '-c:a', 'pcm_s16le', f], input=raw, check=True)
    p = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; r = p[p.rindex('Summary:'):].split()
    print(f'✓ {f} : {r[r.index("I:") + 1]} LUFS, crête {r[r.index("Peak:") + 1]} dBTP')
if __name__ == '__main__':
    if '--effets' in sys.argv: print(' '.join(E)); sys.exit()
    if len(sys.argv) != 3: sys.exit(__doc__)
    J = json.load(open(sys.argv[1])); ecrire(mixer(J, os.path.dirname(os.path.abspath(sys.argv[1]))), sys.argv[2])
