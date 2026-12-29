#!/usr/bin/env python3
"""Coupe les rushs sur les mots, sans accélérer la voix.
  couper.py proposer rush1.mp4:mots1.json [rush2.mp4:mots2.json …] coupes.json [--pause 0.35]
  couper.py monter coupes.json monte.mp4 [--ips 30] [--fluide]
`proposer` découpe aux silences, garde une pause naturelle, repère reprises et hésitations. Relire coupes.json (ordre, garder,
zoom, coupe : modifiables), puis `monter` : écrit monte.mp4 (1080x1920) et monte.mots.json, les mots recalés sur le montage."""
import argparse, json, os, re, subprocess, sys
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('action', choices=['proposer', 'monter']); a.add_argument('f', nargs='+'); a.add_argument('--pause', type=float, default=.35); a.add_argument('--silence', type=float, default=.45); a.add_argument('--ips', type=int, default=30); a.add_argument('--fluide', action='store_true', help='images intermédiaires calculées (24 -> 30 i/s), lent'); a = a.parse_args()
norme = lambda s: re.sub(r"[^\w']", '', s.lower())
def proposer(sources, sortie):
    S = []
    for x in sources:
        clip, mots = x.rsplit(':', 1); M = json.load(open(mots)); g = []; fin = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', clip], capture_output=True, text=True).stdout or sys.exit(f'✗ illisible : {clip}'))
        for i, m in enumerate(M):
            if g and (m[1] - g[-1][2] > a.silence): S.append((clip, mots, g, m[1])); g = []
            g.append(m)
        if g: S.append((clip, mots, g, min(fin, g[-1][2] + a.pause) + .05))
    O = []
    for k, (clip, mots, g, suite) in enumerate(S):
        t = ' '.join(m[0] for m in g); n = []; deb = [norme(m[0]) for m in g][:3]
        if any([norme(m[0]) for m in s[2]][:3] == deb and len(deb) == 3 for s in S[k + 1:k + 4]): n.append('reprise : une prise suivante commence pareil')
        if h := [m[0] for m in g if norme(m[0]) in ('euh', 'heu', 'hum', 'um', 'uh', 'erm', 'mh')]: n.append('hésitation : ' + ' '.join(h))
        if len(g) == 1 and g[0][2] - g[0][1] < .25: n.append('mot isolé')
        O.append(dict(source=clip, mots=mots, de=round(max(0, g[0][1] - .06), 3), a=round(min(g[-1][2] + a.pause, max(g[-1][2], suite - .05)), 3), texte=t, garder=not (n and n[0].startswith('reprise')), zoom=1.0 if len(O) % 2 == 0 else 1.07, note=' ; '.join(n)))
    json.dump(O, open(sortie, 'w'), ensure_ascii=False, indent=1); g = [o for o in O if o['garder']]
    for i, o in enumerate(O): print(f"{i:2} {'✓' if o['garder'] else '·'} {o['de']:7.2f}-{o['a']:7.2f}  {o['texte'][:90]}" + (f"   ! {o['note']}" if o['note'] else ''))
    print(f"{len(g)} morceaux gardés, {sum(o['a'] - o['de'] for o in g):.1f} s -> {sortie}")
def monter(plan, sortie):
    C = [c for c in json.load(open(plan)) if c.get('garder', True)]; E, fg, la, M, t = [], '', '', [], 0; src = list(dict.fromkeys(c['source'] for c in C)); I = sum((['-i', s] for s in src), [])
    if not C: sys.exit('✗ rien à monter')
    for i, c in enumerate(C):
        n = round((c['a'] - c['de']) * a.ips); T = n / a.ips; z = c.get('zoom', 1); k = src.index(c['source']); w, h = 2 * round(540 * z), 2 * round(960 * z)
        f = f"minterpolate=fps={a.ips}:mi_mode=mci:mc_mode=aobmc:vsbmc=1" if a.fluide else f'fps={a.ips}'
        fg += f"[{k}:v]trim={max(0, c['de'] - .1):.4f}:{c['a'] + .2:.4f},setpts=PTS-STARTPTS-{min(.1, c['de']):.4f}/TB,{f},trim=start=0,setpts=PTS-STARTPTS,scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920:(iw-1080)/2:(ih-1920)*0.35,setsar=1,tpad=stop_mode=clone:stop_duration=1,trim=end_frame={n},setpts=PTS-STARTPTS,format=yuv420p[v{i}];"
        fg += f"[{k}:a]atrim={c['de']:.4f}:{c['a']:.4f},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=mono,apad=whole_dur={T:.5f},atrim=duration={T:.5f},afade=t=in:d=0.012,afade=t=out:st={max(0, T - .025):.4f}:d=0.025[a{i}];"; la += f'[v{i}][a{i}]'
        for m in json.load(open(c['mots'])):
            mi = (m[1] + m[2]) / 2
            if c['de'] <= mi < c['a']: M.append([m[0], round(max(t, t + m[1] - c['de']), 3), round(min(t + T, t + m[2] - c['de']), 3)])
        c['montage'] = [round(t, 3), round(t + T, 3)]; t += T
    p = subprocess.run(['ffmpeg', '-y', '-v', 'error', *I, '-filter_complex', fg + la + f'concat=n={len(C)}:v=1:a=1[v][a]', '-map', '[v]', '-map', '[a]', '-r', str(a.ips), '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'pcm_s16le' if sortie.endswith('.mov') else 'aac', '-b:a', '256k', sortie], capture_output=True, text=True)
    if p.returncode: sys.exit('✗ ffmpeg : ' + p.stderr[-800:])
    b = os.path.splitext(sortie)[0]; json.dump(M, open(b + '.mots.json', 'w'), ensure_ascii=False); json.dump([dict(debut=c['montage'][0], fin=c['montage'][1], texte=c['texte']) for c in C], open(b + '.plans.json', 'w'), ensure_ascii=False, indent=1)
    print(f'{t:.2f} s, {len(C)} plans, {len(M)} mots -> {sortie}, {b}.mots.json, {b}.plans.json')
proposer(a.f[:-1], a.f[-1]) if a.action == 'proposer' else monter(*a.f[:2])
