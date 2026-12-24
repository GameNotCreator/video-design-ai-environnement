"""Validate carousel proposals and build the client-side index. Never approve or schedule anything."""
from pathlib import Path
from datetime import date
import json
import re

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'docs/dashboard/carousel-data.js'
KEYS = ['id','version','date','brand','topic','title','status','images','aiGenerated']
BRANDS = {'Welockin','Welockin2','Welockin3','Welockin4'}


def check(file):
    data = json.loads(file.read_text(encoding='utf-8'))
    row = {key: data[key] for key in KEYS}
    if not re.fullmatch('C[0-9]{3,}', row['id']) or type(row['version']) is not int or row['version'] < 1:
        raise ValueError(f'{file}: invalid id/version')
    if row['brand'] not in BRANDS or row['status'] not in {'pending','accepted','rejected'}:
        raise ValueError(f'{file}: invalid brand or decision')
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
    items.sort(key=lambda r: (-date.fromisoformat(r['date']).toordinal(), int(r['id'][1:]), -r['version']))
    if not items:
        raise ValueError('Empty working tree for carousels')
    DATA.write_text('window.WLI_CAROUSELS = '+json.dumps(items,ensure_ascii=False,indent=2).replace('</','<\\/')+';\n', encoding='utf-8')
    print(f'{len(items)} carrousels, {sum(row["status"]=="pending" for row in items)} à examiner')


if __name__ == '__main__':
    build()
