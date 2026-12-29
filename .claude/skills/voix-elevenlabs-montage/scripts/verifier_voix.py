#!/usr/bin/env python3
"""Vérifie qu'une voix générée dit bien le script, la nettoie et donne l'heure de chaque mot.
usage : verifier_voix.py voix.mp3 lignes.json --langue fr [--modele small] [--pause-max 0.6] [--cible 15-45] [--mots temps.json] [--dossier .]
Écrit voix_propre.wav (début et fin nettoyés, longs silences raccourcis, jamais accélérée) et voix.mots.json [[mot, début, fin], …].
--mots : horodatage déjà connu (elevenlabs_api.py), sinon transcription locale (pip install faster-whisper). Sortie 1 si la voix est à refaire."""
import argparse, difflib, json, os, re, subprocess, sys, unicodedata, wave
import numpy as np
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('v'); a.add_argument('l'); a.add_argument('--langue', required=True); a.add_argument('--modele', default='small'); a.add_argument('--pause-max', type=float, default=.6); a.add_argument('--cible', default='15-45'); a.add_argument('--mots'); a.add_argument('--dossier', default='.'); A = a.parse_args()
R = 48000; p = subprocess.run(['ffmpeg', '-v', 'error', '-i', A.v, '-vn', '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True); x = np.frombuffer(p.stdout, np.float32)
if len(x) < R // 2: sys.exit('✗ voix illisible ou vide : ' + p.stderr.decode()[-200:])
L = json.load(open(A.l, encoding='utf-8')); X, W = [], []
if A.mots: H = json.load(open(A.mots))
else:
    try: from faster_whisper import WhisperModel; w = WhisperModel(A.modele, device='auto', compute_type='int8')
    except ImportError: sys.exit('✗ pip install faster-whisper')
    except Exception as e: sys.exit(f'✗ modèle {A.modele} non téléchargé ({str(e).splitlines()[0][:120]}) : attendre, ou --modele /dossier/local')
    y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', A.v, '-vn', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32); H = [[m.word.strip(), m.start, m.end] for s in w.transcribe(y, language=A.langue, word_timestamps=True, condition_on_previous_text=False)[0] for m in s.words or []]
if not H: sys.exit('✗ aucun mot entendu')
n = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode()); S = [(m, i) for i, l in enumerate(L) for m in l.split() if n(m)]; H = [h for h in H if n(h[0])]; s, h = [n(m) for m, _ in S], [n(m[0]) for m in H]
T = [None] * len(S); faux = 0; O = difflib.SequenceMatcher(None, s, h, autojunk=False).get_opcodes()
for k, i, j, u, v in O:
    if k == 'equal': T[i:j] = [(H[u + q][1], H[u + q][2]) for q in range(j - i)]; continue
    dit, ecrit = ''.join(h[u:v]), ''.join(s[i:j]); voulu, entendu = ' '.join(m for m, _ in S[i:j]), ' '.join(q[0] for q in H[u:v])
    if k == 'replace':   # orthographe différente, même son : on garde le mot du script
        t0, t1 = H[u][1], H[v - 1][2]; c = np.cumsum([0] + [max(1, len(q)) for q in s[i:j]]); T[i:j] = [(t0 + (t1 - t0) * c[q] / c[-1], t0 + (t1 - t0) * c[q + 1] / c[-1]) for q in range(j - i)]; r = difflib.SequenceMatcher(None, dit, ecrit).ratio()
        if r < .6: faux += max(j - i, v - u); W.append(f'à réécouter à {t0:.1f} s : écrit « {voulu} », entendu « {entendu} »')
    elif k == 'delete': faux += j - i; (X if j - i > 1 else W).append(f'mot(s) non entendu(s) : « {voulu} », vers {H[min(u, len(H) - 1)][1]:.1f} s')
    else: faux += v - u; (X if v - u > 2 else W).append(f'mot(s) en trop à {H[u][1]:.1f} s : « {entendu} »')
if faux / len(S) > .08: X.append(f'{faux} mots douteux sur {len(S)} : refaire la voix')
der = 0.
for i, t in enumerate(T): T[i] = t or (der, der + .05); der = T[i][1]
e = np.sqrt(np.convolve(x * x, np.ones(960) / 960, 'same'))[::480]; seuil = max(np.percentile(e, 95) * .03, 1e-4); calme = lambda t: e[min(len(e) - 1, max(0, int(t * 100)))] < seuil
if np.mean(np.abs(x) > .985) > 2e-4: X.append('son saturé : régénérer')
G = []; c0 = max(0, H[0][1] - .06)   # morceaux gardés : on raccourcit au milieu du silence, jamais dans un mot
for q, r in zip(H, H[1:]):
    g0, g1 = q[2], r[1]
    while g0 < g1 and not calme(g0): g0 += .01
    while g1 > g0 and not calme(g1): g1 -= .01
    if g1 - g0 > A.pause_max: G.append((c0, g0 + A.pause_max / 2)); c0 = g1 - A.pause_max / 2
G.append((c0, min(len(x) / R, H[-1][2] + .25))); f = int(.008 * R); Y = np.zeros(0, np.float32); D = []
for u, v in G:
    s_ = x[int(u * R):int(v * R)].copy(); k = min(f, len(s_) // 2); s_[:k] *= np.linspace(0, 1, k); s_[-k:] *= np.linspace(1, 0, k); D.append((u, v, len(Y) / R)); Y = np.concatenate([Y, s_])
def t2(t):
    for u, v, o in D:
        if t <= v: return round(max(t, u) - u + o, 3)
    return round(len(Y) / R, 3)
os.makedirs(A.dossier, exist_ok=True); w = wave.open(os.path.join(A.dossier, 'voix_propre.wav'), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(Y, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
json.dump([[m, t2(t[0]), t2(t[1])] for (m, _), t in zip(S, T)], open(os.path.join(A.dossier, 'voix.mots.json'), 'w', encoding='utf-8'), ensure_ascii=False)
d = len(Y) / R; u, v = map(float, A.cible.split('-')); u <= d <= v or W.append(f'durée {d:.1f} s, cible {A.cible} s : couper ou ajouter une idée dans le texte, ne pas accélérer')
[print('✗ ' + q) for q in X]; [print('! ' + q) for q in W]; print(f"{'À REFAIRE' if X else 'VOIX OK'} : {len(S) - faux}/{len(S)} mots sûrs, {len(x) / R:.1f} s -> {d:.1f} s, {len(G) - 1} silence(s) raccourci(s)"); sys.exit(1 if X else 0)
