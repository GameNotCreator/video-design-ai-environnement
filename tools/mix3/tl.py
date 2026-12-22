"""Mixes of the clips of 22/12 (video-169, 170, 171): cut list → timeline, voice track, sound cues.
usage: tl.py   writes tools/remotion/src/mix3/tl.json, video/N/assets/voice.wav, video/N/sound.json, video/N/output/subtitles_*.srt"""
import json, os, subprocess
import numpy as np, soundfile as sf
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); S = R + '/tools/remotion/src/'; SR = 48000; FPS = 30
W = {**json.load(open(S + 'ugc/words.json')), **{k: v['words'] for k, v in json.load(open(S + 'ugc3/timeline.json')).items()}}
CUT = {
 '169': [('toxic', 161, 0, 3.17), ('five', 155, 0, 3.87), ('morning', 156, 4.03, 7.8), ('tuition', 162, 7.23, 10.4), ('truck', 163, 7.03, 9.0), ('access', 155, 4.1, 6.95),
         ('cut', 161, 8.63, 12.3), ('cage', 162, 12.5, 16.07), ('cheat', 157, 16.13, 18.25), ('nego', 156, 13.1, 14.1), ('mine', 155, 16.2, 17.6), ('win', 160, 15.67, 17.4), ('cta', 165, 19.54, 21.13)],
 '170': [('six', 159, 0, 3.8), ('toxic', 161, 0, 3.17), ('morning', 156, 4.03, 7.8), ('dopa', 164, 3.43, 6.6), ('repeat', 159, 4.03, 5.6), ('group', 159, 5.83, 8.2),
         ('same', 159, 9.47, 11.75), ('leo', 159, 11.93, 15.2), ('unbox', 164, 14.3, 15.65), ('hours', 159, 15.33, 17.85), ('best', 161, 16.73, 18.25), ('cta', 159, 17.98, 21.1)],
 '171': [('merde', 153, 0, 2.6), ('plains', 154, 0, 2.65), ('bouffe', 153, 2.6, 4.25), ('ecran', 154, 2.7, 6.4), ('seule', 153, 4.25, 7.95), ('gros', 154, 9.0, 13.2),
         ('craques', 153, 9.8, 13.6), ('reflexe', 154, 15.7, 18.88), ('notif', 153, 13.82, 15.65), ('arrete', 154, 18.9, 20.55), ('aidee', 153, 15.82, 18.88)],
 '184': [('right', 160, 0, 5.73), ('lect', 162, 2.93, 7.03), ('break', 160, 5.78, 10.13), ('pers', 158, 4.93, 6.13), ('lock', 163, 9.03, 14.47), ('unbox', 164, 14.3, 15.65), ('climb', 158, 10.75, 15.52), ('back', 165, 16.83, 19.55), ('spot', 158, 15.73, 18.0), ('cta', 160, 17.38, 19.2)],
 '185': [('pay', 162, 0, 2.93), ('mum', 163, 0, 6.97), ('finals', 156, 0, 3.97), ('exam', 164, 6.7, 9.3), ('sched', 156, 7.87, 12.77), ('cant', 155, 13.7, 16.17), ('future', 162, 16.07, 19.1), ('her', 163, 14.5, 19.57), ('cta', 155, 17.97, 19.73)],
 '186': [('furious', 162, 10.6, 12.15), ('eating', 165, 2.06, 7.42), ('wakes', 161, 3.13, 5.42), ('nothing', 161, 7.09, 8.6), ('access', 155, 4.1, 6.95), ('cage', 162, 12.5, 14.62), ('until', 165, 10.36, 11.84), ('code', 157, 12.98, 15.86), ('unbox', 164, 14.3, 15.66), ('back', 165, 18.02, 19.55), ('cta', 157, 18.25, 21.32)],
 '187': [('win', 158, 20.84, 22.15), ('comp', 166, 6.64, 8.86), ('sess', 158, 6.26, 8.54), ('push', 166, 11.45, 15.6), ('lock', 160, 11.93, 15.55), ('leo', 159, 11.92, 15.2), ('nego', 156, 13.1, 14.1), ('hours', 159, 15.32, 17.85), ('turn', 166, 19.62, 22.42)],
 '188': [('did', 166, 5.47, 6.68), ('apps', 161, 12.53, 15.14), ('cant', 155, 13.7, 16.16), ('sched', 156, 10.28, 12.76), ('same', 159, 9.46, 11.76), ('code', 165, 11.83, 15.2), ('amb', 164, 15.78, 17.46), ('mine', 155, 16.2, 17.62), ('get', 161, 18.23, 20.12)]}
