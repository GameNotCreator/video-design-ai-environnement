#!/usr/bin/env python3
"""Habille un montage : titre dès la première image, sous-titres mot à mot, inserts (appli, plan de coupe), carte de fin, son.
usage : habiller.py montage.json sortie.mp4      (chemins relatifs au dossier de montage.json)
montage.json : {
  "video": "monte.mp4", "mots": "monte.mots.json",
  "titre": {"texte": "Ton cerveau\\nne décroche plus", "fin": 3.0, "y": 330},
  "sous_titres": {"y": 1180, "taille": 78, "couleur": "#ffffff", "actif": "#ffd23f", "mots_par_ligne": 4, "corriger": {"Lumain": "Lumen"}},
  "inserts": [{"de": 6.2, "a": 8.4, "fichier": "appli.mp4", "mode": "plein"}, {"de": 9, "a": 11, "fichier": "capture.png", "mode": "carte"}],
  "masquer": [{"de": 1.0, "a": 2.0, "x": 60, "y": 900, "l": 400, "h": 120}],
  "fin": {"fichier": "carte_fin.png", "duree": 2.5},
  "son": {"voix": "voix.wav", "musique": {"fichier": "m.mp3", "drop": 31.2, "revelation": 6.2}, "effets": [[6.2, "whoosh"]]}
}
Sans "son", la voix de la vidéo est gardée et masterisée à -14 LUFS. mode : plein (tout l'écran) | carte (fenêtre au-dessus du visage flouté)."""
import json, os, re, subprocess, sys, tempfile
ICI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, ICI)
if len(sys.argv) < 3: sys.exit(__doc__)
J = json.load(open(sys.argv[1])); base = os.path.dirname(os.path.abspath(sys.argv[1])); P = lambda f: f if os.path.isabs(f) else os.path.join(base, f); out = os.path.abspath(sys.argv[2])
def duree(f): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout or 0)
D = duree(P(J['video'])) or sys.exit('✗ vidéo illisible'); fin = J.get('fin'); T = D + (fin['duree'] if fin else 0); err = []
if fin and fin['duree'] < 2: err.append('carte de fin de moins de 2 s')
tc = lambda t: f'{int(t // 3600)}:{int(t // 60) % 60:02}:{t % 60:05.2f}'; coul = lambda h: '&H00' + h[5:7] + h[3:5] + h[1:3] + '&'
S = J.get('sous_titres') or {}; y, ta, n = S.get('y', 1180), S.get('taille', 78), S.get('mots_par_ligne', 4); ti = J.get('titre')
if ti and not 210 <= ti.get('y', 330) <= 1248: err.append('titre hors de la zone sûre (y 210-1248)')
if S and not 210 <= y <= 1480: err.append('sous-titres hors de la zone sûre (y 210-1480)')
A = f"""[Script Info]
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding
Style: S,Poppins,{ta},{coul(S.get('couleur', '#ffffff'))},&H0,&H00101010,&H80000000,-1,0,0,0,100,100,0,0,1,6,2,5,60,140,0,1
Style: T,Poppins,{(ti or {}).get('taille', 92)},&H00101010,&H0,&H00FFFFFF,&H00FFFFFF,-1,0,0,0,100,100,-1,0,3,18,0,8,60,140,0,1
[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
"""
prop = lambda s: s.replace('{', '(').replace('}', ')').replace('\n', '\\N')
if ti:
    if len(max(ti['texte'].split('\n'), key=len)) > 20: err.append(f"titre : ligne de plus de 20 signes, elle sort de l'écran : « {max(ti['texte'].split(chr(10)), key=len)} »")
    A += f"Dialogue: 2,{tc(0)},{tc(ti.get('fin', 3))},T,,0,0,0,,{{\\pos(500,{ti.get('y', 330)})}}{prop(ti['texte'])}\n"
if S:
    M = [[S.get('corriger', {}).get(re.sub(r"[^\w'’-]", '', m[0]), m[0]), m[1], m[2]] for m in json.load(open(P(J['mots'])))]; L, c = [], []
    for m in M:   # une ligne s'arrête à une ponctuation, une pause ou quand elle est pleine
        if c and (len(c) >= n or m[1] - c[-1][2] > .5 or re.search(r'[.!?,;:]$', c[-1][0]) or len(' '.join(x[0] for x in c + [m])) > 1500 / ta): L.append(c); c = []
        c.append(m)
    if c: L.append(c)
    for i, c in enumerate(L):
        stop = min(c[-1][2] + .35, L[i + 1][0][1] if i + 1 < len(L) else D)
        for k, m in enumerate(c):
            u, v = m[1] if k else max(0, m[1] - .04), c[k + 1][1] if k + 1 < len(c) else stop
            if v > u: A += f"Dialogue: 1,{tc(u)},{tc(v)},S,,0,0,0,,{{\\pos(500,{y})}}" + ' '.join((f"{{\\c{coul(S.get('actif', '#ffd23f'))}}}" if j == k else '') + prop(x[0]) + ('{\\r}' if j == k else '') for j, x in enumerate(c)) + '\n'
