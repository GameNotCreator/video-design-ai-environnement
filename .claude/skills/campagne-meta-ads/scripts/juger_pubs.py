#!/usr/bin/env python3
"""Juge chaque pub d'un export CSV avec les mêmes règles, semaine après semaine.
usage : juger_pubs.py semaine.csv --cible 2.0 [--avant semaine_avant.csv] [--min-resultats 50] [--md rapport.md]
Colonnes reconnues (français, anglais, Windsor) : nom de la pub, dépense, affichages, clics, résultats ; facultatif : couverture, fréquence, vues de 3 s, jours.
Une ligne par pub (les lignes du même nom sont additionnées)."""
import argparse, csv, re, sys, unicodedata
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('f'); a.add_argument('--cible', type=float, required=True); a.add_argument('--avant'); a.add_argument('--min-resultats', type=int, default=50); a.add_argument('--jours', type=int, default=7); a.add_argument('--md'); A = a.parse_args()
net = lambda s: re.sub(r'[^a-z0-9]+', ' ', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode()).strip()
COL = dict(nom=('nom de la publicite', 'nom de la pub', 'ad name', 'ad', 'pub', 'publicite'), dep=('montant depense', 'depense', 'amount spent', 'spend', 'cost', 'depenses'), aff=('impressions', 'affichages'), cl=('clics sur un lien', 'clics sur le lien', 'link clicks', 'clics', 'clicks', 'clics tous', 'clicks all'), res=('resultats', 'results', 'conversions', 'resultat'), couv=('couverture', 'reach'), freq=('repetition', 'frequence', 'frequency'), v3=('lectures de video de 3 secondes', 'vues de 3 s', '3 second video plays', 'video views 3s', 'vues 3s'), j=('jours', 'days'))
def nb(s):
    s = re.sub(r'[^\d,.\-]', '', s or '')
    if ',' in s and '.' in s: s = s.replace(',', '') if s.rfind('.') > s.rfind(',') else s.replace('.', '').replace(',', '.')
    elif ',' in s: s = s.replace(',', '.')
    try: return float(s)
    except ValueError: return 0.
def lit(f):
    t = open(f, encoding='utf-8-sig', newline='').read(); d = csv.Sniffer().sniff(t.split('\n')[0], ',;\t'); R = list(csv.reader(t.splitlines(), d)); H = [net(re.sub(r'\(.*?\)', '', h)) for h in R[0]]; ix = {}
    for k, v in COL.items():
        for n in v:
            if n in H: ix[k] = H.index(n); break
    m = [k for k in ('nom', 'dep', 'aff', 'cl', 'res') if k not in ix]
    if m: sys.exit(f"✗ {f} : colonnes introuvables : {', '.join(m)}. Lues : {', '.join(R[0])}")
    P = {}
    for r in R[1:]:
        if len(r) <= max(ix.values()) or not r[ix['nom']].strip() or net(r[ix['nom']]) in ('total', 'resultats de'): continue
        p = P.setdefault(r[ix['nom']].strip(), dict.fromkeys(COL, 0.)); n = p.pop('nom', 0)
        for k in ('dep', 'aff', 'cl', 'res', 'v3', 'couv'): p[k] += nb(r[ix[k]]) if k in ix else 0
        for k in ('freq', 'j'): p[k] = max(p[k], nb(r[ix[k]])) if k in ix else 0
    for p in P.values(): p['cpr'] = p['dep'] / p['res'] if p['res'] else None; p['ctr'] = p['cl'] / p['aff'] if p['aff'] else 0; p['acc'] = p['v3'] / p['aff'] if p['aff'] and p['v3'] else None; p['freq'] = p['freq'] or (p['aff'] / p['couv'] if p['couv'] else 0)
    return P
N, V = lit(A.f), lit(A.avant) if A.avant else {}; L = []; c = A.cible
for n, p in sorted(N.items(), key=lambda x: -x[1]['dep']):
    v = V.get(n); baisse = []
    if v:
        if v['ctr'] and p['ctr'] < v['ctr'] * .8: baisse.append('CTR')
        if v['acc'] and p['acc'] and p['acc'] < v['acc'] * .8: baisse.append('accroche')
        if p['freq'] >= 3: baisse.append(f"fréquence {p['freq']:.1f}")
    hausse = v and v['cpr'] and p['cpr'] and p['cpr'] > v['cpr'] * 1.25; court = p['j'] and p['j'] < A.jours
    if p['dep'] < c: d, w = 'PAS TESTÉE', 'dépense sous le coût d’un résultat : si on y croit, la relancer dans une campagne à part (« zombie »)'
    elif p['res'] == 0 and p['dep'] >= 3 * c: d, w = 'À COUPER', f"{p['dep'] / c:.1f} fois la cible dépensées, aucun résultat"
    elif court: d, w = 'ATTENDRE', f"{p['j']:.0f} jours sur {A.jours}"
    elif hausse and baisse: d, w = 'USÉE', f"coût +{p['cpr'] / v['cpr'] - 1:.0%} et " + ', '.join(baisse) + ' : remplacer'
    elif hausse: d, w = 'À SURVEILLER', f"coût +{p['cpr'] / v['cpr'] - 1:.0%}, un seul signal : nouvelle accroche, même idée"
    elif p['res'] < A.min_resultats: d, w = ('ATTENDRE', f"{p['res']:.0f} résultats sur {A.min_resultats} : trop tôt") if p['cpr'] is None or p['cpr'] <= 2 * c else ('À COUPER', f"coût {p['cpr'] / c:.1f} fois la cible après {p['dep'] / c:.0f} fois la cible dépensées") if p['dep'] >= 10 * c else ('ATTENDRE', f"coût au-dessus, mais {p['res']:.0f} résultats seulement")
    elif p['cpr'] <= c: d, w = 'GAGNANTE', 'décliner : textes, puis titres, puis image ; hausse de budget de 20 % au plus, avec accord'
    elif p['cpr'] <= 1.5 * c: d, w = 'À GARDER', 'proche de la cible : améliorer ' + ('l’accroche' if p['ctr'] < .01 else 'la page, le clic est bon')
    else: d, w = 'À COUPER', f"coût {p['cpr'] / c:.1f} fois la cible avec assez de résultats"
    L.append((n, p, d, w))
act = sum(d in ('GAGNANTE', 'À GARDER', 'ATTENDRE', 'À SURVEILLER') for *_, d, _ in L); T = sum(p['dep'] for _, p, *_ in L); R = sum(p['res'] for _, p, *_ in L)
o = ['| Pub | Dépense | Résultats | Coût | CTR | Fréq. | Avis | Pourquoi |', '|---|---:|---:|---:|---:|---:|---|---|'] + [f"| {n} | {p['dep']:.2f} | {p['res']:.0f} | {'–' if p['cpr'] is None else format(p['cpr'], '.2f')} | {p['ctr']:.2%} | {p['freq']:.1f} | **{d}** | {w} |" for n, p, d, w in L]
o += ['', f"Total : {T:.2f} dépensés, {R:.0f} résultats, " + (f"{T / R:.2f} par résultat (cible {c:g})." if R else 'aucun résultat.')]
if act < 4: o.append(f'Il ne resterait que {act} pub(s) utile(s) : produire des créations neuves **avant** de couper.')
if R < A.min_resultats: o.append(f'Moins de {A.min_resultats} résultats au total : ce tableau oriente, il ne prouve rien.')
s = '\n'.join(o); print(s); A.md and open(A.md, 'w', encoding='utf-8').write(s + '\n')
