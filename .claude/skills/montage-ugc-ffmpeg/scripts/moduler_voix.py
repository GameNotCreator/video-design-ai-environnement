#!/usr/bin/env python3
"""Module une voix sans changer sa durée : la bouche reste calée.
usage : moduler_voix.py entree.(mp4|wav) sortie.wav [--ton -2.5] [--timbre -2.5] [--reglage naturel|chaleureux|clair|telephone|radio] [--anonyme]
--ton : hauteur en demi-tons ; --timbre : taille apparente de la personne (formants). Les bouger ENSEMBLE donne quelqu'un d'autre ;
le ton seul donne un effet. Crédible jusqu'à ±3, audible au-delà de ±5. --anonyme : décalage fixe et marqué, pour protéger quelqu'un."""
import argparse, os, subprocess, sys
import numpy as np
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('e'); a.add_argument('s'); a.add_argument('--ton', type=float, default=0); a.add_argument('--timbre', type=float); a.add_argument('--reglage', default='naturel', choices=['naturel', 'chaleureux', 'clair', 'telephone', 'radio', 'brut']); a.add_argument('--anonyme', action='store_true'); a = a.parse_args(); SR = 48000
if a.anonyme: a.ton, a.timbre = -4.5, -3.5
if a.timbre is None: a.timbre = a.ton
if max(abs(a.ton), abs(a.timbre)) > 12: sys.exit('✗ 12 demi-tons au plus')
F = subprocess.run(['ffmpeg', '-hide_banner', '-filters'], capture_output=True, text=True).stdout
def af(x, f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f, '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32)
p = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.e, '-vn', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True); x = np.frombuffer(p.stdout, np.float32); n = len(x)
if not n: sys.exit('✗ pas de son lisible : ' + p.stderr.decode()[-200:])
if a.timbre:   # tout déplacer (ton + formants) par rééchantillonnage, durée rétablie
    r = 2 ** (a.timbre / 12); x = af(x, f'asetrate={round(SR * r)},aresample={SR},' + ('rubberband=tempo={:.6f}'.format(1 / r) if ' rubberband ' in F else 'atempo={:.6f}'.format(1 / r)))
if abs(a.ton - a.timbre) > .05:   # puis le ton seul, formants gardés
    if ' rubberband ' not in F: sys.exit('✗ ton et timbre différents : il faut un ffmpeg avec rubberband')
    x = af(x, 'rubberband=pitch={:.6f}:formant=preserved'.format(2 ** ((a.ton - a.timbre) / 12)))
R = dict(naturel='highpass=f=80,equalizer=f=280:t=q:w=1:g=-2,equalizer=f=3600:t=q:w=1.1:g=2,acompressor=threshold=-20dB:ratio=3:attack=6:release=90', chaleureux='highpass=f=70,equalizer=f=180:t=q:w=1:g=2.5,equalizer=f=3000:t=q:w=1:g=1,acompressor=threshold=-22dB:ratio=3:attack=8:release=120', clair='highpass=f=110,equalizer=f=300:t=q:w=1:g=-3,equalizer=f=4500:t=q:w=1:g=3.5,acompressor=threshold=-20dB:ratio=3', telephone='highpass=f=350,lowpass=f=3200,acompressor=threshold=-24dB:ratio=6,volume=1.5', radio='highpass=f=100,equalizer=f=150:t=q:w=1:g=3,equalizer=f=5000:t=q:w=1:g=3,acompressor=threshold=-26dB:ratio=6:attack=3:release=60', brut='anull')[a.reglage]
x = af(x, R)
# recaler : le traitement peut décaler de quelques ms, on compare les enveloppes au départ
y0 = np.abs(np.frombuffer(p.stdout, np.float32)); h = SR // 1000; e0, e1 = [np.convolve(np.abs(v)[:len(v) // h * h].reshape(-1, h).mean(1), np.ones(12) / 12, 'same') for v in (y0, x)]; m = min(len(e0), len(e1), 60000); e0, e1 = e0[:m] - e0[:m].mean(), e1[:m] - e1[:m].mean()
c = [float((e0[max(0, -d):m - max(0, d)] * e1[max(0, d):m - max(0, -d)]).sum()) for d in range(-120, 121)]; d = int(np.argmax(c)) - 120; k = d * h; x = x[k:] if k > 0 else np.concatenate([np.zeros(-k, np.float32), x]); x = np.pad(x[:n], (0, max(0, n - len(x))))
pic = np.abs(x).max(); x = x * min(1, .89 / pic) if pic else x
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', a.s], input=x.astype(np.float32).tobytes(), check=True); print(f'✓ {a.s} : {n / SR:.2f} s, ton {a.ton:+.1f}, timbre {a.timbre:+.1f}, réglage {a.reglage}, recalé de {d} ms')
