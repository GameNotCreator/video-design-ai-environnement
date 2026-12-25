"""Bilan local des musiques TikTok. Ne modifie ni le journal ni les publications."""
import argparse
import csv
import re
from collections import Counter, defaultdict
from datetime import date, datetime
from decimal import Decimal
from pathlib import Path
from statistics import median
from zoneinfo import ZoneInfo

DEFAULT_CSV = Path(__file__).resolve().parents[2] / 'docs/stats/musiques-slideshows.csv'
FIELDS = 'date,compte,slideshow,chanson,artiste,ambiance,mode,vues_j7,mediane_compte,rapport'.split(',')
ACCOUNTS = ('Welockin', 'Welockin2', 'Welockin3')
MODES = ('auto', 'choisie')


def known(value):
    return ' '.join(value.casefold().split()) not in ('', 'non vérifié', 'non vérifiée', 'non verifie')


def performance(row):
    """Utiliser les valeurs brutes pour éviter qu'un arrondi inverse la décision."""
    views, baseline, ratio = (row[key] for key in ('vues_j7', 'mediane_compte', 'rapport'))
    if (views and not re.fullmatch(r'[0-9]+', views)) or any(
            x and not re.fullmatch(r'[0-9]+(?:\.[0-9]+)?', x) for x in (baseline, ratio)):
        raise ValueError('Valeurs numériques invalides')
    if not views or not baseline or Decimal(baseline) == 0:
        if ratio:
            raise ValueError('Rapport sans vues J+7 ou sans médiane positive')
        return None
    exact = Decimal(views) / Decimal(baseline)
    if ratio and abs(exact - Decimal(ratio)) > Decimal('0.005'):
        raise ValueError('Rapport incohérent avec les vues J+7 et la médiane')
    return exact


def load(path):
    rows = []
    seen = set()
    with path.open(newline='', encoding='utf-8-sig') as stream:
        reader = csv.DictReader(stream, strict=True)
        if reader.fieldnames != FIELDS:
            raise ValueError('En-tête inattendu. Colonnes requises pour le bilan musical ' + ','.join(FIELDS))
        for raw in reader:
            try:
                if None in raw or None in raw.values():
                    raise ValueError('Nombre de colonnes incorrect')
                row = {key: value.strip() for key, value in raw.items()}
                day = date.fromisoformat(row['date'])
                if day.isoformat() != row['date'] or row['compte'] not in ACCOUNTS:
                    raise ValueError('Date ou compte invalide')
                versioned = re.fullmatch(r'C[0-9]{3,} v[1-9][0-9]*', row['slideshow'])
                if not versioned or row['mode'] not in MODES:
                    raise ValueError('Référence ou mode invalide')
                key = (day, row['compte'])
                if key in seen:
                    raise ValueError('Deux lignes pour le même compte le même jour')
                seen.add(key)
                rows.append(dict(row, day=day, ratio=performance(row)))
            except ValueError as error:
                raise ValueError(f'Ligne {reader.line_num} · {error}') from error
    return sorted(rows, key=lambda r: (r['day'], r['compte']))


def report(rows, today):
    count = Counter()
    by_mode = {mode: [] for mode in MODES}
    by_mood = defaultdict(list)
    last = {}
    lines = [f'Bilan TikTok au {today} · Europe/Zurich']
    for row in rows:
        age = (today - row['day']).days
        if age < 0:
            continue
        account, mood = row['compte'], row['ambiance'].casefold()
        # A confirmed missing soundtrack cannot measure the effect of either mode.
        title = row['chanson'].casefold()
        if title == 'sans musique' or (title.startswith('original sound') and not known(row['artiste'])):
            lines.append(f"Sans musique · {account} {row['slideshow']} · contrôler le prochain envoi")
            continue
        count[account] += 1
        if known(row['chanson']) and known(row['artiste']):
            track = tuple(' '.join(row[k].casefold().split()) for k in ('chanson', 'artiste'))
            ref = f"{row['date']} {account} {row['slideshow']}"
            for brand in ACCOUNTS:
                prior = last.get((brand, track))
                if prior and (row['day'] - prior['day']).days < (7 if brand == account else 1):
                    lines.append(f"Répétition · {prior['date']} {brand} {prior['slideshow']} et {ref}")
            last[account, track] = row
            if age < 7:
                lines.append(f"Rotation · {ref} · {row['chanson']} — {row['artiste']}")
        if age < 7:
            continue
        if known(mood):
            # Une mesure manquante interrompt une série de contre-performances.
            by_mood[account, mood].append(row['ratio'])
        if row['ratio'] is not None:
            by_mode[row['mode']].append(row['ratio'])

    for account in ACCOUNTS:
        n = count[account]
        lines.append(f'{account} · {n} entrées · prochain essai au rang {n - n % 5 + 5}')
    for (account, mood), values in sorted(by_mood.items()):
        above = sum(v is not None and v > 1 for v in values)
        if len(values) >= 3 and all(v is not None and v < 1 for v in values[-3:]):
            lines.append(f'{account} · arrêter {mood} · trois rapports consécutifs sous 1')
        elif above >= 3:
            lines.append(f'{account} · renforcer {mood} · {above} rapports au-dessus de 1')

    auto, chosen = (by_mode[m] for m in MODES)
    lines.append(f'Rapports J+7 exploitables · auto {len(auto)} · choisie {len(chosen)}')
    if min(len(auto), len(chosen)) < 10:
        lines.append('Comparaison en attente de 10 mesures par mode.')
    else:
        a, b = median(auto), median(chosen)
        lines.append(f'Médianes des rapports · auto {a:.4f} · choisie {b:.4f}')
        if b <= a:
            lines.append('Rester en auto et arrêter la recherche.')
        else:
            lines.append('Conserver la sélection dans le Top 100 de Metricool.')
    return '\n'.join(lines)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--csv', type=Path, default=DEFAULT_CSV)
    parser.add_argument('--date', type=date.fromisoformat, default=datetime.now(ZoneInfo('Europe/Zurich')).date())
    args = parser.parse_args()
    try:
        print(report(load(args.csv), args.date))
    except (OSError, ValueError, csv.Error) as error:
        parser.error(str(error))
