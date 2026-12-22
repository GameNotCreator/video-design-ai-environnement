"""ugc3 step 3b: gather UGC3_WORK/head_<id>.json -> tools/remotion/src/ugc3/head.json (head centre x, top, face y per phrase)."""
import glob, json, os, re
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')) + '/'
FACE = {'160': 350, '161': 280, '162': 520, '163': 420, '164': 380, '165': 420, '166': 400}  # from hair top to nose, per clip
O = {}
for f in sorted(glob.glob(os.environ['UGC3_WORK'] + '/head_*.json')):
    n = re.search(r'_(\d+)\.json', f)[1]; O[n] = {k: [x, y, y + (FACE[n] + (110 if n == '160' and y < 200 else 0))] for k, (x, y, _) in json.load(open(f)).items()}
json.dump(O, open(R + 'tools/remotion/src/ugc3/head.json', 'w')); print(*O)
