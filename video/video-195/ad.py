#!/usr/bin/env python3
"""v4, Meta ads: assets/clean.mp4 + edit_ad.json + out/ov_ad → output/video-195_v4a|b|c.mp4 (one per hook title).
   Needs opencv-python-headless and numpy.  python ad.py [--stills]
   The home screen (dating, health, bank apps) is tracked frame by frame and blurred; Facebook, Instagram, X, TikTok stay readable."""
import json, os, subprocess, sys
import cv2, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); E = json.load(open(f"{H}/edit_ad.json")); O = f"{H}/out"; OV = f"{O}/ov_ad"
SRC, W, HT, FPS = f"{H}/assets/clean.mp4", 1080, 1920, E["fps"]
os.makedirs(O, exist_ok=True)

# ---- picture list: output frame → frame of clean.mp4
seq = []
for s in E["picture"]: seq += [s[1]] * s[2] if s[0] == "hold" else list(range(*s))
assert len(seq) == E["end"][0] == sum(b - a for a, b in E["audio"]), (len(seq), E["end"][0])
N = E["end"][1]

# ---- blur of the private apps, in the coordinates of the first frame of the shot (273), carried by a tracked homography
QUAD = np.float32([[372, 408], [862, 420], [843, 1492], [340, 1478]])
arc = lambda cx, cy, r, a, b: [[cx + r * np.cos(t), cy + r * np.sin(t)] for t in np.radians(np.linspace(a, b, 9))]   # the screen's rounded corners
PRIV = np.float32([[492, 612], [857, 624], *arc(763, 1410, 76, 0, 90), *arc(420, 1396, 76, 90, 180), [357, 728], [492, 730]])
sift = cv2.SIFT_create(6000, contrastThreshold=.01); bf = cv2.BFMatcher(); REF = {}
def homography(f, first):
    g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)
    if first:
        m = np.zeros(g.shape, np.uint8); cv2.fillPoly(m, [QUAD.astype(int)], 255); REF["k"], REF["d"] = sift.detectAndCompute(g, m); return np.eye(3)
    k, d = sift.detectAndCompute(g, None); ms = [a for a, b in bf.knnMatch(REF["d"], d, k=2) if a.distance < .75 * b.distance]
    M, inl = cv2.findHomography(np.float32([REF["k"][x.queryIdx].pt for x in ms]), np.float32([k[x.trainIdx].pt for x in ms]), cv2.RANSAC, 4)
    assert inl.sum() > 80, inl.sum(); return M
def hide(f, M):
    m = np.zeros((HT, W), np.uint8); cv2.fillPoly(m, [cv2.perspectiveTransform(PRIV[None], M)[0].round().astype(int)], 255)
    b, g, r = [f[..., i].astype(np.float32) for i in range(3)]           # the thumb stays sharp: skin, joined to the hand on the left edge
    skin = ((r > 60) & (r < 190) & (r > g * 1.22) & (g > b * 1.12) & (r - b > 28) & (r < g * 2.3)).astype(np.uint8)
    skin = cv2.morphologyEx(skin, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8)); _, lab, st, _ = cv2.connectedComponentsWithStats(skin)
    left = [i for i in range(1, len(st)) if st[i, 0] < 20 and st[i, 4] > 8000]
    hand = cv2.dilate(np.isin(lab, left).astype(np.uint8), np.ones((9, 9), np.uint8))
    scr = ((m > 0) & (hand == 0)).astype(np.float32); d = f.astype(np.float32)
    num, den = cv2.GaussianBlur(d * scr[..., None], (0, 0), 34), cv2.GaussianBlur(scr, (0, 0), 34)
    a = cv2.GaussianBlur(scr, (0, 0), 3)[..., None] * scr[..., None]
    return (d * (1 - a) + num / np.maximum(den, 1e-3)[..., None] * a).clip(0, 255).astype(np.uint8)
def up(f, px):
    T = 260; return np.vstack([f[px:HT - T], cv2.resize(f[HT - T:], (W, T + px), interpolation=cv2.INTER_CUBIC)])

