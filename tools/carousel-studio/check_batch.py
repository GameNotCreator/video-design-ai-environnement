"""Check a daily set of new UK carousels. Read-only, independent of review or publication."""
import argparse
from collections import Counter
from datetime import date, datetime
from hashlib import sha256
import json
import re
import subprocess
from zoneinfo import ZoneInfo
from register import BRANDS, ROOT, check


def key(text):
    return re.sub(r'[\W_]+', '', text.casefold())


def batch(day):
    rows = []
    previous = set()
    root = ROOT / 'carousels'
    for path in root.rglob('proposal.json'):
        data = json.loads(path.read_text(encoding='utf-8'))
        if path.is_relative_to(root / day) and data['version'] == 1:
            row = check(path)
            if row['date'] != day or path.parent.name != row['id']:
                raise ValueError(f'Date ou dossier incohérent pour {path}')
            rows.append(row)
        elif data['date'] <= day and data['version'] == 1:
            previous.add(key(data['title']))
    return rows, previous


def validate(rows, previous):
    errors = []
    counts = Counter(r['brand'] for r in rows)
    for brand in sorted(BRANDS):
        print(f'{brand}: {counts[brand]}/5')
        if counts[brand] != 5:
            errors.append(f'{brand}: {counts[brand]} au lieu de 5')
    for field in ['id', 'title', 'caption']:
        if len({key(row[field]) for row in rows}) != len(rows):
            errors.append(f'Doublon dans {field}')
    covers = set()
    for row in rows:
        if key(row['title']) in previous:
            errors.append(f"{row['id']}: accroche déjà utilisée")
        for index, src in enumerate(row['images']):
            path = ROOT / src
            size = subprocess.check_output(['magick', 'identify', '-ping', '-format', '%wx%h', str(path)], text=True)
            if size != '1080x1350':
                errors.append(f'{src}: {size}')
            if index == 0:
                fingerprint = sha256(path.read_bytes()).digest()
                if fingerprint in covers:
                    errors.append(f'{src}: couverture en double')
                covers.add(fingerprint)
    return errors


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('day', nargs='?', type=date.fromisoformat, default=datetime.now(ZoneInfo('Europe/Zurich')).date())
    day = cli.parse_args().day.isoformat()
    rows, previous = batch(day)
    errors = validate(rows, previous)
    if errors:
        raise SystemExit('\n'.join(errors))
    print(f'{day} · {len(rows)} carrousels, {3 * len(rows)} images · PASS')
