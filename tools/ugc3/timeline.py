"""ugc3 step 1: cut list -> voice, words and frame counts of each edit. Writes tools/remotion/src/ugc3/timeline.json and
UGC3_WORK/cut/<id>.wav. Env: UGC3_WORK (needs raw/<clip>.mp4 and raw/<clip>.words.json from faster-whisper).
A segment = (name, in, out[, mute_from]) in seconds of the client's clip; sp = playback speed (voice and picture together)."""
import json, os, subprocess
W = os.environ['UGC3_WORK'] + '/'; R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')) + '/'
E = {
 '160': ('rival', 1.05, [('right', .37, 3.48), ('same', 3.94, 6.88), ('tiktok', 7.38, 9.76), ('deep', 10.10, 12.36), ('diff', 12.89, 14.74), ('lock', 15.08, 17.20), ('break', 17.40, 19.10), ('win', 19.67, 21.54), ('cta', 22.42, 24.38)]),
 '161': ('toxic', 1.04, [('toxic', .37, 3.68), ('wakes', 4.13, 6.50), ('love', 6.94, 8.70), ('nothing', 9.46, 11.02), ('so', 11.80, 12.38), ('ex', 12.80, 14.90), ('cut', 15.25, 16.46), ('locks', 17.16, 20.13), ('late', 20.53, 22.10, 21.245), ('best', 23.51, 25.06), ('cta', 25.48, 27.42)]),
 '162': ('tuition', 1.04, [('pay', .26, 2.46), ('thousands', 3.14, 4.02), ('some', 4.27, 8.74), ('dance', 9.07, 12.60), ('furious', 13.29, 15.20), ('cage', 15.51, 19.28), ('future', 20.88, 23.96), ('cta', 25.62, 26.42)]),
 '163': ('parents', 1.0, [('mum', .22, 2.90), ('twelve', 3.26, 4.24), ('waste', 4.70, 8.12), ('guilt', 8.72, 10.72), ('now', 11.40, 11.88), ('sit', 12.26, 13.60), ('locked', 13.86, 17.50), ('hour', 18.04, 21.02), ('bought', 21.86, 24.00), ('cta', 24.98, 26.04)]),
 '164': ('adhd', 1.05, [('adhd', .37, 3.98), ('delete', 4.29, 7.76), ('exam', 8.15, 10.97), ('with', 11.35, 12.48), ('box', 12.70, 14.78), ('until', 15.09, 17.05), ('unbox', 17.44, 19.00), ('sounds', 19.29, 22.50), ('helps', 22.74, 24.38), ('cta', 26.30, 27.36)]),
 '165': ('habits', 1.04, [('say', .62, 1.52), ('had', 2.10, 3.38), ('eating', 3.94, 5.44), ('focus', 5.62, 6.66), ('motiv', 6.77, 7.82), ('study', 8.65, 10.78), ('block', 11.98, 14.92), ('until', 16.08, 17.59), ('code', 17.88, 20.19), ('cheat', 20.72, 23.61), ('back', 24.08, 26.88), ('cta', 27.81, 29.44)]),
 '166': ('uni', 1.06, [('top', 3.04, 8.85), ('app', 1.32, 2.62), ('comp', 9.03, 11.37), ('rank', 11.55, 18.70), ('students', 19.09, 23.33), ('turn', 23.98, 25.08), ('join', 25.39, 27.28), ('shine', 27.33, 28.32)]),
}
# what the captions show: spelling fixes of the transcription, and words softened for TikTok
SHOW = {'porn': 'p███', 'shit': 'sh*t', 'Join.': 'Join', 'break': 'break', 'US,': 'US,', 'gonna': 'gonna'}
def tidy(ws):
    o = []
    for w, a, b in ws:
        if w.startswith('-') and o: o[-1] = [o[-1][0] + w, o[-1][1], b]; continue
        if w == 'up' and o and o[-1][0] == 'break': o[-1] = ['breakup', o[-1][1], b]; continue
        o.append([SHOW.get(w, w), a, b])
    return o
PATCH = {('tuition', 'Thousands.'): [3.20, 3.94]}
O = {}; os.makedirs(W + 'cut', exist_ok=True)
for n, (clip, sp, segs) in E.items():
    ws = json.load(open(W + f'raw/{clip}.words.json')); used = set(); t = 0
    for w in ws:
        if w[2] - w[1] < .03: w[1:3] = PATCH.get((clip, w[0]), w[1:3])  # words the aligner squeezed to nothing
    words = []; sg = []; fg = ''; la = ''
    for i, s in enumerate(segs):
        name, a, b = s[:3]; mute = s[3] if len(s) > 3 else None
        nf = round((b - a) / sp * 30); T = nf / 30
        for j, w in enumerate(ws):
            if j not in used and min(w[2], mute or b) - max(w[1], a) > min(.06, .5 * (w[2] - w[1])): used.add(j); words.append([w[0], round(max(t, t + (w[1] - a) / sp), 3), round(min(t + T, t + (w[2] - a) / sp), 3)])
        sg.append([name, round(t, 4), round(t + T, 4), a, b])
        fo = f",afade=t=out:st={(mute - a) / sp - .03:.4f}:d=0.03" if mute else ''
        fg += f"[0:a]atrim=start={a}:end={b},asetpts=PTS-STARTPTS,aresample=48000,atempo={sp},apad=whole_dur={T:.5f},atrim=duration={T:.5f},afade=t=in:d=0.012,afade=t=out:st={T - .025:.4f}:d=0.025{fo}[a{i}];"; la += f'[a{i}]'; t += T
    O[n] = dict(clip=clip, sp=sp, end=round(t, 4), frames=round(t * 30), segs=sg, words=tidy(words))
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', W + f'raw/{clip}.mp4', '-filter_complex', fg + la + f'concat=n={len(segs)}:v=0:a=1[a]', '-map', '[a]', '-ac', '1', '-c:a', 'pcm_s16le', W + f'cut/{n}.wav'], check=True)
    print(n, clip, round(t, 2), ' '.join(f'{x[0]}@{x[1]:.2f}' for x in sg)); print('    ', ' '.join(f'{w[0]}@{w[1]:.2f}' for w in words))
os.makedirs(R + 'tools/remotion/src/ugc3', exist_ok=True); json.dump(O, open(R + 'tools/remotion/src/ugc3/timeline.json', 'w'), ensure_ascii=False)