def voice(n):
    d = f'{R}/video/video-{n}/assets/'; f = d + ('voice.wav' if os.path.exists(d + 'voice.wav') else 'voice.m4a')
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-af', 'loudnorm=I=-18:TP=-2:LRA=7', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32)
V = {}; OUT = {}
def ts(x): return f'{int(x // 3600):02d}:{int(x // 60) % 60:02d}:{int(x) % 60:02d},{int(round(x % 1 * 1000)) % 1000:03d}'
for vid, cuts in CUT.items():
    f = 0; segs = []; words = []; au = []
    for name, n, a, b in cuts:
        k = round((b - a) * FPS); t0 = f / FPS; segs.append([name, str(n), f, f + k, round(a * FPS)])
        words += [[w.replace('p\u2588\u2588\u2588', ''), round(p - a + t0, 3), round(min(q - a, k / FPS) + t0, 3), str(n)] for w, p, q in W[str(n)] if p >= a - .06 and p < b - .08]
        V.setdefault(n, voice(n)); m = round(k / FPS * SR); i = round(a * SR); nx = min([p for _, p, _ in W[str(n)] if p >= b - .08] + [b + .2])
        tail = max(0, min(.08, nx - b - .02)); e = round(tail * SR); x = V[n][i:i + m + e].copy(); x = np.pad(x, (0, m + e - len(x))); r = 480; x[:r] *= np.linspace(0, 1, r)
        r = max(e, 1900); x[-r:] *= np.linspace(1, 0, r); au.append((round(f / FPS * SR), x)); f += k
    H = f'{R}/video/video-{vid}'; os.makedirs(H + '/assets', exist_ok=True); os.makedirs(H + '/output', exist_ok=True); y = np.zeros(round((f / FPS + .1) * SR), np.float32); [y.__setitem__(slice(o, o + len(x)), y[o:o + len(x)] + x) for o, x in au]; sf.write(H + '/assets/voice.wav', y, SR, subtype='PCM_16'); OUT[vid] = {'end': f / FPS, 'segs': segs, 'words': words}
    L = [' '.join(w[0] for w in words if s[2] / FPS - .1 <= w[1] < s[3] / FPS - .05) for s in segs]
    open(f"{H}/output/subtitles_{'fr' if vid == '171' else 'en'}.srt", 'w').write('\n'.join(f'{i + 1}\n{ts(s[2] / FPS)} --> {ts(s[3] / FPS)}\n{l}\n' for i, (s, l) in enumerate(zip(segs, L))))
    print(vid, round(f / FPS, 2)); [print(f'  {s[2] / FPS:6.2f} {s[1]} {s[0]:8s} {l}') for s, l in zip(segs, L)]