for i in J.get('inserts', []):
    if not os.path.exists(P(i['fichier'])): err.append(f"insert introuvable : {i['fichier']}")
    if i['a'] - i['de'] < .8: err.append(f"insert de {i['a'] - i['de']:.1f} s : on n'a pas le temps de le voir")
if err: [print('✗ ' + e) for e in err]; sys.exit(1)
tmp = tempfile.mkdtemp(); open(f'{tmp}/t.ass', 'w', encoding='utf-8').write(A); I = ['-i', P(J['video'])]; fg = '[0:v]setsar=1,format=yuv420p[b0];'; k = 1; b = 'b0'
for q, m in enumerate(J.get('masquer', [])):
    e = f"enable='between(t,{m['de']},{m['a']})'"; fg += f"[{b}]split[m{q}a][m{q}b];[m{q}b]crop={m['l']}:{m['h']}:{m['x']}:{m['y']},boxblur=28:3[m{q}c];[m{q}a][m{q}c]overlay={m['x']}:{m['y']}:{e}[k{q}];"; b = f'k{q}'
for i in J.get('inserts', []):
    img = re.search(r'\.(png|jpe?g|webp)$', i['fichier'], re.I); L = i['a'] - i['de']; I += (['-loop', '1', '-framerate', '30', '-t', f'{L:.3f}'] if img else ['-ss', str(i.get('depuis', 0)), '-t', f'{L:.3f}']) + ['-i', P(i['fichier'])]; e = f"enable='between(t,{i['de']},{i['a'] - .001})'"; t = f"fps=30,setpts=PTS-STARTPTS+{i['de']}/TB,setsar=1"
    if i.get('mode', 'plein') == 'plein': fg += f"[{k}:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,{t}[i{k}];[{b}][i{k}]overlay=0:0:{e}:eof_action=pass[b{k}];"
    else: fg += f"[{b}]split[f{k}a][f{k}b];[f{k}b]gblur=26,eq=brightness=-0.12[f{k}c];[f{k}a][f{k}c]overlay=0:0:{e}[f{k}d];[{k}:v]scale=820:820:force_original_aspect_ratio=decrease,pad=iw+16:ih+16:8:8:white,{t}[i{k}];[f{k}d][i{k}]overlay=(1000-w)/2:300:{e}:eof_action=pass[b{k}];"
    b = f'b{k}'; k += 1
esc = lambda f: f.replace('\\', '/').replace(':', '\\:').replace("'", "\\'"); fg += f"[{b}]subtitles=filename='{esc(tmp)}/t.ass':fontsdir='{esc(os.path.join(ICI, '..', 'assets', 'polices'))}',fps=30,format=yuv420p[p];"; b = 'p'
if fin: I += ['-loop', '1', '-framerate', '30', '-t', str(fin['duree']), '-i', P(fin['fichier'])]; fg += f"[{k}:v]scale=1080:1920:force_original_aspect_ratio=decrease:out_color_matrix=bt709:out_range=tv,pad=1080:1920:-1:-1:color={fin.get('fond', 'black')},setsar=1,fps=30,format=yuv420p[z];[p][z]concat=n=2:v=1:a=0[q];"; b = 'q'
import mixer
N = dict(dur=T, voix=J.get('son', {}).get('voix', J['video']), **{x: v for x, v in J.get('son', {}).items() if x != 'voix'}); N.setdefault('fin', D)
if not J.get('son', {}).get('chaine_voix') and J.get('son', {}).get('voix'): N['chaine_voix'] = 'anull'   # déjà traitée par moduler_voix.py
mixer.ecrire(mixer.mixer(N, base), f'{tmp}/m.wav')
r = subprocess.run(['ffmpeg', '-y', '-v', 'error', *I, '-i', f'{tmp}/m.wav', '-filter_complex', fg.rstrip(';'), '-map', f'[{b}]', '-map', f'{k + (1 if fin else 0)}:a', '-t', f'{T:.3f}', '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'medium', '-crf', '20', '-maxrate', '9M', '-bufsize', '18M', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], capture_output=True, text=True)
if r.returncode: sys.exit('✗ ffmpeg : ' + r.stderr[-900:])
print(f'✓ {out} : {T:.2f} s, {len(J.get("inserts", []))} insert(s)')
