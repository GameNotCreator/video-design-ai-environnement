#!/usr/bin/env python3
"""video-195: edit.json + the client's footage → out/video.mp4 (picture + subtitles + cards, without the hook title: titles.py lays each title on it), assets/clean.mp4 (same cut and voice, no text), out/voice.wav.
   python film.py <source.mp4 | assets/clean.mp4>    The voice is the only sound: no music, no effects (client)."""
import json, subprocess, sys, os
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = sys.argv[1]
E = json.load(open(f"{HERE}/edit.json")); FPS = E["fps"]; O = f"{HERE}/out"; W, H = 1080, 1920
run = lambda *a: subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, a)], check=True)
nA = sum(b - a for a, b in E["audio"]); nV = sum(s["n"] for s in E["shots"]); DUR = E["end"][1]
assert nV == E["end"][0] and nA >= nV, (nA, nV)

# ---- picture: every shot from the source, then the end card
fg, lab = [], ""
for i, s in enumerate(E["shots"]):
    f = f"[0:v]trim=start_frame={s['a']}:end_frame={s['a'] + s['n']},setpts=PTS-STARTPTS,scale=in_range=tv:in_color_matrix=bt709:out_range=pc,format=gbrp"
    if s["z"] > 1:
        w, h = round(W / s["z"] / 2) * 2, round(H / s["z"] / 2) * 2
        x, y = min(max(round(s["cx"] - w / 2), 0), W - w), min(max(round(s["cy"] - h / 2), 0), H - h)
        f += f",crop={w}:{h}:{x}:{y},scale={W}:{H}:flags=lanczos,unsharp=5:5:0.35:3:3:0"
    if s.get("blur"):
        f += ",scale=270:480:flags=area,gblur=sigma=9,scale=1080:1920:flags=bicubic,colorchannelmixer=rr=.42:gg=.42:bb=.42"
    if s.get("shift"):   # room for the title: the plain ceiling at the top is stretched, the rest moves down
        k = s["shift"]; T = 150
        f += f",split[u{i}][d{i}];[u{i}]crop={W}:{T}:0:0,scale={W}:{T + k}:flags=bicubic[uu{i}];[d{i}]crop={W}:{H - T - k}:0:{T}[dd{i}];[uu{i}][dd{i}]vstack"
    fg.append(f + f",setsar=1,fps={FPS}[s{i}]"); lab += f"[s{i}]"
fg.append(f"{lab}concat=n={len(E['shots'])}:v=1:a=0[real]")
clean = ";".join(fg)
FROM_CLEAN = os.path.basename(SRC) == "clean.mp4"   # rebuild the text layer on assets/clean.mp4 (the raw file is not in the repo)
OUT = ["-c:v", "libx264", "-preset", "medium", "-pix_fmt", "yuv420p", "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-r", FPS]
TOYUV = "scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p"

CUT = SRC if FROM_CLEAN else f"{O}/cut.mp4"          # pass 1: the cut alone; pass 2: the text on it
if not FROM_CLEAN: run("-i", SRC, "-filter_complex", f"{clean};[real]{TOYUV}[v]", "-map", "[v]", "-an", "-frames:v", nV, *OUT, "-preset", "veryfast", "-crf", 10, CUT)

# text and cards: one PNG per output frame in two layers (links to out/ov), so every change lands exactly on its frame
import shutil
L = f"{O}/layers"; shutil.rmtree(L, ignore_errors=True); os.makedirs(L)
for n in range(DUR):
    up = "blank"
    if E["card"][0] <= n < E["card"][1]: up = f"card{n - E['card'][0]:03d}"
    if n >= E["end"][0]: up = f"end{min(n - E['end'][0], 19):03d}"
    sub = next((f"sub{i:02d}" for i, x in enumerate(E["subs"]) if x["a"] <= n < x["b"]), "blank")
    os.symlink(f"{O}/ov/{up}.png", f"{L}/a{n:04d}.png"); os.symlink(f"{O}/ov/{sub}.png", f"{L}/b{n:04d}.png")
inp = ["-i", CUT, "-framerate", FPS, "-i", f"{L}/a%04d.png", "-framerate", FPS, "-i", f"{L}/b%04d.png"]
g = [f"[0:v]scale=in_range=tv:in_color_matrix=bt709:out_range=pc,format=gbrp,setsar=1,tpad=stop={DUR - nV}:stop_mode=add[base]", "[1:v]format=gbrap[a];[2:v]format=gbrap[b]", "[base][a]overlay=format=gbrp[c0];[c0][b]overlay=format=gbrp," + TOYUV + "[v]"]
run(*inp, "-filter_complex", ";".join(g), "-map", "[v]", "-an", "-frames:v", DUR, *OUT, "-crf", 13, f"{O}/video.mp4")

# ---- voice: the kept ranges end to end (8 ms fades at each cut), the trailing "Store" lifted, then a gentle compressor
SR = 48000
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", SRC, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
x = np.frombuffer(raw, np.float32).copy(); t = np.arange(len(x)) / SR
for a, b, db in [] if FROM_CLEAN else E.get("gain", []): x *= 10 ** (np.interp(t, [a, a + .03, b - .02, b], [0, db, db, 0]) / 20)
S, k, parts = SR // FPS, int(.008 * SR), []
for a, b in [[0, nA]] if FROM_CLEAN else E["audio"]:
    p = x[a * S:b * S].copy(); p = np.pad(p, (0, (b - a) * S - len(p))); r = np.linspace(0, 1, k); p[:k] *= r; p[-k:] *= r[::-1]; parts.append(p)
y = np.concatenate(parts); y = np.pad(y, (0, DUR * S - len(y)))
p = subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af",
    "anull" if FROM_CLEAN else "highpass=f=70,acompressor=threshold=-24dB:ratio=3:attack=6:release=120:makeup=2.2,aresample=48000", "-ac", "2", "-c:a", "pcm_s24le", f"{O}/voice.wav"], input=y.astype(np.float32).tobytes(), check=True)

if not FROM_CLEAN:   # the finished cut and its voice, without text: kept in the repo for later text changes
    run("-i", CUT, "-i", f"{O}/voice.wav", "-map", "0:v", "-map", "1:a", *OUT, "-crf", 20, "-c:a", "aac", "-b:a", "256k", "-t", nA / FPS, f"{HERE}/assets/clean.mp4")

# ---- subtitles file (the end card's badge finishes the sentence on screen)
ts = lambda n: "%02d:%02d:%02d,%03d" % (n // FPS // 3600, n // FPS // 60 % 60, n // FPS % 60, round(n % FPS * 1000 / FPS))
subs = E["subs"] + [{"text": "on the App Store.", "a": E["end"][0], "b": nA}]
open(f"{HERE}/output/subtitles_en.srt", "w").write("\n".join(f"{i}\n{ts(s['a'])} --> {ts(s['b'])}\n{s['text']}\n" for i, s in enumerate(subs, 1)))
print(f"film: {DUR} frames = {DUR / FPS:.2f} s, voice {nA / FPS:.2f} s")
