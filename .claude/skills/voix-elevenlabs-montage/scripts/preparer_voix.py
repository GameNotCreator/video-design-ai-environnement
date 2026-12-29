#!/usr/bin/env python3
"""Vérifie un script de voix off et prépare le texte à coller dans ElevenLabs.
usage : preparer_voix.py script.txt [--langue fr|en] [--cible 20-35] [--modele v3|multilingue|flash] [--dossier .]
script.txt : une idée par ligne ; ligne vide = pause plus longue ; # = note non lue ; [rire] ou [whispers] = balise de jeu (v3 seulement).
Écrit a_coller.txt et lignes.json. Sortie 1 si quelque chose sera mal lu."""
import argparse, json, os, re, sys
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('f'); a.add_argument('--langue', default='fr'); a.add_argument('--cible', default='15-45'); a.add_argument('--modele', default='multilingue', choices=['v3', 'multilingue', 'flash']); a.add_argument('--dossier', default='.'); A = a.parse_args()
P = [p.strip() for p in re.split(r'\n\s*\n', open(A.f, encoding='utf-8').read())]; blocs = [[re.sub(r'\s+', ' ', l).strip() for l in p.split('\n') if l.strip() and not l.lstrip().startswith('#')] for p in P]; blocs = [b for b in blocs if b]; L = [l for b in blocs for l in b]
if not L: sys.exit('✗ script vide')
sans = lambda s: re.sub(r'\s+', ' ', re.sub(r'\[[^\]]*\]', '', s)).strip(); X, W = [], []; V = dict(fr=3.1, en=3.3).get(A.langue, 3.1)   # mots par seconde, à ajuster sur la première voix générée
duree = lambda s: len(re.findall(r"[\w’'-]+", sans(s))) / V + .12 * len(re.findall(r'[,;:]', s)) + .28 * len(re.findall(r'[.!?…]', s))
for i, l in enumerate(L, 1):
    t = sans(l); z = f'ligne {i}'
    if g := re.findall(r'\S*\d\S*', t): X.append(f"{z} : chiffres à écrire en lettres : {', '.join(g)}")
    if g := re.findall(r'[%€$£&@/+=*_~#<>]|https?:\S+|\bwww\.\S+', t): X.append(f"{z} : signes à écrire comme on les dit : {' '.join(g)}")
    if g := re.findall(r'\b[A-ZÉÈ]{2,}\b', t): W.append(f"{z} : sigle ou mot en capitales, vérifier la lecture : {', '.join(g)}")
    if '[' in l and A.modele != 'v3': X.append(f'{z} : les balises entre crochets seront LUES à voix haute hors du modèle v3 : les retirer')
    if len(t.split()) > 22: W.append(f'{z} : {len(t.split())} mots d’un souffle, couper en deux')
    if '—' in t or '–' in t or ';' in t: W.append(f'{z} : tiret long ou point-virgule : une virgule ou un point se lit mieux')
    if not re.search(r'[.!?…]$', t): W.append(f'{z} : pas de ponctuation finale, l’intonation restera en l’air')
if duree(L[0]) > 3.5: W.append(f'accroche de {duree(L[0]):.1f} s : viser 3 s, 8 à 10 mots')
T = sum(map(duree, L)) + .3 * (len(blocs) - 1); u, v = map(float, A.cible.split('-')); txt = '\n\n'.join('\n'.join(b) for b in blocs); lim = dict(v3=5000, multilingue=10000, flash=40000)[A.modele]
if not u <= T <= v: W.append(f'durée estimée {T:.0f} s, cible {A.cible} s')
if len(txt) > lim: X.append(f'{len(txt)} signes : au-dessus de la limite du modèle ({lim})')
os.makedirs(A.dossier, exist_ok=True); open(os.path.join(A.dossier, 'a_coller.txt'), 'w', encoding='utf-8').write(txt + '\n'); json.dump([sans(l) for l in L], open(os.path.join(A.dossier, 'lignes.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
[print('✗ ' + x) for x in X]; [print('! ' + x) for x in W]; print(f"{len(L)} lignes, environ {T:.0f} s, {len(txt)} signes (à comparer aux crédits restants, pour CHAQUE essai) -> a_coller.txt, lignes.json"); sys.exit(1 if X else 0)
