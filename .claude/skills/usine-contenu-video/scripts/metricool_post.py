#!/usr/bin/env python3
"""Prépare l'appel createScheduledPost de Metricool pour une version ACCEPTÉE. N'envoie rien : affiche `date` et `info` à passer au connecteur.
usage : metricool_post.py donnees/ <id> <version> [--ia] [--titre-youtube "…"] [--couverture-ms 1200] [--sans-reseau]
--ia : image, visage ou voix générés -> étiquette « contenu IA » sur chaque réseau qui la propose."""
import argparse, csv, json, os, re, sys, urllib.request
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('donnees'); a.add_argument('id'); a.add_argument('version'); a.add_argument('--ia', action='store_true'); a.add_argument('--titre-youtube'); a.add_argument('--couverture-ms', type=int); a.add_argument('--sans-reseau', action='store_true', help='ne pas tester les liens'); a = a.parse_args()
C = json.load(open(os.path.join(a.donnees, 'config.json'), encoding='utf-8')); p = next((p for p in csv.DictReader(open(os.path.join(a.donnees, 'posts.csv'), encoding='utf-8')) if (p['id'], p['version']) == (a.id, a.version)), None) or sys.exit(f'✗ {a.id} {a.version} absent de posts.csv'); E = []
if p['statut'] != 'valide' or not p['valide_par'] or not p['valide_le']: E.append(f"statut « {p['statut']} » : il faut l'accord écrit du responsable pour CETTE version (statut valide, valide_par, valide_le)")
elif C.get('approbateurs') and p['valide_par'] not in C['approbateurs']: E.append(f"« {p['valide_par']} » n'est pas un approbateur")
if p['id_planif']: E.append(f"déjà programmé ({p['id_planif']}) : modifier ce post, ne pas en créer un second")
tz = ZoneInfo(C['fuseau']); d = datetime.fromisoformat(p['date_heure']) if p['date_heure'] else sys.exit('✗ pas de date_heure'); d = d if d.tzinfo else d.replace(tzinfo=tz)
if d < datetime.now(tz) + timedelta(minutes=5): E.append(f'{d:%d/%m/%Y %H:%M} est passé ou trop proche')
M = p['media'].split(); V = [m for m in M if re.search(r'\.(mp4|mov)(\?|$)', m, re.I)]; I = [m for m in M if m not in V]; R = [r for r in p['reseaux'].split(';') if r]; T = p['legende'].strip()
if not M: E.append('aucun média')
if V and (I or len(V) > 1): E.append('une seule vidéo, ou seulement des images')
for m in M:
    if not m.startswith('https://'): E.append(f'lien public https attendu : {m}'); continue
    if 'raw.githubusercontent.com' in m and not re.search(r'githubusercontent\.com/[^/]+/[^/]+/[0-9a-f]{40}/', m): E.append(f'lien GitHub non figé : remplacer la branche par le commit complet, sinon le fichier peut changer avant la publication ({m[-50:]})')
    if not a.sans_reseau:
        try:
            with urllib.request.urlopen(urllib.request.Request(m, headers={'Range': 'bytes=0-0', 'User-Agent': 'curl/8'}), timeout=30) as r: r.status in (200, 206) or E.append(f'{r.status} sur {m}')
        except Exception as e: E.append(f'lien inaccessible ({e}) : {m[-60:]}')
if 'tiktok' in R and any(re.search(r'\.png(\?|$)', m, re.I) for m in I): E.append('TikTok refuse les PNG en diaporama : exporter en JPEG')
if 'youtube' in R and not V: E.append('YouTube demande une vidéo')
if len(T) > 2200: E.append('légende de plus de 2200 caractères')
info = dict(autoPublish=True, draft=False, text=T, media=M, mediaAltText=[], providers=[{'network': r} for r in R], publicationDate=dict(dateTime=d.astimezone(tz).strftime('%Y-%m-%dT%H:%M:%S'), timezone=C['fuseau']), shortener=False, firstCommentText='')
if a.couverture_ms is not None and V: info['videoCoverMilliseconds'] = a.couverture_ms
if 'tiktok' in R: info['tiktokData'] = dict(title=(p['titre'] or T)[:90], privacyOption='PUBLIC_TO_EVERYONE', disableComment=False, disableDuet=True, disableStitch=True, commercialContentOwnBrand=True, commercialContentThirdParty=False, **(dict(isAigc=a.ia) if V else dict(autoAddMusic=True, photoCoverIndex=0)))
if 'instagram' in R: info['instagramData'] = dict(type='REEL' if V else 'POST', isAiGenerated=a.ia, **(dict(showReelOnFeed=True) if V else {}))
if 'facebook' in R: info['facebookData'] = dict(type='REEL' if V else 'POST')
if 'youtube' in R: info['youtubeData'] = dict(title=(a.titre_youtube or p['titre'])[:100], type='short', privacy='public', madeForKids=False, isAiGeneratedContent=a.ia, tags=[t[1:] for t in re.findall(r'(?<!\w)#\w+', T)][:5])
for r in R:
    if r not in ('tiktok', 'instagram', 'facebook', 'youtube'): info[r + 'Data'] = {}
if E: [print('✗ ' + e, file=sys.stderr) for e in E]; sys.exit(1)
print(json.dumps(dict(date=d.isoformat(), info=json.dumps(info, ensure_ascii=False)), ensure_ascii=False, indent=1)); print('\nAvant l’appel : planning.py. Après : relire avec getScheduledPosts, puis noter id_planif et statut « programme » dans posts.csv.', file=sys.stderr)
