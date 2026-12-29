#!/usr/bin/env python3
"""Monte images et clips sur une voix : chaque plan commence sur un mot, puis habille (titre, sous-titres, son, fin).
usage : monter_sur_voix.py plan.json sortie.mp4            (chemins relatifs au dossier de plan.json ; exemple : assets/plan.exemple.json)
plan : {"voix": …, "mots": …, "plans": [{"sur": "premiers mots dits", "fichier": "x.jpg|x.mp4", "mouvement": "avant|arriere|gauche|droite|fixe", "depuis": 0}],
        "titre", "sous_titres", "fin", "musique" (comme habiller.py), "effets": [["mots dits", "whoosh"]], "revelation": "mots dits"}"""
import json, os, re, subprocess, sys, tempfile, unicodedata
if len(sys.argv) < 3: sys.exit(__doc__)
J = json.load(open(sys.argv[1], encoding='utf-8')); base = os.path.dirname(os.path.abspath(sys.argv[1])); P = lambda f: f if os.path.isabs(f) else os.path.join(base, f); ICI = os.path.dirname(os.path.abspath(__file__)); err = []
n = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode()); M = json.load(open(P(J['mots']), encoding='utf-8')); K = [n(m[0]) for m in M]
def heure(ph, apres=0):
    q = [n(w) for w in ph.split() if n(w)]
    for i in range(apres, len(K) - len(q) + 1):
        if q and K[i:i + len(q)] == q: return i, M[i][1]
    err.append(f'introuvable dans la voix (dans cet ordre) : « {ph} »'); return apres, 0
def dur(f): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip() or 0)
D = dur(P(J['voix'])) + .3; i, H = 0, []
for k, p in enumerate(J['plans']):
    i, t = heure(p['sur'], i) if k else (0, 0); H.append(max(0, t - .06) if k else 0); i += k > 0
    if not os.path.exists(P(p['fichier'])): err.append(f"fichier absent : {p['fichier']}")
H.append(D)
for k, p in enumerate(J['plans']):
    d = H[k + 1] - H[k]
    if d < .7 and not err: err.append(f'plan {k + 1} : {d:.2f} s, trop court pour être vu')
    elif d > 5: print(f'! plan {k + 1} : {d:.1f} s sans changement, ajouter un plan ou un insert')
EF = [[round(heure(e[0])[1], 3) if isinstance(e[0], str) else e[0], *e[1:]] for e in J.get('effets', [])]; rev = heure(J['revelation'])[1] if J.get('revelation') else None
if err: [print('✗ ' + e) for e in err]; sys.exit(1)
tmp = tempfile.mkdtemp(); F = []; X = 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p'; q = lambda t: round(t * 30)
for k, p in enumerate(J['plans']):
    N = q(H[k + 1]) - q(H[k]); f = P(p['fichier']); o = f'{tmp}/{k:03}.mp4'
    if re.search(r'\.(png|jpe?g|webp)$', f, re.I):
        u = f'(on/{max(1, N - 1)})'; z, x, y = dict(avant=(f'1+0.10*{u}', 'iw/2-iw/zoom/2', 'ih/2-ih/zoom/2'), arriere=(f'1.10-0.10*{u}', 'iw/2-iw/zoom/2', 'ih/2-ih/zoom/2'), gauche=('1.10', f'(iw-iw/zoom)*(1-{u})', 'ih/2-ih/zoom/2'), droite=('1.10', f'(iw-iw/zoom)*{u}', 'ih/2-ih/zoom/2'), fixe=('1', '0', '0'))[p.get('mouvement', 'avant' if k % 2 == 0 else 'arriere')]
        c = ['-i', f, '-vf', f"scale=2160:3840:force_original_aspect_ratio=increase:flags=lanczos,crop=2160:3840,zoompan=z='{z}':x='{x}':y='{y}':d={N}:s=1080x1920:fps=30,setsar=1,{X}"]
    else:
        L = dur(f) - p.get('depuis', 0)
        if L + .05 < N / 30: print(f"! plan {k + 1} : clip de {L:.1f} s pour {N / 30:.1f} s, dernière image tenue")
        c = ['-ss', str(p.get('depuis', 0)), '-i', f, '-an', '-vf', f'scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,fps=30,tpad=stop_mode=clone:stop_duration={N / 30 + 1:.2f},setsar=1,{X}']
    r = subprocess.run(['ffmpeg', '-y', '-v', 'error', *c, '-frames:v', str(N), '-r', '30', '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', o], capture_output=True, text=True); F.append(o)
    if r.returncode: sys.exit(f'✗ plan {k + 1} : ' + r.stderr[-500:])
open(f'{tmp}/l.txt', 'w').writelines(f"file '{f}'\n" for f in F); subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{tmp}/l.txt', '-c', 'copy', f'{tmp}/base.mp4'], check=True)
S = dict(voix=P(J['voix']), effets=EF); mu = J.get('musique')
if mu: S['musique'] = {**mu, 'fichier': P(mu['fichier']), **({'revelation': rev} if rev is not None else {})}
G = dict(video=f'{tmp}/base.mp4', mots=P(J['mots']), son=S, **{k: J[k] for k in ('titre', 'sous_titres', 'inserts', 'fin') if k in J})
for v in G.get('inserts', []): v['fichier'] = P(v['fichier'])
if 'fin' in G: G['fin'] = {**G['fin'], 'fichier': P(G['fin']['fichier'])}
json.dump(G, open(f'{tmp}/montage.json', 'w'), ensure_ascii=False); print('plans : ' + ', '.join(f'{t:.2f}' for t in H)); sys.exit(subprocess.run([sys.executable, f'{ICI}/habiller.py', f'{tmp}/montage.json', sys.argv[2]]).returncode)
