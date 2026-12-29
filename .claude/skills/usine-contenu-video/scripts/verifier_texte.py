#!/usr/bin/env python3
"""Vérifie un hook ou une description avant de la programmer. Sort 1 s'il reste une erreur.
usage : verifier_texte.py legende.txt [--mots-cles "a,b"] [--interdits interdits.txt] [--site exemple.com]
        verifier_texte.py --hook "Le texte du hook"
interdits.txt : une expression par ligne (promesse non prouvée, nom d'un concurrent, mot que la marque n'emploie pas)."""
import argparse, re, sys
a = argparse.ArgumentParser(); a.add_argument('fichier', nargs='?'); a.add_argument('--hook'); a.add_argument('--mots-cles', default=''); a.add_argument('--interdits'); a.add_argument('--site'); a = a.parse_args()
s = a.hook if a.hook else (sys.stdin.read() if a.fichier in (None, '-') else open(a.fichier, encoding='utf-8').read()).strip(); E, W = [], []
IA = r"(?i)\b(leverage|streamline|unlock|elevate|game.?changer|seamless|delve|unleash|supercharge|boostez|libérez|révolutionn\w+|incontournable|plongez|découvrez|dans un monde où|n'attendez plus|sans effort)\b"
mots = re.findall(r"[\w’'-]+", s)
if a.hook:
    if len(mots) > 8: E.append(f'{len(mots)} mots : 8 au plus')
    if re.match(r"(?i)(hey|salut|bonjour|hello|voici|découvr|dans cette vidéo|in this video|are you|do you want|êtes-vous|vous voulez)", s): E.append('ouverture générique : commencer par la situation')
    if s.endswith('?') and not re.search(r"(?i)\b(quel|quelle|which|combien|how many)\b|\bou\b|\bor\b", s): W.append('question ouverte : une affirmation ou une question fermée (« A ou B ? ») retient mieux')
    if not re.search(r'\d|[A-ZÉÈ]\w+ [A-ZÉ]\w+', s): W.append('rien de concret (heure, durée, objet précis) : en ajouter un si c’est vrai')
else:
    un = s.split('\n')[0]; tags = re.findall(r'(?<!\w)#\w+', s); corps = re.sub(r'(?<!\w)#\w+', '', s).strip()
    print(f'Ce qu’on voit avant « … plus » :\n  | {s[:125].replace(chr(10), chr(10) + "  | ")}\n')
    if len(s) > 2200: E.append(f'{len(s)} caractères : 2200 au plus')
    if len(un) > 125: W.append(f'première ligne de {len(un)} caractères : coupée après environ 125')
    if un.startswith('#') or un.startswith('@'): E.append('commence par un hashtag ou une mention')
    if not 3 <= len(tags) <= 5: E.append(f'{len(tags)} hashtags : 3 à 5 (Instagram en accepte 5)')
    if len({t.lower() for t in tags}) < len(tags): E.append('hashtag en double')
    if [t for t in tags if t.lower() in ('#fyp', '#foryou', '#viral', '#pourtoi', '#explore')]: W.append('hashtag vide (#fyp, #viral…) : le remplacer par un mot que ton public cherche')
    if len(corps.split('\n')) > 6: W.append('plus de 6 lignes : une à trois suffisent')
    if a.site and s.lower().count(a.site.lower()) != 1: W.append(f'{a.site} cité {s.lower().count(a.site.lower())} fois : une seule')
    for k in filter(None, map(str.strip, a.mots_cles.split(','))):
        if k.lower() not in s.lower(): W.append(f'mot cherché absent : « {k} »')
if '—' in s or ' – ' in s: E.append('tiret long : le remplacer par un point ou une virgule')
if m := re.findall(IA, s): W.append('vocabulaire passe-partout : ' + ', '.join(sorted(set(m))))
if re.search(r'(?i)\b(free|gratuite?s?)\b(?!\s+(?:to download|à télécharger|trial))', s): W.append('« gratuit » seul : vrai pour toute l’offre ? sinon « gratuit à télécharger »')
if a.interdits:
    for l in open(a.interdits, encoding='utf-8'):
        if l.strip() and re.search(r'(?<!\w)' + re.escape(l.strip()) + r'(?!\w)', s, re.I): E.append(f'expression interdite : « {l.strip()} »')
for x in W: print('! ' + x)
for x in E: print('✗ ' + x)
print('PASS' if not E else f'{len(E)} erreur(s)'); sys.exit(bool(E))
