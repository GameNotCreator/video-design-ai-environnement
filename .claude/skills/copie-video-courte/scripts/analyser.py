#!/usr/bin/env python3
"""Regarde une vidéo plan par plan, puis image par image.
usage : analyser.py dossier [--seuil 0.25] [--mots mots.json]         → plans.json, decoupage.md, planche_*.jpg (début, milieu, fin de chaque plan)
        analyser.py dossier --images 3.2-4.4 [--pas 1]                → images_3.2-4.4_*.jpg : chaque image de ce passage, avec son heure
dossier : celui de telecharger.sh (ref.mp4, ref.wav)."""
import argparse, glob, json, os, re, subprocess, sys
import numpy as np
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('d'); a.add_argument('--seuil', type=float, default=.25); a.add_argument('--mots'); a.add_argument('--images'); a.add_argument('--pas', type=int, default=1); A = a.parse_args(); V = os.path.join(A.d, 'ref.mp4')
q = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,avg_frame_rate:format=duration', '-of', 'default=nw=1:nk=1', V], capture_output=True, text=True).stdout.split()
if len(q) < 4: sys.exit(f'✗ {V} illisible : lancer telecharger.sh d’abord')
W, H = int(q[0]), int(q[1]); u, v = q[2].split('/'); ips = int(u) / int(v); D = float(q[3]); POL = next(iter(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'modele', 'fonts', '*SemiBold*.ttf'))), ''); POL = f"fontfile='{os.path.abspath(POL)}':" if POL else ''
def planche(sel, sortie, col, lar):   # sel = numéros d'images
    ex = '+'.join(f'eq(n,{n})' for n in sel); lig = -(-len(sel) // col)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-vf', f"select='{ex}',scale={lar}:-2,drawtext={POL}text='%{{pts\\:hms}}':x=6:y=6:fontsize={lar // 11}:fontcolor=white:box=1:boxcolor=black@0.7:boxborderw=5,tile={col}x{lig}:padding=4", '-fps_mode', 'passthrough', '-frames:v', '1', '-q:v', '3', sortie], check=True); print('→', sortie)
if A.images:
    x, y = map(float, A.images.split('-')); N = list(range(max(0, int(x * ips)), min(int(D * ips), int(y * ips) + 1), A.pas))
    if not N: sys.exit('✗ passage vide')
    if len(N) > 120: sys.exit(f'✗ {len(N)} images : passage plus court, ou --pas {-(-len(N) // 120)}')
    for k in range(0, len(N), 24): planche(N[k:k + 24], os.path.join(A.d, f'images_{A.images}_{k // 24 + 1}.jpg'), 8, 216)
    sys.exit()
w, h = 90, 160; F = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', V, '-vf', f'scale={w}:{h}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout, np.uint8).reshape(-1, h, w, 3); n = len(F)
hist = np.stack([np.concatenate([np.bincount(f[..., c].ravel() >> 4, minlength=16) for c in range(3)]) for f in F]).astype(float); hist /= hist.sum(1, keepdims=True)
dif = np.r_[0, np.abs(np.diff(hist, axis=0)).sum(1) / 2]; pix = np.r_[0, [np.abs(F[i].astype(int) - F[i - 1]).mean() / 255 for i in range(1, n)]]; lum = F.reshape(n, -1).mean(1) / 255; rel = np.r_[0, pix[1:] / (lum[1:] + lum[:-1] + .02)]; s = np.maximum(np.maximum(dif, pix * 2.5), rel)   # rel : coupes sur fond noir
C = [0] + [i for i in range(2, n - 2) if s[i] > A.seuil and s[i] == s[max(0, i - 3):i + 4].max() and s[i] > 3 * np.median(s[max(0, i - 12):i + 13])]; C = [c for k, c in enumerate(C) if k == 0 or c - C[k - 1] > .2 * ips]; bornes = C + [n]; long_ = []
M = json.load(open(A.mots or os.path.join(A.d, 'mots.json'), encoding='utf-8')) if os.path.exists(A.mots or os.path.join(A.d, 'mots.json')) else []
for b, c in zip(bornes, bornes[1:]):   # plan-séquence : on le découpe aux silences pour pouvoir le décrire
    if c - b > 6 * ips and M:
        der = b
        for m, m2 in zip(M, M[1:]):
            t = int((m[2] + m2[1]) / 2 * ips)
            if der + 2.5 * ips < t < c - 1.5 * ips and (m2[1] - m[2] > .25 or re.search(r'[.!?]$', m[0]) or t - der > 5 * ips): long_.append(t); der = t
bornes = sorted(set(bornes + long_))
P = [dict(coupe=b not in long_, n=k + 1, de=round(b / ips, 3), a=round(c / ips, 3), images=[b, c - 1], dit=' '.join(m[0] for m in M if b / ips <= (m[1] + m[2]) / 2 < c / ips), mouvement=round(float(pix[b + 1:c].mean()) * 100, 2) if c - b > 1 else 0) for k, (b, c) in enumerate(zip(bornes, bornes[1:]))]
wav = os.path.join(A.d, 'ref.wav'); forts = []
if os.path.exists(wav):
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-ac', '1', '-ar', '22050', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32); fr = np.lib.stride_tricks.sliding_window_view(x, 1024)[::220] * np.hanning(1024); S = np.log1p(np.abs(np.fft.rfft(fr)) * 10); fl = np.r_[0, np.maximum(0, np.diff(S, axis=0)).sum(1)]
    for i in np.argsort(-fl):
        if all(abs(i - j) > 35 for j in forts): forts.append(int(i))
        if len(forts) >= 16: break
    forts = sorted(round(i * .01, 2) for i in forts)
json.dump(dict(largeur=W, hauteur=H, ips=round(ips, 3), duree=D, plans=P, temps_forts=forts), open(os.path.join(A.d, 'plans.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
T = [f'# Découpage ({D:.1f} s, {len(C)} plans, {len(P)} moments, {W}x{H}, {ips:.2f} images/s)', '', 'Remplir les colonnes vides en regardant les planches. Une ligne par plan ; `--images a-b` quand un geste ou une transition n’est pas clair.', '', '| # | De | À | Durée | Ce qu’on entend | Cadre | Action (début → fin) | Texte à l’écran | Son |', '|---|---:|---:|---:|---|---|---|---|---|'] + [f"| {p['n']}{'' if p['coupe'] else ' ↳'} | {p['de']:.2f} | {p['a']:.2f} | {p['a'] - p['de']:.2f} | {p['dit']} | | | | |" for p in P] + ['', f"Temps forts du son : {', '.join(map(str, forts))}", '', f"Rythme : {len(C)} vrai(s) plan(s), un toutes les {D / len(C):.1f} s. ↳ = même plan, moment suivant.", '']
f = os.path.join(A.d, 'decoupage.md'); neuf = not os.path.exists(f) or '--ecraser' in sys.argv; open(f if neuf else f + '.nouveau', 'w', encoding='utf-8').write('\n'.join(T)); print(f"{len(C)} plans, {len(P)} moments -> plans.json, {f if neuf else f + '.nouveau (decoupage.md existe déjà, non écrasé)'}")
sel = [i for p in P for i in ((p['images'][0],) if p['coupe'] else ()) + (sum(p['images']) // 2, p['images'][1])]
for k in range(0, len(sel), 24): t = sorted(set(sel[k:k + 24])); planche(t, os.path.join(A.d, f'planche_{k // 24 + 1}.jpg'), 6, 240)
