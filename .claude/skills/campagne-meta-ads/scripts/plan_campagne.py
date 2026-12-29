#!/usr/bin/env python3
"""Vérifie un plan de campagne Meta avant toute création, puis écrit les noms, les liens et la fiche d'accord.
usage : plan_campagne.py campagne.json [--fiche fiche_accord.md]      Sortie 1 s'il reste un blocage. N'appelle rien, ne dépense rien."""
import datetime as D, json, re, sys, urllib.parse as U
if len(sys.argv) < 2: sys.exit(__doc__)
C = json.load(open(sys.argv[1], encoding='utf-8')); X, W = [], []; bloc, avis = X.append, W.append
def num(v): return isinstance(v, (int, float)) and not isinstance(v, bool) and v > 0
for k in ('marque', 'role', 'objectif', 'pays', 'langue', 'devise', 'fuseau', 'debut', 'fin', 'plafond_compte', 'cout_max_resultat', 'evenement', 'ensembles'):
    if not C.get(k): bloc(f'champ manquant : {k}')
if X: [print('✗ ' + x) for x in X]; sys.exit(1)
if C['role'] not in ('TEST', 'SCALE', 'RETARGET', 'ZOMBIE'): bloc('role : TEST, SCALE, RETARGET ou ZOMBIE')
if C.get('statut', 'PAUSED') != 'PAUSED': bloc('tout se crée en pause : statut doit être PAUSED')
try: d0, d1 = (D.datetime.fromisoformat(C[k]) for k in ('debut', 'fin'))
except ValueError: print('✗ debut / fin : AAAA-MM-JJTHH:MM'); sys.exit(1)
jours = (d1 - d0).total_seconds() / 86400
if jours <= 0: bloc('la fin est avant le début')
elif jours < 7: avis(f'{jours:.0f} jours seulement : on ne juge pas une pub sur moins de 7 jours')
E = C['ensembles']; cbo = num(C.get('budget_jour')); total = 0
if cbo and any(num(e.get('budget_jour')) for e in E): bloc('budget donné à la campagne ET aux ensembles : choisir un seul niveau')
if not num(C['plafond_compte']) or not num(C['cout_max_resultat']): bloc('plafond_compte et cout_max_resultat doivent être des nombres positifs'); C['plafond_compte'] = C['cout_max_resultat'] = 1e9
if cbo and len({e.get('objectif_performance') for e in E}) > 1: bloc("budget partagé : tous les ensembles doivent avoir le même objectif de performance (il ne se change plus après publication)")
if C['role'] == 'TEST' and len(E) > 1: avis('un test démarre avec un seul ensemble large : plusieurs ensembles divisent l’apprentissage')
if C.get('categorie_speciale') is None: bloc('categorie_speciale : répondre "aucune" ou la catégorie (crédit, emploi, logement, finance, politique/société)')
if (C.get('mesure') or {}).get('evenement_teste') is not True: (avis if C['objectif'].lower() in ('trafic', 'notoriete', 'notoriété') else bloc)('mesure.evenement_teste : l’événement suivi n’a pas été testé de bout en bout')
PERS = [(r'\b(toi|vous) qui (as|avez|es|êtes|souffre)', 'sous-entend une caractéristique personnelle'), (r'\b(ton|ta|votre) (tdah|dépression|anxiété|dette|surpoids|religion|handicap)', 'attribut personnel ou santé'), (r'\byour (adhd|depression|anxiety|debt|weight|religion|disability)', 'attribut personnel ou santé'), (r'\bare you (over|under)?\s?\d\d|\btu as \d\d ans', 'âge de la personne'), (r'\b(guérit|soigne|garanti|cures?|guaranteed)\b', 'promesse de santé ou de résultat')]
CINQ = dict(son='son à nous ou sous licence', image='image et idée à nous', faits='tous les faits sont vérifiés', sante='aucune promesse de santé', ia='étiquette IA réglée si un visage ou une voix est généré'); noms, liens = [], []; date = d0.strftime('%Y%m%d'); prop = lambda s: re.sub(r'[^A-Za-z0-9-]+', '-', str(s)).strip('-'); camp = '_'.join([prop(C['marque']).upper(), C['role'], prop(C['objectif']).upper(), prop(C['pays']).upper(), prop(C['langue']).upper(), date])
for n, e in enumerate(E, 1):
    q = f"ensemble {n}"; b = e.get('budget_jour'); a = e.get('pubs') or []
    if not cbo and not num(b): bloc(f'{q} : budget_jour manquant')
    else:
        b = C['budget_jour'] / len(E) if cbo else b; total += b * max(jours, 0); need = 50 * C['cout_max_resultat'] / 7
        if b < need: avis(f"{q} : {b:g} {C['devise']}/jour ne paie que {b * 7 / C['cout_max_resultat']:.0f} résultats par semaine sur les 50 visés. Un seul ensemble, ou un événement plus fréquent, et ne pas conclure trop vite")
    if e.get('age_min', 18) < 18: bloc(f'{q} : 18 ans au minimum')
    if len(e.get('interets') or []) > 2: avis(f'{q} : {len(e["interets"])} intérêts. Large, ou 1 à 2 suggestions : la création fait le ciblage')
    if not 4 <= len(a) <= 8: avis(f'{q} : {len(a)} pubs, viser 4 à 8 vraiment différentes')
    if len({(p.get('angle'), p.get('format')) for p in a}) < len(a): avis(f'{q} : deux pubs ont le même angle et le même format, ce n’est pas un test')
    for i, p in enumerate(a, 1):
        z = f"{q}, pub {i} ({p.get('element', '?')})"; t = p.get('texte', ''); l = t.split('\n')[0]
        for k in ('element', 'format', 'angle', 'groupe', 'texte', 'titre', 'bouton', 'page', 'titre_page'):
            if not p.get(k): bloc(f'{z} : champ manquant : {k}')
        if len(l) > 125: avis(f'{z} : première ligne de {len(l)} signes, coupée vers 125')
        if len(p.get('titre', '')) > 40: avis(f"{z} : titre de {len(p['titre'])} signes, viser 40")
        for r, m in PERS:
            if g := re.search(r, t + ' ' + p.get('titre', ''), re.I): bloc(f'{z} : « {g[0]} » : {m}, refusé par Meta')
        M = lambda s: {w for w in re.findall(r'\w{4,}', s.lower())}
        if p.get('titre') and p.get('titre_page') and not M(p['titre'] + ' ' + l) & M(p['titre_page']): avis(f'{z} : la pub et la page n’ont aucun mot fort en commun')
        for k, m in CINQ.items():
            if (p.get('droits') or {}).get(k) is not True: bloc(f'{z} : non confirmé : {m} (droits.{k})')
        if not {'4x5', '9x16'} <= set(p.get('tailles', [])): avis(f'{z} : fournir 4x5 et 9x16')
        nom = '_'.join(prop(p.get(k, '')) for k in ('element', 'format', 'angle', 'groupe')) + '_' + prop(C['langue']); noms.append(nom); pg = p.get('page', '')
        if pg and not pg.startswith('https://'): bloc(f'{z} : page en https')
        if re.search(r'apps\.apple\.com|play\.google\.com', pg) and 'appli' not in C['objectif'].lower(): avis(f'{z} : lien direct vers une boutique : l’installation ne sera pas rattachée à la pub')
        liens.append((nom, pg + ('&' if '?' in pg else '?') + 'utm_source=meta&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}'))
