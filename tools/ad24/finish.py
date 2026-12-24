#!/usr/bin/env python3
"""Meta ad versions of video-155, 162, 168 (24/12): cuts, sound, encoding. Needs opencv-python-headless, numpy, pillow, soundfile, scipy, fonttools, brotli.
   python finish.py 155|162 <picture.mp4 from ad24-<id>> <bed.wav>      python finish.py 168 <stems dir: v.wav fx.wav bed_l.wav>
   The bed is the original music of video-168 (its mix.py, stem saved apart): nothing here belongs to anybody else."""
import json, os, subprocess, sys, io
import cv2, numpy as np, soundfile as sf
from PIL import Image, ImageDraw, ImageFont, ImageFilter
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../..")); ID, SRC = sys.argv[1], sys.argv[2]; V = f"{R}/video/video-{ID}"; SR, S, W, H = 48000, 1600, 1080, 1920
SW = 26.93                                                             # where the bed turns from minor to major: lands on the product
CFG = {"155": dict(keep=[[0, 487], [537, 688]], reveal=237, out="v6"),  # « My evenings are mine again » leaves: a result nobody real had
       "162": dict(keep=[[0, 319], [347, 682]], reveal=374, out="v2"),  # « That sh*t made me » leaves
       "168": dict(keep=[[136, 301], [396, 1290]], reveal=808, out="v3")}[ID]  # « Doctors have a new name… » and « depressing » leave
keep = CFG["keep"]; seq = [n for a, b in keep for n in range(a, b)]; N = len(seq); new = lambda f: sum(min(b, f) - a for a, b in keep if f > a) / 30

def cut(x):
    k = 480; r = np.linspace(0, 1, k)[:, None]; out = []
    for a, b in keep: p = x[a * S:b * S].copy(); p = np.pad(p, ((0, (b - a) * S - len(p)), (0, 0))); p[:k] *= r; p[-k:] *= r[::-1]; out.append(p)
    return np.concatenate(out)
