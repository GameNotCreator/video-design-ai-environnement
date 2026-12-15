"""video-126 timeline: python prep.py  →  data.json (line times, caption chunks, mouth envelope, events, duration).
The voice (Kokoro, voice/*.wav) sets the clock: each line starts after the previous one plus its gap below."""
import os, json, re, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__))
L = json.load(open(os.path.join(HERE, 'lines.json'))); D = json.load(open(os.path.join(HERE, 'voice/dur.json'))); WD = json.load(open(os.path.join(HERE, 'voice/words.json')))
GAP = {'l01': .45, 'l02': .7, 'l03': 1.0, 'l04': .8, 'l05': .45, 'l06': .25, 'l07': .8, 'l08': .55, 'l09': .2, 'l10': .8, 'l11': .45,
       'l12': .7, 'l13': .3, 'l13b': .4, 'l14': .9, 'l15': .45, 'l16': 1.0, 'l17': .5, 'l18': .9}
t = .15; lines = []; caps = []; SR = 24000; FPS = 30
for x in L:
    i = x['id']; lines.append({'id': i, 't': round(t, 3), 'd': D[i], 'text': x.get('sub', x['text'])}); 
    ws = [[w, max(0, a), b] for w, a, b in WD[i]]
    ch = []
    for k, (w, a, b) in enumerate(ws):
        ch.append((w, a, b))
        if len(ch) == 3 or re.search(r'[.,?!]$', w) or k == len(ws) - 1:
            caps.append([round(t + ch[0][1] - .05, 3), round(t + ch[-1][2], 3), ' '.join(c[0] for c in ch)]); ch = []
    t += D[i] + GAP[i]
card = round(t, 3); dur = round(card + 3.0, 3)
for k in range(len(caps)):   # each chunk stays until the next one, or 0.35 s after its last word
    nxt = caps[k + 1][0] if k + 1 < len(caps) else 1e9; caps[k][1] = round(min(nxt, caps[k][1] + .35), 3)
caps[0][0] = 0.0   # the hook is on screen from the first frame
# the mouth: the voice's loudness, 30 values a second
v = np.zeros(int(dur * SR) + SR)
for ln in lines:
    w, sr = sf.read(os.path.join(HERE, 'voice', ln['id'] + '.wav')); w = w if w.ndim == 1 else w.mean(1)
    s = int(ln['t'] * SR); v[s:s + len(w)] += w[:len(v) - s]
hop = SR // FPS; n = int(dur * FPS); env = np.array([np.sqrt(np.mean(v[k * hop:(k + 1) * hop] ** 2)) for k in range(n)])
env = env / (np.percentile(env[env > 1e-4], 95) + 1e-9); env = np.clip(env, 0, 1); env[env < .08] = 0
mouth = [round(float(x), 3) for x in np.convolve(env, [.25, .5, .25], 'same')]
lt = {l['id']: l['t'] for l in lines}
wt = lambda i, word: lt[i] + next(max(0, a) for w, a, b in WD[i] if w.lower().startswith(word))
ev = [{'t': round(l['t'], 3), 'type': 'vo', 'id': l['id']} for l in lines]
ev += [{'t': round(wt('l06', 'swipe'), 3), 'type': 'swipe'}, {'t': round(lt['l08'] - .05, 3), 'type': 'back'}, {'t': round(wt('l12', 'lock'), 3), 'type': 'lock'},
       {'t': round(wt('l14', 'nothing'), 3), 'type': 'tap'}, {'t': round(lt['l16'], 3), 'type': 'drop'}, {'t': card, 'type': 'card'}, {'t': round(card + .25, 3), 'type': 'end'}]
words = {i: [[w, round(lt[i] + max(0, a), 3), round(lt[i] + b, 3)] for w, a, b in WD[i]] for i in lt}
json.dump({'lines': lines, 'caps': caps, 'mouth': mouth, 'ev': sorted(ev, key=lambda e: e['t']), 'card': card, 'dur': dur, 'words': words},
          open(os.path.join(HERE, 'data.json'), 'w'))
print('card', card, 'dur', dur); [print(l['id'], l['t'], l['text']) for l in lines]; print([e for e in ev if e['type'] != 'vo'])