if len(set(noms)) < len(noms): bloc('deux pubs portent le même nom : changer element ou angle')
if total > C['plafond_compte']: bloc(f"dépense prévue {total:.2f} > plafond du compte {C['plafond_compte']:g} {C['devise']}")
[print('✗ ' + x) for x in X]; [print('! ' + x) for x in W]; print(f"\nCampagne : {camp}\nDépense maximale prévue : {total:.2f} {C['devise']} sur {jours:.0f} jours")
if '--fiche' in sys.argv and not X:
    f = sys.argv[sys.argv.index('--fiche') + 1]; h = [f'# Accord demandé : {camp}', '', '| À valider | Valeur |', '|---|---|']; h += [f'| {k} | {v} |' for k, v in (('Compte publicitaire', C.get('compte', 'à préciser')), ('Page et compte affichés', C.get('page_affichee', 'à préciser')), ('Objectif', f"{C['objectif']} (événement : {C['evenement']})"), ('Pays, langue', f"{C['pays']}, {C['langue']}"), ('Budget par jour', f"{(C.get('budget_jour') or sum(e.get('budget_jour') or 0 for e in E)):g} {C['devise']}"), ('Dates', f"{d0:%d/%m/%Y %H:%M} au {d1:%d/%m/%Y %H:%M} ({C['fuseau']})"), ('Dépense maximale', f"{total:.2f} {C['devise']} ; plafond du compte {C['plafond_compte']:g}"), ('Coût maximal par résultat', f"{C['cout_max_resultat']:g} {C['devise']}"), ('Arrêt prévu si', C.get('limite_arret', 'à fixer avec le client')))]
    h += ['', '## Pubs', ''] + [f"{i}. `{n}`\n   - Lien : `{u}`" for i, (n, u) in enumerate(liens, 1)] + ['', '## À savoir', ''] + [f'- {w}' for w in W or ['rien à signaler']] + ['', 'Tout sera créé **en pause**. Répondre « oui, crée » pour la création ; la mise en ligne demandera un second oui.', '']
    open(f, 'w', encoding='utf-8').write('\n'.join(h)); print('fiche ->', f)
print('BLOQUÉ' if X else 'PRÊT À VALIDER'); sys.exit(1 if X else 0)
