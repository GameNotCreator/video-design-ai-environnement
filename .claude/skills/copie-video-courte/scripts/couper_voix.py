#!/usr/bin/env python3
"""Enlève des passages d'une voix (concurrent, nom, appel à l'action) sans la réécrire, et recale les mots et les plans.
usage : couper_voix.py voix.wav mots.json dossier [--enlever "mots exacts" | --enlever 12.3-15.1]… [--plans plans.json] [--pause 0.25]
Sans --enlever : la voix est gardée entière (le cas normal). Écrit voix_projet.wav, mots_projet.json, plans_projet.json et coupes_faites.json.
Coupe dans les silences, fondu de 40 ms, vitesse et hauteur jamais touchées."""
import argparse, json, os, re, subprocess, sys, unicodedata, wave
import numpy as np
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('v'); a.add_argument('m'); a.add_argument('d'); a.add_argument('--enlever', action='append', default=[]); a.add_argument('--plans'); a.add_argument('--pause', type=float, default=.25); A = a.parse_args(); os.makedirs(A.d, exist_ok=True); R = 48000
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', A.v, '-vn', '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32); D = len(x) / R
if D < .5: sys.exit('✗ voix illisible')
M = json.load(open(A.m, encoding='utf-8')); n = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode()); K = [n(m[0]) for m in M]; Z = []
for e in A.enlever:
    if g := re.fullmatch(r'\s*([\d.]+)\s*-\s*([\d.]+)\s*', e): Z.append([float(g[1]), float(g[2])]); continue
    q = [n(w) for w in e.split() if n(w)]; T = [i for i in range(len(K) - len(q) + 1) if q and K[i:i + len(q)] == q]
    if not T: sys.exit(f'✗ passage introuvable : « {e} ». Mots exacts de mots.json, ou heures 12.3-15.1')
    if len(T) > 1: sys.exit(f"✗ « {e} » est dit {len(T)} fois ({', '.join(f'{M[i][1]:.1f} s' for i in T)}) : donner les heures")
    Z.append([M[T[0]][1], M[T[0] + len(q) - 1][2]])
en = np.sqrt(np.convolve(x * x, np.ones(960) / 960, 'same'))[::480]; creux = lambda u, v: u if v - u < .02 else (int(u * 100) + int(np.argmin(en[int(u * 100):max(int(u * 100) + 1, int(v * 100))]))) / 100; G, c = [], 0.; dedans = lambda m: any(z[0] - .02 <= (m[1] + m[2]) / 2 <= z[1] + .02 for z in Z)
for z in sorted(Z):
    av = max([m[2] for m in M if m[2] <= z[0] + .03] + [0]); ap = min([m[1] for m in M if m[1] >= z[1] - .03] + [D]); u = min(creux(av, max(av, z[0])) , av + A.pause / 2) if av else 0; v = max(creux(min(ap, z[1]), ap), ap - A.pause / 2) if ap < D else D
    if u > c + .05: G.append([c, u])
    c = max(c, v)
if D > c + .05: G.append([c, D])
if not G: sys.exit('✗ tout serait enlevé')
f = int(.04 * R); Y = np.zeros(0, np.float32); S = []
for u, v in G:
    s = x[int(u * R):int(v * R)].copy(); k = min(f, len(s) // 3, len(Y)); r = np.linspace(0, np.pi / 2, k); o = len(Y) - k
    if k: s[:k] = s[:k] * np.sin(r) + Y[-k:] * np.cos(r); Y = Y[:-k]
    S.append([round(u, 3), round(v, 3), round(o / R, 3)]); Y = np.concatenate([Y, s])
def t2(t):
    for u, v, o in S:
        if t <= v: return round(o + max(t, u) - u, 3)
    return round(len(Y) / R, 3)
w = wave.open(os.path.join(A.d, 'voix_projet.wav'), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(Y, -1, 1) * 32767).astype('<i2').tobytes()); w.close(); J = lambda o, f: json.dump(o, open(os.path.join(A.d, f), 'w', encoding='utf-8'), ensure_ascii=False)
N = [[m[0], t2(m[1]), t2(m[2])] for m in M if not dedans(m)]; J(N, 'mots_projet.json'); J(S, 'coupes_faites.json')
if A.plans:
    p = json.load(open(A.plans, encoding='utf-8')); p['plans'] = [{**q, 'ref': [q['de'], q['a']], 'de': t2(q['de']), 'a': t2(q['a'])} for q in p['plans'] if t2(q['a']) - t2(q['de']) > .15]; [q.__setitem__('n', i) for i, q in enumerate(p['plans'], 1)]; p['duree'] = round(len(Y) / R, 3); p['temps_forts'] = [t2(t) for t in p.get('temps_forts', []) if any(u <= t <= v for u, v, _ in S)]; J(p, 'plans_projet.json')
for m in M: dedans(m) and print('  enlevé :', m[0], f'({m[1]:.1f} s)')
print(f"✓ voix_projet.wav : {len(N)}/{len(M)} mots gardés, {D:.1f} s -> {len(Y) / R:.1f} s" + ('' if Z else ' (voix entière)'))