rms = lambda x: np.sqrt((x ** 2).mean())
if ID == "168": v, fx, bed = [sf.read(f"{SRC}/{n}.wav")[0] for n in ("v", "fx", "bed_l")]; dry = cut(v) + cut(fx); ref = cut(v)
else: dry = cut(sf.read(f"{V}/out/mix_ad.wav")[0]); ref = dry; bed = sf.read(sys.argv[3])[0]
o = int((SW - new(CFG["reveal"])) * SR); b = bed[o:o + N * S].copy(); b = np.pad(b, ((0, N * S - len(b)), (0, 0)))
env = np.convolve(np.abs(ref).mean(1), np.ones(9600) / 9600, "same"); duck = 1 - .35 * np.clip(env / (env.max() * .5), 0, 1)
fade = np.minimum(1, np.minimum(np.arange(N * S) / SR / .25, (N * S - np.arange(N * S)) / SR / .5))[:, None]
m = dry + b / rms(b) * rms(ref) * 10 ** (-19 / 20) * duck[:, None] * fade
ln = "loudnorm=I=-14:TP=-1.5:LRA=11"; raw = m.astype(np.float32).tobytes(); inp = ["-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-"]
j = subprocess.run(["ffmpeg", "-hide_banner", *inp, "-af", ln + ":print_format=json", "-f", "null", "-"], input=raw, capture_output=True).stderr.decode(); j = json.loads(j[j.rindex("{"):j.rindex("}") + 1])
wav = f"{V}/out/ad_final.wav"; os.makedirs(f"{V}/out", exist_ok=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", *inp, "-af", f"{ln}:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample=48000", "-c:a", "pcm_s24le", wav], input=raw, check=True)

# ---- picture
def font(path, size, wght=None):
    if path.endswith("woff2"):
        from fontTools.ttLib import TTFont
        t = TTFont(path); t.flavor = None; q = io.BytesIO(); t.save(q); q.seek(0); return ImageFont.truetype(q, size)
    f = ImageFont.truetype(path, size); f.set_variation_by_axes([wght]) if wght else None; return f
def text(lines, f, y, gap, plate=None, pad=(46, 26), rad=40, shadow=True):
    """white centred lines, first baseline box centred on y → RGBA layer"""
    L = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(L); w = [d.textlength(s, font=f) for s in lines]; a, ds = f.getmetrics(); h = gap * len(lines)
    if plate: d.rounded_rectangle([540 - max(w) / 2 - pad[0], y - h / 2 - pad[1], 540 + max(w) / 2 + pad[0], y + h / 2 + pad[1]], rad, fill=plate)
    T = Image.new("RGBA", (W, H)); t = ImageDraw.Draw(T)
    for i, s in enumerate(lines): t.text((540, y - h / 2 + gap * (i + .5)), s, font=f, fill=(255, 255, 255, 255), anchor="mm")
    if shadow: k = Image.new("RGBA", (W, H), (0, 0, 0, 0)); k.putalpha(T.getchannel("A").filter(ImageFilter.GaussianBlur(7)).point(lambda z: min(255, int(z * 1.1)))); L = Image.alpha_composite(L, k)
    return np.asarray(Image.alpha_composite(L, T)).astype(np.float32)
def put(f, l): a = l[..., 3:] / 255; return (f * (1 - a) + l[..., 2::-1] * a + .5).astype(np.uint8)
VID = f"{V}/output/video-168_v2.mp4" if ID == "168" else SRC
cap = subprocess.Popen(["ffmpeg", "-v", "error", "-i", VID, "-vf", "scale=in_range=tv:in_color_matrix=bt709:out_range=pc,format=bgr24", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
out = f"{V}/output/video-{ID}_{CFG['out']}.mp4"
enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", "30", "-i", "-", "-i", wav, "-vf", "scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p", "-c:v", "libx264", "-preset", "fast", "-crf", "19",
    "-maxrate", "8M", "-bufsize", "16M", "-profile:v", "high", "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-shortest", out], stdin=subprocess.PIPE)
want = set(seq); held = []
if ID == "168":
    UP = 90; LEX, FIG = f"{V}/fonts/lexend-latin-500-normal.woff2", f"{V}/fonts/Figtree.ttf"
    lab = text(["AI-generated actor"], font(FIG, 32, 600), 138, 34, (15, 12, 10, 184), (22, 8), 26, False)
    hook = text(["this is why studying", "feels so boring now"], font(FIG, 84, 800), 330, 92, (18, 15, 13, 216)); c0 = text(["your brain gets"], font(LEX, 59), 1289, 66); C0 = (136, 156)
def lift(f): T = 260; return np.vstack([f[UP:H - T], cv2.resize(f[H - T:], (W, T + UP), interpolation=cv2.INTER_CUBIC)])
def flush():
    """the caption « where your brain gets » loses « where »: its still pixels are found over the shot, painted out, then rewritten"""
    box = np.s_[1235:1345, 150:930]; lum = np.min([h[box].min(2) for h in held], 0); mk = cv2.dilate((lum > 120).astype(np.uint8) * 255, np.ones((9, 9), np.uint8))
    for h in held: h[box] = cv2.inpaint(h[box].copy(), mk, 5, cv2.INPAINT_TELEA); emit(put(h, c0))
    held.clear()
k = 0
def emit(f):
    global k
    if ID == "168":
        f = put(lift(f), lab)
        if k < 90: f = put(f, hook)
    enc.stdin.write(f.tobytes()); k += 1
for n in range(max(seq) + 1):
    f = np.frombuffer(cap.stdout.read(W * H * 3), np.uint8)
    if n not in want: continue
    f = f.reshape(H, W, 3)
    if ID == "168" and C0[0] <= n < C0[1]: held.append(f.copy()); continue
    if held: flush()
    emit(f)
cap.kill(); enc.stdin.close(); assert enc.wait() == 0 and k == N, (k, N); print(out, N, "frames", round(N / 30, 2), "s")
