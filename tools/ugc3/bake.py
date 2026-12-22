"""ugc3 step 3: python bake.py <id> [workers]  — cut/<id>.mp4 (720x1280) -> graded 1080x1920 frames
tools/remotion/public/work/ugc3/<id>/f%05d.jpg and cut-out p%05d.webp (MODNet matte), plus head positions per phrase (head_<id>.json).
Grades are per edit; some change at a phrase (before / after the lock)."""
import json, os, subprocess, sys, numpy as np
from multiprocessing import Pool
from PIL import Image
from scipy.ndimage import gaussian_filter as G
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')) + '/'; W = os.environ['UGC3_WORK'] + '/'
n = sys.argv[1]; NW = int(sys.argv[2]) if len(sys.argv) > 2 else 2
D = json.load(open(R + 'tools/remotion/src/ugc3/timeline.json'))[n]; OUT = R + f'tools/remotion/public/work/ugc3/{n}/'; os.makedirs(OUT, exist_ok=True)
at = lambda k: next(s[1] for s in D['segs'] if s[0] == k)
w, h, mw, mh = 720, 1280, 384, 672
def rgb(c, gain=(1, 1, 1), con=1., sat=1., lift=0., gam=1.):
    c = c * np.array(gain, np.float32); l = (c @ np.array([.2126, .7152, .0722], np.float32))[..., None]; c = l + (c - l) * sat
    c = np.clip(c, 0, 1) ** gam; return np.clip((c - .45) * con + .45 + lift, 0, 1)
ss = lambda x, a, b: float(np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1)))
def grade(c, t):
    if n == '160': return rgb(c, (1.05, 1.0, .95), 1.10, 1.08, .0, .90)
    if n == '161': return rgb(c, (1.07, .97, 1.02), 1.06, 1.08, .0, .96)
    if n == '162': return rgb(c, (1.03, 1.02, 1.0), 1.12, 1.10, .015, .88)
    if n == '163':
        k = ss(t, at('sit') + .05, at('sit') + .3); a = rgb(c, (.92, .99, 1.10), 1.06, .55, -.03, 1.08); b = rgb(c, (1.09, 1.0, .88), 1.08, 1.05, .01, .88); return a * (1 - k) + b * k
    if n == '164': return rgb(c, (1.02, 1.0, 1.0), 1.06, 1.16, .01, .88)
    if n == '165':
        k = ss(t, at('back') + .0, at('back') + .5); a = rgb(c, (.98, 1., 1.04), 1.22, .10, -.02, .98); b = rgb(c, (1.08, 1.01, .92), 1.06, 1.12, .01, .84); return a * (1 - k) + b * k
    if n == '166': return rgb(c, (1.03, 1.01, 1.0), 1.06, 1.08, .012, .92)
def job(x):
    i, f, a = x; c = np.frombuffer(f, np.uint8).reshape(h, w, 3).astype(np.float32) / 255; A = np.asarray(Image.fromarray(a, 'F').resize((w, h), Image.BICUBIC)); A = np.clip((A - .06) / .88, 0, 1)
    c = np.clip(grade(c, i / 30), 0, 1).astype(np.float32); im = Image.fromarray((c * 255 + .5).astype(np.uint8)).resize((1080, 1920), Image.LANCZOS)
    b = np.asarray(im).astype(np.float32); b = np.clip(b + .75 * (b - G(b, (1.3, 1.3, 0))), 0, 255); Image.fromarray(b.astype(np.uint8)).save(OUT + f'f{i:05d}.jpg', quality=91, subsampling=0)
    # cut-out: hair colour pulled from inside the matte so the old room does not fringe
    s = (270, 480); m = np.asarray(Image.fromarray(A, 'F').resize(s, Image.BOX)); sm = np.asarray(Image.fromarray(b.astype(np.uint8)).resize(s, Image.BOX)).astype(np.float32); k = (m > .95).astype(np.float32); wt = G(k, 3) + 1e-3
    est = np.asarray(Image.fromarray(np.clip(np.stack([G(sm[..., q] * k, 3) / wt for q in range(3)], 2), 0, 255).astype(np.uint8)).resize((1080, 1920), Image.BILINEAR)).astype(np.float32); trust = np.clip(np.asarray(Image.fromarray(wt, 'F').resize((1080, 1920), Image.BILINEAR)) * 4, 0, 1)
    al = np.clip(np.asarray(Image.fromarray(A, 'F').resize((1080, 1920), Image.BICUBIC)), 0, 1); q = ((1 - al) * trust)[..., None]; c = b * (1 - q) + est * q
    Image.fromarray(np.dstack([np.clip(c, 0, 255), al * 255]).astype(np.uint8), 'RGBA').save(OUT + f'p{i:05d}.webp', quality=88, method=0); return i
if __name__ == '__main__':
    import onnxruntime as o
    so = o.SessionOptions(); so.intra_op_num_threads = 2; net = o.InferenceSession(R + '.tools/modnet.onnx', so); src = W + f'cut/{n}.mp4'
    fr = []; p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    while len(d := p.stdout.read(w * h * 3)) == w * h * 3: fr.append(d)
    mt = []
    for f in fr:
        x = np.asarray(Image.frombuffer('RGB', (w, h), f).resize((mw, mh), Image.BOX), np.float32).transpose(2, 0, 1)[None] / 127.5 - 1; mt.append(net.run(None, {'input': x})[0][0, 0])
    A = np.stack(mt); cuts = {round(s[1] * 30) for s in D['segs']}; B = A.copy()
    for i in range(1, len(A) - 1):  # calm edge flicker inside a phrase
        if i not in cuts and i + 1 not in cuts: B[i] = .5 * A[i] + .25 * (A[i - 1] + A[i + 1])
    H = {}
    for s in D['segs']:
        m = (B[round(s[1] * 30):round(s[2] * 30)] > .5); ys = []; xs = []
        for q in m:
            r = np.where(q[:, 40:-40].sum(1) > 14)[0]; y0 = r[0] if len(r) else 120; band = np.where(q[y0 + 40:y0 + 110])[1]; ys.append(y0); xs.append(band.mean() if len(band) else mw / 2)
        top = float(np.median(ys)) / mh * 1920; H[s[0]] = [round(float(np.median(xs)) / mw * 1080), round(top), round(top + 400)]
    json.dump(H, open(W + f'head_{n}.json', 'w')); print(n, len(fr), H, flush=True)
    with Pool(NW) as pool:
        for _ in pool.imap_unordered(job, ((i, f, B[i].astype(np.float32)) for i, f in enumerate(fr)), 8): pass
    print(n, 'done', flush=True)