json.dump(OUT, open(S + 'mix3/tl.json', 'w'))
def A(v, n): return next(s[2] for s in OUT[v]['segs'] if s[0] == n) / FPS
def B(v, n): return next(s[3] for s in OUT[v]['segs'] if s[0] == n) / FPS
def w(v, seg, x): return next(q[1] for q in OUT[v]['words'] if q[1] >= A(v, seg) - .1 and q[0].lower().startswith(x))
TAIL = 3.0; sw = lambda v: [[s[2] / FPS - .06, 'whoosh', .5] for s in OUT[v]['segs'][1:]]
a, b, c = '169', '170', '171'; rip = lambda t, n=9, d=.05, s='lock', g=.55: [[t + i * d, s, g] for i in range(n)]
SND = {
 a: dict(reveal=w(a, 'cut', 'cut'), music=dict(id='client-hyfr', drop=41.16, gain=1.0), sfx=sw(a) + [[0, 'thud', .9], [.05, 'pop', .7], [1.62, 'riser', .5], [w(a, 'five', 'it'), 'ticks', .8], [w(a, 'five', 'again'), 'error', .4], [w(a, 'morning', 'lies'), 'boom', 1.0], [w(a, 'tuition', 'tuition'), 'cash', .8], [w(a, 'tuition', 'dance'), 'pluck', .5],
   [w(a, 'truck', 'truck'), 'hit', .9], [w(a, 'access', 'discipline'), 'pop', .6], [w(a, 'access', 'problem'), 'rip', .7], [w(a, 'access', 'access'), 'stamp', 1.0], [A(a, 'cut') + .6, 'riser', .7], [w(a, 'cut', 'cut'), 'boom', 1.1]] + rip(w(a, 'cut', 'cut') + .05)
   + [[A(a, 'cage') + .5 + i * .22, 'click', .8] for i in range(5)] + [[w(a, 'cage', 'welockin'), 'ding', .5], [w(a, 'cage', 'timer'), 'lock', 1.2], [w(a, 'cheat', 'cheat'), 'stamp', 1.0], [A(a, 'nego') + .1, 'buzz', .4], [w(a, 'mine', 'mine'), 'shine', .5], [w(a, 'win', 'win'), 'thud', 1.0], [w(a, 'cta', 'welockin') - .1, 'pop', .8]]),
 b: dict(reveal=A(b, 'same'), music=dict(id='client-teenage-fever', drop=60.82, gain=1.1), sfx=[[0, 'join', .8], [.25, 'join', .6], [.5, 'join', .5]] + [[s[2] / FPS - .05, 'whoosh', .35] for s in OUT[b]['segs'][1:]] + [[w(b, 'six', 'nobody'), 'error', .35], [w(b, 'toxic', 'toxic'), 'buzz', .35], [w(b, 'morning', 'lies'), 'boom', .9], [w(b, 'dopa', 'dopamine'), 'pop', .8]]
   + [[A(b, 'repeat') + .12 * i, 'pop', .6] for i in range(4)] + [[A(b, 'repeat') + .1, 'ticks', .6], [w(b, 'group', 'welockin') - .1, 'ding', .7], [A(b, 'same') - .9, 'riser', .5], [A(b, 'same'), 'boom', .8]] + rip(w(b, 'same', 'distractions'), 4, .13, 'lock', .9)
   + [[w(b, 'leo', 'quit'), 'leave', 1.0], [w(b, 'leo', 'warned') - .55, 'notif', 1.0], [w(b, 'leo', 'warned') - .3, 'buzz', .4], [w(b, 'unbox', 'no'), 'stamp', .9], [A(b, 'hours') + .1, 'ticks', .7], [w(b, 'hours', 'finished'), 'chime', .8], [w(b, 'best', 'best'), 'pop', .7], [w(b, 'cta', 'app') - .3, 'pop', .8]]),
 c: dict(reveal=w(c, 'seule', 'welockin'), music=dict(id='client-trust-issues', drop=17.16, gain=1.1), sfx=[[s[2] / FPS - .05, 'whoosh', .45] for s in OUT[c]['segs'][1:]] + [[0, 'thud', .9], [.1, 'pop', .7], [w(c, 'merde', 'merde'), 'stamp', .9], [w(c, 'plains', 'temps'), 'tick', .8], [A(c, 'bouffe') + .1, 'chomp', .8], [w(c, 'ecran', 'regard'), 'click', .8], [w(c, 'ecran', 'largement'), 'boom', .9],
   [w(c, 'seule', 'hein'), 'pop', .7], [w(c, 'seule', 'welockin'), 'boom', .8], [w(c, 'seule', 'welockin'), 'ding', .5]] + [[A(c, 'gros') + .5 + i * .22, 'click', .8] for i in range(5)] + [[w(c, 'gros', 'mets'), 'ticks', .6], [w(c, 'craques', 'ben'), 'buzz', .5], [w(c, 'craques', 'rouvrir'), 'lock', 1.3]]
   + [[A(c, 'reflexe') + .35 + i * .42, 'pop', .6] for i in range(6)] + [[w(c, 'notif', 'notif') - .75, 'notif', 1.1], [w(c, 'arrete', 'arr'), 'switch', 1.0], [w(c, 'aidee', 'aid'), 'shine', .6], [w(c, 'aidee', 'checker'), 'pop', .8]])}
