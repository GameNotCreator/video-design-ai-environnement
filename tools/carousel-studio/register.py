"""Validate carousel proposals and build the client-side index. Never approve or schedule anything."""
from pathlib import Path
from datetime import date
import json
import re

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'docs/dashboard/carousel-data.js'
KEYS = ['id','version','date','brand','topic','title','status','images','aiGenerated']
SECONDARY_BRANDS = {'Welockin2', 'Welockin3', 'Welockin4'}
BRANDS = {'Welockin'} | SECONDARY_BRANDS


def check(file):
    data = json.loads(file.read_text(encoding='utf-8'))
    row = {key: data[key] for key in KEYS}
    if not re.fullmatch('C[0-9]{3,}', row['id']) or type(row['version']) is not int or row['version'] < 1:
        raise ValueError(f'{file}: invalid id/version')
    if row['brand'] not in BRANDS or row['status'] not in {'pending','accepted','rejected'}:
        raise ValueError(f'{file}: invalid brand or decision')
    # Distribution is opt-in per proposal. Never infer it from the account alone.
    if 'distribution' in data:
        if data['distribution'] != 'automatic' or row['brand'] not in SECONDARY_BRANDS:
            raise ValueError(f'{file}: automatic distribution is for secondary accounts only')
        if row['status'] != 'pending' or 'decision' in data:
            raise ValueError(f'{file}: automatic distribution conflicts with an individual decision')
        row['distribution'] = data['distribution']
    date.fromisoformat(row['date'])
    if len(row['images']) != 3 or len(set(row['images'])) != 3:
        raise ValueError(f'{file}: expected three different images')
    for src in row['images']:
        local = (ROOT / src).resolve()
        if not (local.is_file() and local.parent == file.parent and local.suffix in {'.jpg','.png'} and local.stat().st_size > 1024):
            raise ValueError(f'{file}: invalid image {src}')
    row['caption'] = (file.parent / 'caption.txt').read_text(encoding='utf-8').strip()
    if not row['caption'] or not row['title'] or re.search(r'(?i)\b(free|nuclear lock|soft lock)\b|[\w.+-]+@[\w-]+\.',row['title']+' '+row['caption']):
        raise ValueError(f'{file}: check public text')
    return row


def build():
    items = [check(file) for file in (ROOT/'carousels').rglob('proposal.json')]
    if len({(r['id'], r['version']) for r in items}) != len(items):
        raise ValueError('Repeated carousel id and version')
    items.sort(key=lambda r: (-date.fromisoformat(r['date']).toordinal(), r['status'] != 'pending',
                              r.get('distribution') == 'automatic', int(r['id'][1:]), -r['version']))
    if not items:
        raise ValueError('Empty working tree for carousels')
    DATA.write_text('window.WLI_CAROUSELS = '+json.dumps(items,ensure_ascii=False,indent=2).replace('</','<\\/')+';\n', encoding='utf-8')
    automatic = sum(row.get('distribution') == 'automatic' for row in items)
    review = sum(row['status'] == 'pending' for row in items) - automatic
    print(f'{len(items)} carrousels, {review} à examiner, {automatic} en diffusion automatique')


if __name__ == '__main__':
    build()
