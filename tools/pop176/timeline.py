"""video-176 to 179, step 1: one take, four cuts, real speed (client: "tes vidéos sont trop speed").
usage: timeline.py <take.mp4> <words.json from faster-whisper>
-> tools/remotion/src/pop176/tl.json (source frame of every film frame, phrases, words) and video/video-<id>/assets/voice.wav
A phrase = (name, in, out) in seconds of the take."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')) + '/'
P = dict(name=(.20, 2.72), called=(2.72, 4.36), used=(4.36, 10.02), dull=(10.20, 13.02), swipe=(13.22, 14.92), focus=(15.06, 17.20), read=(17.20, 19.62),
         will=(19.68, 22.88), delete=(22.94, 25.4333), why=(25.4333, 27.4667), made=(27.4667, 30.22), timer=(30.32, 33.52), laptop=(33.60, 36.92), scroll=(37.02, 38.40), let=(38.40, 39.66),
         keep=(39.74, 41.30), quit=(41.30, 42.60), cta=(42.62, 45.40))
CUT = {
 '176': ['keep', 'quit', 'name', 'called', 'read', 'will', 'why', 'timer', 'laptop', 'scroll', 'let', 'made', 'cta'],
 '177': ['name', 'called', 'used', 'swipe', 'focus', 'read', 'will', 'delete', 'why', 'timer', 'laptop', 'scroll', 'let', 'keep', 'quit', 'cta'],
 '178': ['swipe', 'name', 'called', 'used', 'dull', 'read', 'will', 'made', 'timer', 'scroll', 'let', 'keep', 'quit', 'cta'],
 '179': ['delete', 'will', 'name', 'called', 'swipe', 'why', 'timer', 'scroll', 'let', 'quit', 'cta'],
}
SIL = [(2.684, 2.837), (4.208, 4.435), (9.913, 10.297), (12.932, 13.294), (14.772, 15.108), (17.119, 17.282), (19.503, 19.740), (21.877, 22.024), (22.797, 22.978), (30.105, 30.361), (33.386, 33.633), (36.751, 37.049), (38.269, 38.474), (39.473, 39.803), (41.222, 41.352), (42.458, 42.670)]
W = [list(w) for w in json.load(open(sys.argv[2]))]; W[0][1] = .275
J = []; i = 0                                            # what he says, spelled right
while i < len(W):
    w, a, b = W[i]; n = [q[0].lower() for q in W[i:i + 3]]
    if n[0] == 'doom' and n[1].startswith('scroll'): J.append(['doomscrolling' if 'ing' in n[1] else 'doomscroll', a, W[i + 1][2]]); i += 2; continue
    if n[:2] == ['we', 'lock']: J.append(['WeLockIn', a, W[i + 2][2]]); i += 3; continue
    J.append([{'design': 'designed', 'addictive.': 'addicting'}.get(w, w.rstrip('.')), a, b]); i += 1
for w in J:
    if w[0].lower() == 'we' and 27 < w[1] < 28: w[1:] = [27.50, 27.62]
    if w[0] == 'WeLockIn' and w[1] < 27: w[2] = 27.34
    if w[0] == "that's" and 25 < w[1] < 26: w[1] = 25.45
    if w[0] == 'app' and w[1] > 44: w[0] = 'App'
    if w[0] == 'store': w[0] = 'Store'
for w in J:                                              # a word never starts or ends inside a silence
    for a, b in SIL:
        if a - .02 <= w[1] < b: w[1] = b
        if a < w[2] <= b + .02: w[2] = max(a, w[1] + .05)
        if w[1] < a and w[2] > b: w[1], w[2] = (b, w[2]) if a - w[1] < .2 else (w[1], a)   # the recogniser starts words a little early
SR = 48000; V = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-vn', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
O = {}
for n, names in CUT.items():
    t = 0; seg = []; src = []; words = []; au = []
    for k in names:
        a, b = P[k]; f0 = round(a * 30); nf = round(b * 30) - f0; a = f0 / 30; T = nf / 30
        x = V[round(a * SR):round((a + T) * SR)].copy(); e = int(.012 * SR); x[:e] *= np.linspace(0, 1, e); x[-e:] *= np.linspace(1, 0, e); au.append(x)
        src += list(range(f0, f0 + nf)); seg.append([k, round(t, 4), round(t + T, 4)])
        for w, p, q in J:
            if a <= (p + q) / 2 < a + T: words.append([w, round(t + max(0, p - a), 3), round(min(t + T, t + q - a), 3)])
        t += T
    O[n] = dict(end=round(t, 4), frames=len(src), src=src, segs=seg, words=words)
    os.makedirs(R + f'video/video-{n}/assets', exist_ok=True); sf.write(R + f'video/video-{n}/assets/voice.wav', np.concatenate(au), SR, subtype='PCM_16')
    print(n, round(t, 2), 's', ' '.join(f'{k}@{a:.2f}' for k, a, b in seg)); print('   ', ' '.join(f'{w}@{a:.2f}' for w, a, b in words))
json.dump(O, open(R + 'tools/remotion/src/pop176/tl.json', 'w'), separators=(',', ':'))
