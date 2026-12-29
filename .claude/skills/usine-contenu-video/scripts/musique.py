#!/usr/bin/env python3
"""Mesure les morceaux et choisit celui d'une vidéo. Dépend de numpy et ffmpeg.
  musique.py analyser dossier/ --catalogue musiques.csv        ajoute ou met à jour : durée, BPM, moments forts (s)
  musique.py choisir --catalogue musiques.csv --revelation 10 --duree 24 [--humeur tendu] [--usage organique|pub]
  musique.py utilisee --catalogue musiques.csv --fichier piste.mp3 --video id_v1
Les colonnes humeur, droits et utilisee_dans se remplissent à la main (droits : libre, licence, plateforme, inconnu)."""
import argparse, csv, glob, os, subprocess, sys
import numpy as np
COL = ['fichier', 'titre', 'duree_s', 'bpm', 'moments_forts_s', 'humeur', 'droits', 'source', 'utilisee_dans']; SR = 22050
def lire(p): return list(csv.DictReader(open(p, encoding='utf-8'))) if os.path.exists(p) else []
def ecrire(p, L):
    with open(p, 'w', newline='', encoding='utf-8') as f: w = csv.DictWriter(f, COL); w.writeheader(); w.writerows([{c: l.get(c, '') for c in COL} for l in L])
def mesure(f):
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32); h = 512; n = len(x) // h - 2
    if n < 200: sys.exit(f'✗ {f} : trop court pour être mesuré')
    w = np.hanning(1024); prev = None; flux = np.zeros(n)
    for i in range(n): m = np.log1p(np.abs(np.fft.rfft(x[i * h:i * h + 1024] * w)) / 512); flux[i] = np.maximum(0, m - prev).sum() if prev is not None else 0; prev = m
    f0 = flux[:int(90 * SR / h)]; f0 = f0 - f0.mean(); ac = np.fft.irfft(np.abs(np.fft.rfft(f0, 2 * len(f0))) ** 2)[:len(f0)]; lag = np.arange(len(ac)) * h / SR; bpms = 60 / np.maximum(lag, 1e-6); ok = (bpms > 60) & (bpms < 190); poids = np.exp(-.5 * (np.log2(np.maximum(bpms, 1) / 105) / 1.4) ** 2); bpm = bpms[ok][np.argmax((ac * poids)[ok])]
    # moment fort = plus grande hausse d'énergie entre les 2 s d'avant et les 2 s d'après
    e = np.array([np.sqrt(np.mean(x[i:i + SR // 4] ** 2) + 1e-10) for i in range(0, len(x) - SR // 4, SR // 4)]); db = 20 * np.log10(e); s = np.array([db[i:i + 8].mean() - db[max(0, i - 8):i].mean() if 8 <= i < len(db) - 8 else -99 for i in range(len(db))]); D = []
    for i in np.argsort(s)[::-1]:
        if s[i] < 2 or len(D) == 3: break
        if all(abs(i / 4 - d) > 6 for d in D):
            z = flux[int((i / 4 - .6) * SR / h):int((i / 4 + .6) * SR / h)]; D.append(round(float(i / 4 - .6 + np.argmax(z) * h / SR), 2) if len(z) else i / 4)
    return round(len(x) / SR, 1), round(float(bpm), 1), D
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('action', choices=['analyser', 'choisir', 'utilisee']); a.add_argument('dossier', nargs='?'); a.add_argument('--catalogue', default='musiques.csv'); a.add_argument('--revelation', type=float); a.add_argument('--duree', type=float, default=24); a.add_argument('--humeur'); a.add_argument('--usage', default='organique', choices=['organique', 'pub']); a.add_argument('--fichier'); a.add_argument('--video'); a = a.parse_args(); L = lire(a.catalogue)
if a.action == 'analyser':
    F = sorted(f for e in ('mp3', 'wav', 'm4a', 'flac') for f in glob.glob(os.path.join(a.dossier or '.', '*.' + e)))
    for f in F:
        d, b, m = mesure(f); n = os.path.basename(f); l = next((l for l in L if l['fichier'] == n), None)
        if l is None: l = dict(fichier=n, titre=os.path.splitext(n)[0], droits='inconnu'); L.append(l)
        l.update(duree_s=d, bpm=b, moments_forts_s=' '.join(map(str, m))); print(f'{n[:50]:50} {d:6} s  {b:5} BPM  moments forts : {m or "aucun net"}')
    ecrire(a.catalogue, L); print(f'{len(F)} morceaux dans {a.catalogue}. Compléter humeur et droits.')
elif a.action == 'utilisee':
    l = next((l for l in L if l['fichier'] == a.fichier), None) or sys.exit('✗ morceau absent du catalogue'); l['utilisee_dans'] = (l['utilisee_dans'] + ' ' + a.video).strip(); ecrire(a.catalogue, L)
else:
    if not L: sys.exit('✗ catalogue vide : lancer analyser'); 
    bons = {'organique': ('libre', 'licence', 'plateforme'), 'pub': ('libre', 'licence')}[a.usage]; O = []; derniers = sorted((l['utilisee_dans'].split() or [''])[-1] for l in L)[-2:]
    for l in L:
        if l['droits'] not in bons: continue
        m = [float(v) for v in l['moments_forts_s'].split()]; m = [v for v in m if a.revelation is None or (v >= a.revelation * .5 and v + a.duree - a.revelation <= float(l['duree_s']))]
        if a.revelation is not None and not m: continue
        O.append((-(a.humeur is not None and a.humeur.lower() in l['humeur'].lower()), len(l['utilisee_dans'].split()), l, m))
    O.sort(key=lambda o: o[:2])
    if not O: sys.exit(f'✗ aucun morceau utilisable en {a.usage} (droits {"/".join(bons)}, moment fort bien placé). Faire sans musique, ou en ajouter un.')
    for _, n, l, m in O[:3]: print(f"{l['fichier']} | {l['bpm']} BPM | {l['humeur'] or 'humeur ?'} | droits {l['droits']} | déjà utilisé {n} fois" + (f" | drop {m[0]} s sur l'image à {a.revelation} s : partir de {max(0, m[0] - a.revelation):.2f} s" if m and a.revelation is not None else ''))
