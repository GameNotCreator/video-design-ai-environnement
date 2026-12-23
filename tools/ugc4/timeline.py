"""ugc4 step 1: cut list of the four edits of the "popcorn brain" take -> tools/remotion/src/ugc4/timeline.json and video/video-N/assets/voice.wav
A segment = (name, in, out) in seconds of the client's 720p take. Natural speed, his own pauses kept; the edits differ by order, not by pace.
usage: timeline.py <take.mp4> <words.json from faster-whisper>"""
import json, os, subprocess, sys
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')) + '/'
S = dict(doctors=(0, 4.36), stim=(4.36, 10.0), life=(7.785, 10.0), every=(10.2, 13.1), grab=(13.14, 14.88), focus=(14.98, 17.25), book=(17.26, 19.66), will=(19.70, 22.92),
         delete=(22.95, 25.43), why=(25.435, 27.443), set=(27.443, 30.62), laptop=(30.66, 34.05), try_=(34.06, 36.76), keep=(36.83, 39.62), cta=(39.68, 42.46))
E = {
 '172': ['doctors', 'stim', 'grab', 'focus', 'why', 'try_', 'keep', 'cta'],
 '173': ['delete', 'doctors', 'stim', 'grab', 'why', 'set', 'laptop', 'try_', 'keep', 'cta'],
 '174': ['doctors', 'stim', 'every', 'grab', 'focus', 'book', 'will', 'delete', 'why', 'set', 'laptop', 'try_', 'keep', 'cta'],
 '175': ['life', 'every', 'grab', 'doctors', 'focus', 'book', 'will', 'why', 'try_', 'keep', 'cta'],
}
# words of the take, corrected against the audio (whisper writes "doom scrolling", "WeLockin")
W = []
for w in json.load(open(sys.argv[2])):
    t = w['w'].strip()
    if t == 'scrolling' and W and W[-1][0] == 'doom': W[-1] = ['doomscrolling', W[-1][1], w['e']]; continue
    if t == 'scroll,' and W and W[-1][0] == 'doom': W[-1] = ['doomscroll,', W[-1][1], w['e']]; continue
    if t.lower() == 'day' and W and W[-1][0] == 'Every': W[-1] = ['Everyday', W[-1][1], w['e']]; continue
    W.append([t.replace('WeLockin', 'WeLockIn'), w['s'], w['e']])
O = {}
for n, L in E.items():
    t = 0; segs = []; words = []; fg = la = ''
    for i, k in enumerate(L):
        a, b = S[k]; nf = round((b - a) * 30); T = nf / 30; k = k.rstrip('_'); segs.append([k, round(t, 4), round(t + T, 4), a, round(a * 30)])
        words += [[w[0], round(max(t, t + w[1] - a), 3), round(min(t + T, t + w[2] - a), 3)] for w in W if a - .06 <= w[1] < b - .08]
        fg += f"[0:a]atrim=start={a}:end={b},asetpts=PTS-STARTPTS,aresample=48000,apad=whole_dur={T:.5f},atrim=duration={T:.5f},afade=t=in:d=0.008,afade=t=out:st={T - .02:.4f}:d=0.02[a{i}];"; la += f'[a{i}]'; t += T
    words[0][0] = words[0][0][0].upper() + words[0][0][1:]
    O[n] = dict(end=round(t, 4), frames=round(t * 30), segs=segs, words=words); d = R + f'video/video-{n}/assets'; os.makedirs(d, exist_ok=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-filter_complex', fg + la + f'concat=n={len(L)}:v=0:a=1[a]', '-map', '[a]', '-ac', '1', '-c:a', 'pcm_s16le', d + '/voice.wav'], check=True)
    print(n, round(t, 2), ' '.join(f'{s[0]}@{s[1]:.2f}' for s in segs)); print('   ', ' '.join(f'{w[0]}@{w[1]:.2f}' for w in words))
os.makedirs(R + 'tools/remotion/src/ugc4', exist_ok=True); json.dump(O, open(R + 'tools/remotion/src/ugc4/timeline.json', 'w'), ensure_ascii=False)
