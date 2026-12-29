#!/usr/bin/env python3
"""Site de suivi des posts, statique, servi par GitHub Pages depuis docs/.
  site_suivi.py init <depot>         crée docs/ (page) et donnees/ (posts.csv, stats.csv, config.json) sans rien écraser
  site_suivi.py construire <depot>   relit donnees/, vérifie, écrit docs/data.js. Sort 1 si une donnée est fausse ou privée
La page est PUBLIQUE même si le dépôt est privé : le script refuse les adresses e-mail, téléphones, jetons et montants."""
import csv, json, os, re, shutil, statistics as st, sys
from datetime import datetime
from zoneinfo import ZoneInfo
ICI = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(ICI, '..', 'assets')
STATUTS = ['brouillon', 'a_valider', 'valide', 'programme', 'publie', 'refuse', 'erreur']; RESEAUX = {'tiktok', 'instagram', 'youtube', 'facebook', 'linkedin', 'threads', 'pinterest'}
PRIVE = [('adresse e-mail', r'[\w.+-]+@[\w-]+\.\w{2,}'), ('téléphone', r'(?<![\w/.-])(?:\+|00)\d{2}[\s.-]?\d(?:[\s.-]?\d{2}){4}(?!\d)'), ('montant', r'(?i)(?:€|\$|£)\s?\d|\d\s?(?:€|\$|£|eur\b|usd\b|chf\b)'), ('jeton', r'(?i)\b(?:sk-|ghp_|gho_|github_pat_|EAA[A-Za-z0-9]{20}|xox[bp]-|AKIA)[\w-]{8,}')]
def init(d):
    for src, dst in ((os.path.join(A, 'site'), 'docs'), (os.path.join(A, 'donnees'), 'donnees')):
        os.makedirs(os.path.join(d, dst), exist_ok=True)
        for f in sorted(os.listdir(src)):
            c = os.path.join(d, dst, f)
            if os.path.exists(c): print(f'= {dst}/{f} existe déjà, gardé')
            else: shutil.copy(os.path.join(src, f), c); print(f'+ {dst}/{f}')
    open(os.path.join(d, 'docs', '.nojekyll'), 'a').close()
def table(p): return [{k: (v or '').strip() for k, v in l.items() if k} for l in csv.DictReader(open(p, encoding='utf-8'))] if os.path.exists(p) else []
def nb(v):
    try: return float(v)
    except ValueError: return None
def construire(d):
    P = lambda *x: os.path.join(d, *x); C = json.load(open(P('donnees', 'config.json'), encoding='utf-8')); posts, stats, E, W = table(P('donnees', 'posts.csv')), table(P('donnees', 'stats.csv')), [], []; tz = ZoneInfo(C['fuseau']); vus = {}; now = datetime.now(tz)
    for i, p in enumerate(posts, 2):
        n = f"posts.csv ligne {i} ({p['id']} {p['version']})"; cle = (p['id'], p['version'])
        if cle in vus: E.append(f'{n} : id et version déjà utilisés ligne {vus[cle]}')
        vus[cle] = i
        if p['statut'] not in STATUTS: E.append(f"{n} : statut « {p['statut']} » inconnu ({', '.join(STATUTS)})")
        if p['marque'] not in C['marques']: E.append(f"{n} : marque « {p['marque']} » absente de config.json")
        p['reseaux'] = [r for r in p['reseaux'].split(';') if r]
        if set(p['reseaux']) - RESEAUX: E.append(f"{n} : réseau inconnu {set(p['reseaux']) - RESEAUX}")
        if p['statut'] in ('valide', 'programme', 'publie') and not (p['valide_par'] and p['valide_le']): E.append(f"{n} : statut {p['statut']} sans valide_par et valide_le")
        elif p['statut'] in ('valide', 'programme', 'publie') and C.get('approbateurs') and p['valide_par'] not in C['approbateurs']: E.append(f"{n} : « {p['valide_par']} » n'est pas un approbateur")
        if p['statut'] in ('programme', 'publie') and not p['date_heure']: E.append(f'{n} : pas de date')
        if p['date_heure']:
            try: q = datetime.fromisoformat(p['date_heure']); q = q if q.tzinfo else q.replace(tzinfo=tz)
            except ValueError: E.append(f"{n} : date « {p['date_heure']} » illisible (2027-01-15T18:00)"); continue
            p['date_heure'] = q.astimezone(tz).strftime('%Y-%m-%dT%H:%M')
            if p['statut'] == 'programme' and q < now: W.append(f'{n} : heure passée, encore « programme ». Relire le planificateur : publié ou erreur ?')
        if p['statut'] == 'publie' and not p['url']: W.append(f'{n} : publié sans lien')
    for i, s in enumerate(stats, 2):
        if (s['id'], s['version']) not in vus: E.append(f"stats.csv ligne {i} : {s['id']} {s['version']} n'est pas dans posts.csv")
        for k in list(s):
            if k not in ('date_releve', 'id', 'version', 'reseau'): s[k] = nb(s[k])
    # ce qui marche : relevé le plus proche de 48 h (24 à 96), par format et par marque+réseau, comparé à la médiane du compte
    par = {(p['id'], p['version']): p for p in posts}; R = {}
    for s in stats:
        if s['age_h'] is None or s['vues'] is None or not 24 <= s['age_h'] <= 96: continue
        k = (s['id'], s['version'], s['reseau']); R[k] = s if k not in R or abs(s['age_h'] - 48) < abs(R[k]['age_h'] - 48) else R[k]
    G = {}
    for (i, v, r), s in R.items():
        if (i, v) in par: G.setdefault((par[(i, v)]['marque'], r), []).append((par[(i, v)], s))
    marche = []
    for (m, r), L in sorted(G.items()):
        med = st.median(s['vues'] for _, s in L); F = {}
        for p, s in L: F.setdefault(p['format'] or 'autre', []).append(s)
        for f, S in F.items(): marche.append(dict(marque=m, reseau=r, format=f, n=len(S), mediane=st.median(x['vues'] for x in S), rapport=round(st.median(x['vues'] for x in S) / med, 2) if med else None, compte=len(L)))
    C2 = {k: C[k] for k in ('titre', 'fuseau', 'depot', 'marques', 'regles')}
    if stats: C2['dernier_releve'] = max(s['date_releve'] for s in stats)
    txt = json.dumps(dict(config=C2, posts=[{k: v for k, v in p.items() if k not in ('valide_par',)} for p in posts], stats=stats, marche=sorted(marche, key=lambda x: -(x['rapport'] or 0))), ensure_ascii=False, separators=(',', ':'))
    for nom, rx in PRIVE + [('mot à masquer', re.escape(m)) for m in C.get('masquer', [])]:
        if m := re.search(rx, txt): E.append(f'{nom} dans les données (« …{txt[max(0, m.start() - 25):m.start()]}… ») : la page est publique, l’enlever des CSV')
    for w in W: print('! ' + w)
    for e in E: print('✗ ' + e)
    if E: print(f'{len(E)} erreur(s) : docs/data.js pas réécrit'); return 1
    neuf = 'window.SUIVI=' + txt.replace('<', '\\u003c') + ';\n'; open(P('docs', 'data.js'), 'w', encoding='utf-8').write(neuf); print(f'PASS : {len(posts)} posts, {len(stats)} relevés -> docs/data.js'); return 0
if len(sys.argv) != 3 or sys.argv[1] not in ('init', 'construire'): sys.exit(__doc__)
sys.exit(init(sys.argv[2]) if sys.argv[1] == 'init' else construire(sys.argv[2]))
