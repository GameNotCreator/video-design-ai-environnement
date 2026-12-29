#!/usr/bin/env python3
"""Vérifie le script d'un film AVANT de le rendre : hook, rythme, temps de lecture, faits. Sort 1 s'il reste une erreur.
usage : verifier_script.py contenu.js [--faits faits.md]
contenu.js exporte DUR, TEXTES [[début, fin, type, texte, qui?]], BEATS [[t, id, changement visible]], PRODUIT (voir assets/modele).
faits.md : un fait vérifié par ligne ; tout nombre à l'écran qui n'y figure pas est refusé."""
import json, os, re, subprocess, sys
args = [x for x in sys.argv[1:] if not x.startswith('--')]
if not args: sys.exit(__doc__)
faits = sys.argv[sys.argv.index('--faits') + 1] if '--faits' in sys.argv else None
if faits in args: args.remove(faits)
js = f"import('file://{os.path.abspath(args[0])}').then(m=>console.log(JSON.stringify({{DUR:m.DUR,TEXTES:m.TEXTES,BEATS:m.BEATS,PRODUIT:m.PRODUIT}})))"
p = subprocess.run(['node', '--input-type=module', '-e', js], capture_output=True, text=True)
if p.returncode: sys.exit('✗ contenu.js illisible :\n' + p.stderr[-600:])
C = json.loads(p.stdout); D, X, B, P = C['DUR'], C['TEXTES'], C['BEATS'], C['PRODUIT']; err, warn = [], []
mots = lambda s: len(re.findall(r"[\w’'-]+", s))
h = next((x for x in X if x[2] == 'hook'), None)
if not h: err.append('pas de texte de type hook')
else:
    if h[0] > .3: err.append(f'le hook arrive à {h[0]} s : il doit être écrit dès la première image')
    if mots(h[3]) > 8: err.append(f'hook de {mots(h[3])} mots : 8 au plus, sinon il n’est pas lu')
    if h[1] - h[0] < 1.8: err.append('hook affiché moins de 1,8 s')
if not 12 <= D <= 45: (err if D > 60 or D < 8 else warn).append(f'durée {D} s : 18 à 30 s portent presque toujours une idée')
t = [b[0] for b in B]
if t != sorted(t): err.append('BEATS pas dans l’ordre')
if len(B) > 10: warn.append(f'{len(B)} beats : 8 est déjà beaucoup pour une seule idée')
if len(t) > 1 and t[1] > 5: err.append(f'premier changement visible à {t[1]} s : en montrer un avant 5 s')
for a, b in zip(B, B[1:]):
    if b[0] - a[0] > 4.0 and a[1] != 'fin': err.append(f'{b[0] - a[0]:.1f} s sans rien de nouveau après « {a[1]} » : ajouter un état visible ou raccourcir')
    elif b[0] - a[0] > 3.0: warn.append(f'{b[0] - a[0]:.1f} s entre « {a[1]} » et « {b[1]} » : vérifier qu’il se passe quelque chose à l’image')
for b in B:
    if len(b) < 3 or mots(str(b[2])) < 3: err.append(f'beat « {b[1]} » : écrire ce qui change À L’IMAGE, pas une intention')
if D - B[-1][0] < 2: err.append('carte de fin tenue moins de 2 s')
for a, b, k, s, *q in X:
    besoin = len(re.sub(r'\s', '', s)) / 15 + 1.0
    if b - a < besoin: err.append(f'« {s[:34]} » : {b - a:.1f} s à l’écran, il en faut {besoin:.1f} pour être lu')
    if b > D: err.append(f'« {s[:34]} » dépasse la fin du film')
for i, x in enumerate(X):
    for y in X[i + 1:]:
        if x[0] < y[1] and y[0] < x[1]: warn.append(f'deux textes en même temps : « {x[3][:20]} » et « {y[3][:20]} »')
tout = ' '.join([x[3] for x in X] + [str(v) for k, v in P.items() if k != 'logo'])
if P['nom'] == 'Produit' or 'promesse courte' in P['promesse']: err.append('PRODUIT contient encore le texte d’exemple')
if faits:
    F = open(faits, encoding='utf-8').read()
    for n in re.findall(r'\d+(?:[.,]\d+)?', tout):
        if not re.search(rf'(?<!\d){re.escape(n)}(?!\d)', F): err.append(f'le nombre {n} n’est pas dans {faits} : le sourcer ou l’enlever')
elif re.search(r'\d', tout): warn.append('des nombres à l’écran et pas de --faits : vérifier chacun à la main')
if re.search(r'(?i)\b(free|gratuit)\b(?! (?:to download|à télécharger|trial|à l.essai))', tout): warn.append('« gratuit » seul : à éviter si le produit a une offre payante (« gratuit à télécharger »)')
if re.search(r'(?i)hd-?2d|octopath|square enix|lemo', tout): err.append('nom de jeu, de style ou d’outil à l’écran')
for w in warn: print('! ' + w)
for e in err: print('✗ ' + e)
print(f'{D} s, {len(B)} beats, {len(X)} textes : ' + ('PASS' if not err else f'{len(err)} erreur(s)')); sys.exit(bool(err))
