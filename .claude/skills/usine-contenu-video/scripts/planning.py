#!/usr/bin/env python3
"""Vérifie le planning avant de programmer : écart entre deux posts, maximum par jour, doublons, accords. Sort 1 si une règle est cassée.
usage : planning.py donnees/ [--metricool programmes.json …] [--hashes media/]
--metricool : la réponse brute de getScheduledPosts d'UNE marque (nommer avec --marque) ; sert à voir ce qui est vraiment dans la file."""
import argparse, csv, difflib, json, os, re, sys
from collections import defaultdict
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('donnees'); a.add_argument('--metricool', nargs='*', default=[]); a.add_argument('--marque'); a = a.parse_args()
C = json.load(open(os.path.join(a.donnees, 'config.json'), encoding='utf-8')); tz = ZoneInfo(C['fuseau']); now = datetime.now(tz); E, W, X = [], [], []
P = [p for p in csv.DictReader(open(os.path.join(a.donnees, 'posts.csv'), encoding='utf-8'))]
def date(s): d = datetime.fromisoformat(s); return d if d.tzinfo else d.replace(tzinfo=tz)
for p in P:
    if p['date_heure'] and p['statut'] in ('valide', 'programme', 'publie'): X += [(p['marque'], r, date(p['date_heure']), f"{p['id']} {p['version']}", p['id_planif']) for r in p['reseaux'].split(';') if r]
def posts(t):
    try: d = json.loads(t)
    except json.JSONDecodeError: m = re.search(r'\{"data":\s*\[.*\]\s*\}', t, re.S); d = json.loads(m[0]) if m else sys.exit('✗ JSON Metricool illisible')
    while isinstance(d, list) and d and isinstance(d[0], dict) and 'text' in d[0] and 'publicationDate' not in d[0]: d = json.loads(d[0]['text'])
    return d['data'] if isinstance(d, dict) else d
if a.metricool:
    marque = a.marque or (C['marques'][0] if len(C['marques']) == 1 else sys.exit('✗ --marque : à quelle marque est cette file ?')); file = {}
    for f in a.metricool:
        for q in posts(open(f, encoding='utf-8').read()):
            if q.get('draft'): continue
            file[str(q['id'])] = q; d = datetime.fromisoformat(q['publicationDate']['dateTime']).replace(tzinfo=ZoneInfo(q['publicationDate'].get('timezone') or C['fuseau']))
            if str(q['id']) not in {p['id_planif'] for p in P}: W.append(f"dans Metricool mais pas dans posts.csv : {q['id']} le {d:%d/%m %H:%M} « {(q.get('text') or '')[:40]} »"); X += [(marque, r['network'], d, f"Metricool {q['id']}", str(q['id'])) for r in q['providers']]
    for p in P:
        if p['statut'] == 'programme' and p['marque'] == marque and p['id_planif'] not in file and date(p['date_heure']) > now: E.append(f"{p['id']} {p['version']} : « programme » dans posts.csv mais absent de la file Metricool (refusé, supprimé, ou identifiant changé après une modification)")
G = defaultdict(list); [G[x[:2]].append(x) for x in X]
for (m, r), L in sorted(G.items()):
    L.sort(key=lambda x: x[2])
    for u, v in zip(L, L[1:]):
        h = (v[2] - u[2]).total_seconds() / 3600
        if h < C['regles']['ecart_h']: (E if v[2] > now else W).append(f"{m}/{r} : {h:.1f} h entre {u[3]} ({u[2]:%d/%m %H:%M}) et {v[3]} ({v[2]:%d/%m %H:%M}), minimum {C['regles']['ecart_h']} h")
    J = defaultdict(list); [J[x[2].astimezone(tz).date()].append(x[3]) for x in L]
    for d, l in J.items():
        if len(l) > C['regles']['max_par_jour']: (E if d >= now.date() else W).append(f"{m}/{r} : {len(l)} posts le {d:%d/%m}, maximum {C['regles']['max_par_jour']}")
vif = [p for p in P if p['statut'] != 'refuse']
for i, p in enumerate(vif):
    for q in vif[i + 1:]:
        if p['id'] == q['id']: continue
        if p['media'] and p['media'] == q['media']: E.append(f"{p['id']} et {q['id']} : même fichier" + (' sur deux marques' if p['marque'] != q['marque'] else ''))
        for c in ('hook', 'legende'):
            if len(p[c]) > 15 and difflib.SequenceMatcher(None, p[c].lower(), q[c].lower()).ratio() > .88: W.append(f"{p['id']} et {q['id']} : {c} presque identique")
for w in W: print('! ' + w)
for e in E: print('✗ ' + e)
print(f'{len(X)} passages vérifiés : ' + ('PASS' if not E else f'{len(E)} erreur(s)')); sys.exit(bool(E))