cap = subprocess.Popen(["ffmpeg", "-v", "error", "-i", SRC, "-vf", "scale=in_range=tv:in_color_matrix=bt709:out_range=pc,format=bgr24", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
src, need = {}, set(seq)
for n in range(max(seq) + 1):
    f = np.frombuffer(cap.stdout.read(W * HT * 3), np.uint8).reshape(HT, W, 3)
    if n not in need: continue
    if E["blur"][0] <= n < E["blur"][1]: f = hide(f, homography(f, n == E["blur"][0]))
    for a, b, px in E["up"]:
        if a <= n < b: f = up(f, px)
    src[n] = f
cap.kill()

def layer(name):
    if name not in layer.c:
        p = cv2.imread(f"{OV}/{name}.png", cv2.IMREAD_UNCHANGED)
        if p.shape[2] == 3: p = np.dstack([p, np.full(p.shape[:2], 255, np.uint8)])
        a = p[..., 3]; ys, xs = np.where(a > 0)
        layer.c[name] = (ys.min(), ys.max() + 1, xs.min(), xs.max() + 1, p) if len(ys) else None
    return layer.c[name]
layer.c = {}
def put(f, name):
    y0, y1, x0, x1, p = layer(name); q = p[y0:y1, x0:x1].astype(np.float32); a = q[..., 3:] / 255
    f[y0:y1, x0:x1] = (f[y0:y1, x0:x1] * (1 - a) + q[..., :3] * a + .5).astype(np.uint8)
def frame(n):
    if n >= E["end"][0]:
        f = np.zeros((HT, W, 3), np.uint8); put(f, f"end{min(n - E['end'][0], 19):03d}"); return f
    f = src[seq[n]].copy()
    if E["card"][0] <= n < E["card"][1]: put(f, f"card{n - E['card'][0]:03d}")
    for i, s in enumerate(E["subs"]):
        if s["a"] <= n < s["b"]: put(f, f"sub{i:02d}")
    return f

if "--audio" not in sys.argv and "--stills" in sys.argv:
    k0 = list(E["titles"]); pick = [5, 60, 120, 210, 228, 240, 246, 252, 258, 264, 290, 360, 410, 450, 530, 575]; t = []
    for i, n in enumerate(pick):
        f = frame(n)
        if n < E["title"][1]: put(f, f"title_{k0[i % 3]}")
        f[:285] = f[:285] // 2 + np.array([0, 0, 90], np.uint8); f[1248:] = f[1248:] // 2 + np.array([0, 0, 90], np.uint8); t.append(cv2.resize(f, (360, 640), interpolation=cv2.INTER_AREA))
    cv2.imwrite(f"{O}/ad_stills.jpg", np.vstack([np.hstack(t[i:i + 8]) for i in range(0, 16, 8)])); sys.exit()

# ---- voice: kept ranges, 8 ms fades at the cut, then mastered to -14 LUFS / -1.5 dBTP
SR = 48000; S = SR // FPS
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", SRC, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
parts, k, r = [], int(.008 * SR), np.linspace(0, 1, int(.008 * SR))
for i, (a, b) in enumerate(E["audio"]):
    p = x[a * S:(b * S if i < len(E["audio"]) - 1 else len(x))].copy(); p[:k] *= r; p[-k:] *= r[::-1]; parts.append(p)
y = np.concatenate(parts); y = np.pad(y, (0, max(0, N * S - len(y))))[:N * S]
rd = lambda f: subprocess.run(["ffmpeg", "-hide_banner", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f, "-f", "null", "-"], input=y.astype(np.float32).tobytes(), capture_output=True).stderr.decode()
j = rd("pan=stereo|c0=c0|c1=c0,loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json"); j = json.loads(j[j.rindex("{"):j.rindex("}") + 1])
ln = f"pan=stereo|c0=c0|c1=c0,loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample=48000"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", ln, "-c:a", "pcm_s24le", f"{O}/voice_ad.wav"], input=y.astype(np.float32).tobytes(), check=True)

enc = {t: subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{HT}", "-r", str(FPS), "-i", "-", "-i", f"{O}/voice_ad.wav", "-vf", "scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p",
    "-c:v", "libx264", "-preset", "fast", "-crf", "19", "-maxrate", "8M", "-bufsize", "16M", "-profile:v", "high", "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-shortest",
    f"{H}/output/video-195_v{t}.mp4"], stdin=subprocess.PIPE) for t in E["titles"]}
for n in range(N):
    f = frame(n)
    for t, p in enc.items():
        g = f
        if n < E["title"][1]: g = f.copy(); put(g, f"title_{t}")
        p.stdin.write(g.tobytes())
for p in enc.values(): p.stdin.close()
assert all(p.wait() == 0 for p in enc.values())
ts = lambda n: "00:00:%02d,%03d" % (n // FPS, round(n % FPS * 1000 / FPS))
subs = E["subs"] + [{"text": "on the App Store.", "a": E["end"][0], "b": E["end"][0] + 22}]
open(f"{H}/output/subtitles_en_v4.srt", "w").write("\n".join(f"{i}\n{ts(s['a'])} --> {ts(s['b'])}\n{s['text']}\n" for i, s in enumerate(subs, 1)))
print("ok", N, "frames", N / FPS, "s")
