#!/usr/bin/env python3
"""Contrôle final d'une vidéo verticale avant de la livrer. Sort 0 si tout passe, 1 sinon.
usage : controle_video.py video.mp4 [--duree 12-60] [--taille 1080x1920] [--max-mo 60] [--muette]"""
import argparse, json, re, subprocess, sys, os
a = argparse.ArgumentParser(); a.add_argument('video'); a.add_argument('--duree', default='5-90'); a.add_argument('--taille', default='1080x1920'); a.add_argument('--max-mo', type=float, default=60); a.add_argument('--muette', action='store_true'); a = a.parse_args()
if not os.path.exists(a.video): sys.exit(f'✗ introuvable : {a.video}')
bad = []
def dit(ok, nom, val, aide=''): print(('✓ ' if ok else '✗ ') + f'{nom} : {val}' + ('' if ok else f'  -> {aide}')); ok or bad.append(nom)
p = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', a.video], capture_output=True, text=True).stdout or '{}')
V = next((s for s in p.get('streams', []) if s['codec_type'] == 'video'), None); A = next((s for s in p.get('streams', []) if s['codec_type'] == 'audio'), None)
if not V: sys.exit('✗ pas de piste vidéo lisible')
D = float(p['format']['duration']); lo, hi = map(float, a.duree.split('-')); n, d = map(int, V['avg_frame_rate'].split('/')); fps = n / max(d, 1); mo = os.path.getsize(a.video) / 1e6
dit(f"{V['width']}x{V['height']}" == a.taille, 'taille', f"{V['width']}x{V['height']}", f'attendu {a.taille}')
dit(lo <= D <= hi, 'durée', f'{D:.2f} s', f'attendu {a.duree} s')
dit(V['codec_name'] == 'h264' and V.get('pix_fmt') == 'yuv420p', 'codec', f"{V['codec_name']} {V.get('pix_fmt')}", 'H.264 yuv420p : -c:v libx264 -pix_fmt yuv420p')
dit(23 <= fps <= 61, 'images par seconde', f'{fps:.2f}', '24 à 60'); dit(mo <= a.max_mo, 'poids', f'{mo:.1f} Mo', f'{a.max_mo} Mo au plus : -crf 21 -maxrate 8M')
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', a.video, '-vf', 'blackdetect=d=0.06:pix_th=0.06:pic_th=0.985,freezedetect=n=-60dB:d=2.5', '-af' if A else '-an', *(['ebur128=peak=true'] if A else []), '-f', 'null', '-'], capture_output=True, text=True).stderr
noirs = [(float(x), float(y)) for x, y in re.findall(r'black_start:([\d.]+) black_end:([\d.]+)', r)]
dit(not noirs, 'images noires', 'aucune' if not noirs else ', '.join(f'{x:.2f}-{y:.2f} s' for x, y in noirs), 'une coupe ou une fin noire : combler ou couper')
fige = [float(x) for x in re.findall(r'freeze_start: ([\d.]+)', r)]; dit(all(x > D - 6 for x in fige), 'image figée', 'aucune' if not fige else ', '.join(f'dès {x:.1f} s' for x in fige), 'plus de 2,5 s sans aucun mouvement avant la fin')
if A:
    s = r[r.rindex('Summary:'):].split(); I = float(s[s.index('I:') + 1]); tp = s[s.index('Peak:') + 1]; tp = float(tp) if tp != '-inf' else -99
    dit(-15.5 <= I <= -12.5, 'volume', f'{I} LUFS', 'viser -14 LUFS : mixer.py'); dit(tp <= -.9, 'crête vraie', f'{tp} dBTP', '-1 dBTP au plus')
    dit(abs(float(A.get('duration', D)) - float(V.get('duration', D))) < .25, 'son et image de même longueur', f"{float(A.get('duration', D)) - float(V.get('duration', D)):+.2f} s", 'écart de plus de 0,25 s')
else: dit(a.muette, 'son', 'aucune piste', 'ajouter le mix, ou --muette si voulu')
print('PASS' if not bad else f'ÉCHEC : {", ".join(bad)}'); sys.exit(bool(bad))
