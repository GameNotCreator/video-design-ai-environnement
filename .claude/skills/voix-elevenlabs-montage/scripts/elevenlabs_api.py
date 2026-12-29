#!/usr/bin/env python3
"""Voix ElevenLabs par l'API officielle, avec l'heure de chaque mot. À utiliser si le navigateur n'est pas disponible ou pour un gros volume.
usage : elevenlabs_api.py a_coller.txt voix.mp3 --voix ID_DE_LA_VOIX [--modele eleven_multilingual_v2] [--stabilite 0.5] [--similarite 0.75] --oui
La clé se lit dans ELEVENLABS_API_KEY (jamais en argument, jamais dans un fichier du projet). Sans --oui : affiche le coût en signes et n'envoie rien.
Écrit voix.mp3 et voix.temps.json (à donner à verifier_voix.py --mots)."""
import argparse, base64, json, os, sys, urllib.error, urllib.parse, urllib.request
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('t'); a.add_argument('s'); a.add_argument('--voix', required=True); a.add_argument('--modele', default='eleven_multilingual_v2'); a.add_argument('--stabilite', type=float); a.add_argument('--similarite', type=float); a.add_argument('--oui', action='store_true'); A = a.parse_args()
T = open(A.t, encoding='utf-8').read().strip(); print(f'{len(T)} signes, voix {A.voix}, modèle {A.modele}')
if not A.oui: sys.exit('Rien envoyé. Après accord sur la dépense de crédits : ajouter --oui')
k = os.environ.get('ELEVENLABS_API_KEY') or sys.exit('✗ ELEVENLABS_API_KEY absente'); u = os.environ.get('ELEVENLABS_URL', 'https://api.elevenlabs.io'); B = dict(text=T, model_id=A.modele); V = {n: v for n, v in (('stability', A.stabilite), ('similarity_boost', A.similarite)) if v is not None}
if V: B['voice_settings'] = V
try: r = json.load(urllib.request.urlopen(urllib.request.Request(f'{u}/v1/text-to-speech/{urllib.parse.quote(A.voix, safe="")}/with-timestamps?output_format=mp3_44100_128', json.dumps(B).encode(), {'xi-api-key': k, 'Content-Type': 'application/json'}), timeout=180))
except urllib.error.HTTPError as e: sys.exit(f'✗ {e.code} : ' + e.read().decode(errors='replace')[:300] + {401: '\n  clé refusée', 402: '\n  crédits ou offre insuffisants : le dire au client, ne rien acheter', 429: '\n  trop de demandes : attendre'}.get(e.code, ''))
except urllib.error.URLError as e: sys.exit(f'✗ réseau : {e.reason}')
open(A.s, 'wb').write(base64.b64decode(r['audio_base64'])); al = r.get('alignment') or {}; M, m = [], None
for c, s, e in zip(al.get('characters', []), al.get('character_start_times_seconds', []), al.get('character_end_times_seconds', [])):
    if c.isspace(): m = None
    elif m is None: m = [c, s, e]; M.append(m)
    else: m[0] += c; m[2] = e
J = os.path.splitext(A.s)[0] + '.temps.json'; json.dump(M, open(J, 'w', encoding='utf-8'), ensure_ascii=False); print(f'✓ {A.s}, {len(M)} mots -> {J}')
