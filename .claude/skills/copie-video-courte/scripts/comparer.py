#!/usr/bin/env python3
"""Compare la vidéo refaite à l'original : la voix est-elle entière, et chaque plan ressemble-t-il ?
usage : comparer.py ref.mp4 nouvelle.mp4 voix_projet.wav plans_projet.json [--sortie comparaison.jpg]
Voix : corrélation seconde par seconde entre la voix attendue et le son de la nouvelle vidéo. Sortie 1 s'il en manque."""
import argparse, glob, json, os, subprocess, sys, tempfile
import numpy as np
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('ref'); a.add_argument('neuf'); a.add_argument('voix'); a.add_argument('plans'); a.add_argument('--sortie', default='comparaison.jpg'); A = a.parse_args(); R = 16000
def lit(f):
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vn', '-af', 'highpass=f=250,lowpass=f=4000', '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
    return x if len(x) else sys.exit(f'✗ pas de son : {f}')
v, y = lit(A.voix), lit(A.neuf); L = min(len(v), len(y)); m = min(L, 40 * R); N = 1 << int(np.ceil(np.log2(2 * m))); c = np.fft.irfft(np.fft.rfft(y[:m], N) * np.conj(np.fft.rfft(v[:m], N)), N); d = 3 * R; c = np.r_[c[-d:], c[:d]]; dec = int(np.argmax(np.abs(c))) - d; y = y[dec:] if dec >= 0 else np.r_[np.zeros(-dec, np.float32), y]; F = R; ref = np.sqrt(np.mean(v * v)); bad, tot = [], 0
for i in range(0, len(v) - F // 2, F // 2):
    p = v[i:i + F]; e = np.sqrt(np.mean(p * p))
    if e < ref * .35: continue
    tot += 1; q = y[i:i + F]; r = 0 if len(q) < len(p) else abs(float(np.dot(p, q) / (np.linalg.norm(p) * np.linalg.norm(q) + 1e-9)))
    if r < .55: bad.append((i / R, r))
P = json.load(open(A.plans, encoding='utf-8'))['plans']; tmp = tempfile.mkdtemp(); pol = (glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'modele', 'fonts', '*SemiBold*')) or [''])[0]; pf = f"fontfile='{os.path.abspath(pol)}':" if pol else ''; C = []
for k, p in enumerate(P[:40]):
    u, w = p.get('ref', [p['de'], p['a']]); o = f'{tmp}/{k:02}.png'
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{(u + w) / 2:.3f}', '-i', A.ref, '-ss', f"{(p['de'] + p['a']) / 2:.3f}", '-i', A.neuf, '-filter_complex', f"[0:v]scale=200:356,setsar=1[a];[1:v]scale=200:356,setsar=1[b];[a][b]vstack,drawtext={pf}text='{p['n']}':x=6:y=6:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.7:boxborderw=5", '-frames:v', '1', o], capture_output=True, text=True); os.path.exists(o) and C.append(o)
if C: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '1', '-pattern_type', 'glob', '-i', f'{tmp}/*.png', '-vf', f'tile={min(8, len(C))}x{-(-len(C) // 8)}:padding=6', '-frames:v', '1', '-q:v', '3', A.sortie], check=True); print(f'→ {A.sortie} : {len(C)} plans, original en haut, nouvelle version en bas')
print(f'voix : {tot - len(bad)}/{tot} fenêtres retrouvées, décalage {dec / R * 1000:+.0f} ms')
if abs(dec) > .06 * R: print('✗ la voix est décalée : elle ne tombe plus sur les images'); bad.append((0, 0))
for t, r in bad[:12]: print(f'✗ voix absente ou couverte vers {t:.1f} s (ressemblance {r:.2f})')
print('PASS' if not bad else 'ÉCHEC : la voix n’est pas gardée entièrement'); sys.exit(1 if bad else 0)
