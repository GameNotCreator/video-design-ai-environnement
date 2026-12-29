#!/usr/bin/env python3
"""Combien mettre, et combien un résultat peut coûter.
usage : plan_budget.py --cout-resultat 2 [--jours 7] [--budget 10]
        plan_budget.py --valeur-client 30 [--commission 0.15] [--marge 0.3] --taux essai:0.25 --taux installation:0.2 --taux clic:0.3
Les taux remontent du client payant vers le clic. Donner les vrais chiffres de l'entreprise, jamais des chiffres inventés."""
import argparse, sys
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('--cout-resultat', type=float); a.add_argument('--jours', type=int, default=7); a.add_argument('--budget', type=float); a.add_argument('--valeur-client', type=float); a.add_argument('--commission', type=float, default=0); a.add_argument('--marge', type=float, default=0); a.add_argument('--taux', action='append', default=[]); A = a.parse_args()
if not A.cout_resultat and not A.valeur_client: a.error('donner --cout-resultat ou --valeur-client')
if not (0 <= A.commission < 1 and 0 <= A.marge < 1): a.error('commission et marge entre 0 et 1')
if A.valeur_client:
    c = A.valeur_client * (1 - A.commission) * (1 - A.marge); print(f'Coût maximal par client payant : {c:.2f}  (valeur {A.valeur_client:g}, commission {A.commission:.0%}, marge gardée {A.marge:.0%})')
    for t in A.taux:
        n, v = t.rsplit(':', 1); v = float(v)
        if not 0 < v <= 1: a.error(f'taux {n} : entre 0 et 1')
        c *= v; print(f'  {n:<14} {c:8.2f} au plus   ({v:.0%} passent à l’étape suivante)')
    A.cout_resultat = A.cout_resultat or c
b = 50 * A.cout_resultat / 7; print(f'Budget qui permet d’apprendre : {b:.2f} par jour et par ensemble (50 résultats par semaine à {A.cout_resultat:.2f})'); print(f'Sur {A.jours} jours, un ensemble : {b * A.jours:.2f}')
if A.budget: r = A.budget * 7 / A.cout_resultat; print(f'Avec {A.budget:g} par jour : environ {r:.0f} résultats par semaine. ' + (f'{max(1, int(A.budget // b))} ensemble(s) possible(s).' if r >= 50 else 'Trop peu pour 50 : un seul ensemble, un événement plus fréquent (clic, page vue), ou une durée plus longue. Conclusions prudentes.'))