d, h = '184', '185'; lk = next(q[1] for q in OUT[h]['words'] if q[0] == 'block')
SND[d] = dict(reveal=w(d, 'lock', 'locked'), music=dict(id='client-cameras', drop=27.52, gain=1.05), sfx=sw(d) + [[0, 'thud', .9], [.05, 'pop', .7], [1.62, 'riser', .5]] + [[w(d, 'right', x) - .15, 'stamp', .7] for x in ('exam', 'grade', 'future')]
  + [[w(d, 'lect', 'tiktok') - .4, 'ticks', .7], [w(d, 'lect', 'lectures'), 'leave', .7], [w(d, 'break', '14th'), 'pop', .8], [w(d, 'break', 'third'), 'ding', .5], [w(d, 'pers', 'personally') - .05, 'hit', .9], [w(d, 'lock', 'locked') - .85, 'riser', .7], [w(d, 'lock', 'locked'), 'boom', 1.1]]
  + rip(w(d, 'lock', 'locked') + .05) + [[w(d, 'lock', 'welockin') - .1, 'ding', .6], [w(d, 'unbox', 'unboxing'), 'stamp', .9]] + [[A(d, 'climb') + .35 + i * .55, 'pop', .6] for i in range(7)] + [[w(d, 'back', 'focus') - .2, 'riser', .4], [w(d, 'back', 'back'), 'shine', .6], [w(d, 'spot', 'top'), 'crowd', .5], [w(d, 'spot', 'changes'), 'thud', 1.0], [w(d, 'cta', 'welockin'), 'pop', .8]])
SND[h] = dict(reveal=lk, music=dict(id='client-marvins-room', drop=28.62, gain=1.15), sfx=sw(h) + [[0, 'thud', .9], [.05, 'pop', .7], [1.62, 'riser', .4], [w(h, 'pay', 'thousands.'), 'cash', .8], [w(h, 'mum', '12-hour'), 'tick12', .7], [w(h, 'mum', 'wasting') - .1, 'whoosh', .5], [w(h, 'mum', 'friday'), 'leave', .8],
  [w(h, 'finals', 'finals'), 'stamp', .7], [w(h, 'finals', 'never'), 'error', .35], [w(h, 'exam', 'real'), 'pop', .8], [w(h, 'sched', 'scheduled'), 'click', .8], [w(h, 'sched', 'welockin') - .1, 'ding', .6], [lk - .85, 'riser', .6], [lk, 'boom', 1.0]]
  + rip(lk + .05) + [[w(h, 'cant', 'open'), 'rip', .7], [w(h, 'cant', 'switch'), 'rip', .7], [w(h, 'cant', 'off'), 'lock', 1.2], [w(h, 'future', 'show'), 'thud', .9], [w(h, 'her', 'paying'), 'shine', .5], [w(h, 'her', 'waste'), 'heart', .9], [w(h, 'cta', 'welockin'), 'pop', .8]])
import sys
SND = {k: q for k, q in SND.items() if len(sys.argv) < 2 or k in sys.argv[1:]}
for v, s in SND.items():
    e = OUT[v]['end']; s['sfx'] = [[round(max(0, q[0]), 3), q[1], q[2]] for q in s['sfx'] + [[e, 'pluck', .8], [e + .3, 'thud', .6]]]
    json.dump({'dur': round(e + TAIL, 4), 'end': e, 'reveal': s['reveal'], 'voice': 'assets/voice.wav', 'out': 'out/mix.wav', 'music': s['music'], 'sfx': s['sfx']}, open(f'{R}/video/video-{v}/sound.json', 'w'), indent=0)
