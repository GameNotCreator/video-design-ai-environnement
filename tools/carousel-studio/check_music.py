"""Check a TikTok slideshow's automatic music before a named track is set. Read-only."""
import argparse
import json
import sys
from datetime import date

BRANDS = {8360223: 'Welockin', 8497660: 'Welockin2', 8650494: 'Welockin3'}


def check(post, day, expected_id=None):
    """Inspect the outgoing info object or a getScheduledPosts row. Never infer a default."""
    if not isinstance(post, dict):
        raise ValueError('Objet Metricool attendu')
    if post.get('draft') is not False or post.get('autoPublish') is not True:
        raise ValueError('Brouillon ou publication automatique non confirmée')
    when = post.get('publicationDate') or {}
    if when.get('timezone') != 'Europe/Zurich' or when.get('dateTime') != f'{day.isoformat()}T18:00:00':
        raise ValueError('Date ou horaire inattendu')
    tt = [x for x in post.get('providers', []) if x.get('network') == 'tiktok']
    if len(tt) != 1:
        raise ValueError('Destination TikTok non confirmée')
    if expected_id is not None:
        if str(post.get('id')) != str(expected_id) or tt[0].get('status') != 'PENDING':
            raise ValueError('Envoi introuvable, déjà traité ou statut inattendu')
    media = post.get('media') or []
    if not isinstance(media, list) or len(media) != 3 or len(set(media)) != 3 or not all(
            m.split('?')[0].lower().endswith(('.jpg', '.jpeg')) for m in media):
        raise ValueError('Trois JPEG distincts attendus')
    if (post.get('tiktokData') or {}).get('autoAddMusic') is not True:
        raise ValueError('tiktokData.autoAddMusic absent ou différent de true')


def protected(brand, day):
    return brand == 8360223 and date(2026, 12, 26) <= day <= date(2026, 12, 29)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--brand', required=True, type=int, choices=BRANDS)
    parser.add_argument('--date', required=True, type=date.fromisoformat)
    parser.add_argument('--id', type=int, help='ID du post relu. Sans ID, vérifier le projet avant création.')
    args = parser.parse_args()
    try:
        frozen = protected(args.brand, args.date)
        if frozen and args.id is None:
            raise ValueError('Créneau officiel protégé. Aucun ajout ni changement.')
        check(json.load(sys.stdin), args.date, args.id)
    except (ValueError, AttributeError, TypeError) as exc:
        parser.error(str(exc))
    print(BRANDS[args.brand], args.date, '· autoAddMusic=true',
          '· lecture seule, créneau protégé' if frozen else '· vérifié')
