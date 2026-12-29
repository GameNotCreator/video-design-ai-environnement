#!/usr/bin/env python3
"""Mots horodatés d'un rush ou d'une voix (faster-whisper, hors ligne après le premier téléchargement).
usage : transcrire.py clip.mp4 mots.json [--langue fr] [--modele small]        installer : pip install faster-whisper
mots.json = [[mot, début, fin], …] en secondes. Relancer sur la voix COUPÉE : les coupes et les clips générés avalent des mots."""
import argparse, json, subprocess, sys
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('clip'); a.add_argument('sortie'); a.add_argument('--langue'); a.add_argument('--modele', default='small'); a = a.parse_args()
try: import numpy as np; from faster_whisper import WhisperModel
except ImportError: sys.exit('✗ faster-whisper absent : pip install faster-whisper')
p = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.clip, '-vn', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True)
if not p.stdout: sys.exit('✗ pas de son lisible : ' + p.stderr.decode()[-200:])
try: W = WhisperModel(a.modele, device='auto', compute_type='int8')
except Exception as e: sys.exit(f'✗ modèle « {a.modele} » introuvable : {str(e).splitlines()[0][:160]}\n  Réseau bloqué ou limité (429) : attendre et relancer, ou donner --modele /dossier/du/modele déjà téléchargé.')
S, i = W.transcribe(np.frombuffer(p.stdout, np.float32), language=a.langue, word_timestamps=True, vad_filter=False, condition_on_previous_text=False)
M = [[w.word.strip(), round(w.start, 3), round(w.end, 3), round(w.probability, 2)] for s in S for w in s.words or []]
json.dump([m[:3] for m in M], open(a.sortie, 'w'), ensure_ascii=False)
print(f'{i.language}, {len(M)} mots, {i.duration:.1f} s -> {a.sortie}\n' + ' '.join(m[0] for m in M)); d = [f'{m[0]}@{m[1]:.1f}s' for m in M if m[3] < .45]
if d: print('! à réécouter (peu sûrs) : ' + ', '.join(d))
