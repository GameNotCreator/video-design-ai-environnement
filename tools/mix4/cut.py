"""Speakers for video-186 to 188: graded 1080x1920 frames and cut-outs of the phrases that are used.
usage: cut.py <rvm.onnx> <esr.onnx> [clip ...]   reads tools/mix3/tl.py's cut list (src/mix3/tl.json) and video/video-<clip>/assets/footage.mp4,
writes tools/remotion/public/work/cut/<clip>/f%04d.jpg (picture) and p%04d.webp (person without the room). Existing frames are kept.
Matting: Robust Video Matting (resnet50). Small faces (155, 161) are restored with Real-ESRGAN general-x4v3, 60 % blend."""
import json, os, subprocess, sys, time
import cv2, numpy as np, onnxruntime as ort
from multiprocessing import Pool
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')) + '/'; FILMS = ('186', '187', '188'); PAD = 4
OUT = R + 'tools/remotion/public/work/cut/'; FACE = json.load(open(R + 'tools/remotion/src/mix3/faces.json')); TL = json.load(open(R + 'tools/remotion/src/mix3/tl.json'))
GRADE = {'160': ((1.05, 1., .95), 1.08, 1.06, .90), '161': ((1.05, .98, 1.01), 1.06, 1.06, .90), '162': ((1.03, 1.02, 1.), 1.08, 1.08, .92), '164': ((1.02, 1., 1.), 1.06, 1.10, .92), '165': ((1.04, 1.01, .97), 1.06, 1.08, .88), '166': ((1.02, 1.01, 1.), 1.05, 1.06, .95),
         '158': ((1.02, 1., .98), 1.04, 1.02, .82), '159': ((1.0, 1.01, 1.03), 1.03, .96, .82), '157': ((1.02, 1., .99), 1.05, 1.05, .94)}
def lut(c):  # gain, contrast around .45, gamma: one table per channel
    g, con, _, gam = GRADE.get(c, ((1, 1, 1), 1.04, 1.04, .96)); x = np.linspace(0, 1, 256)
    return [np.clip(((np.clip(x * q, 0, 1) ** gam) - .45) * con + .45, 0, 1) * 255 for q in g[::-1]]
def ranges(ids):
    q = {}
    for v in FILMS:
        for name, c, a, b, k in TL.get(v, {}).get('segs', []): q.setdefault(c, []).append((max(0, k - PAD), k + b - a + PAD))
    r = []
    for c, l in q.items():
        if ids and c not in ids: continue
        l.sort(); m = [list(l[0])]
        for a, b in l[1:]:
            if a <= m[-1][1] + 6: m[-1][1] = max(b, m[-1][1])
            else: m.append([a, b])
        r += [(c, a, b) for a, b in m]
    return sorted(r, key=lambda z: -(z[2] - z[1]) * (8 if z[0] in ('155', '161') else 1))
def job(z):
    c, a, b = z; so = ort.SessionOptions(); so.intra_op_num_threads = 1; net = ort.InferenceSession(sys.argv[1], so); esr = ort.InferenceSession(sys.argv[2], so) if c in ('155', '161') else None
    cap = cv2.VideoCapture(R + f'video/video-{c}/assets/footage.mp4'); cap.set(cv2.CAP_PROP_POS_FRAMES, a); rec = [np.zeros([1, 1, 1, 1], np.float32)] * 4; T = lut(c); sat = GRADE.get(c, (0, 0, 1.04, 0))[2]; d = OUT + c + '/'; os.makedirs(d, exist_ok=True); t0 = time.time(); n = 0
    def alpha(f, rec):
        h, w = f.shape[:2]; o = net.run(None, dict(src=cv2.cvtColor(f, cv2.COLOR_BGR2RGB).transpose(2, 0, 1)[None].astype(np.float32) / 255, r1i=rec[0], r2i=rec[1], r3i=rec[2], r4i=rec[3], downsample_ratio=np.array([.4 if w < 900 else .27], np.float32))); return o[1][0, 0], o[2:]
    for i in range(a, b):
        ok, f = cap.read()
        if not ok: break
        if n == 0:
            for _ in range(6): _, rec = alpha(f, rec)
        n += 1; al, rec = alpha(f, rec)
        if os.path.exists(d + f'p{i:04d}.webp'): continue
        H, W = f.shape[:2]; big = cv2.resize(f, (1080, 1920), interpolation=cv2.INTER_LANCZOS4) if W != 1080 else f.copy(); big = big.astype(np.float32); K = 1080 / W
        if esr is not None:
            k = FACE[c]['k'][min(i // 5, len(FACE[c]['k']) - 1)]; cx, cy, hh = k[0] * W, k[1] * H, k[2] * H; x0, x1, y0, y1 = [int(v) for v in (max(0, cx - 1.05 * hh), min(W, cx + 1.05 * hh), max(0, cy - 1.2 * hh), min(H, cy + 1.25 * hh))]
            q = f[y0:y1, x0:x1]; r = esr.run(None, {'in': q[..., ::-1].transpose(2, 0, 1)[None].astype(np.float32) / 255})[0][0].transpose(1, 2, 0)[..., ::-1].clip(0, 1) * 255
            X0, X1, Y0, Y1 = [round(v * K) for v in (x0, x1, y0, y1)]; r = cv2.resize(r, (X1 - X0, Y1 - Y0), interpolation=cv2.INTER_AREA); m = np.zeros(r.shape[:2], np.float32); e = max(8, (X1 - X0) // 12); m[e:-e, e:-e] = 1; m = cv2.GaussianBlur(m, (0, 0), e * .45)[..., None] * .6
            big[Y0:Y1, X0:X1] = big[Y0:Y1, X0:X1] * (1 - m) + r * m
        u = big.clip(0, 255).astype(np.uint8); big = np.dstack([T[j][u[..., j]] for j in range(3)]).astype(np.float32); g = big @ np.array([.0722, .7152, .2126], np.float32); big = g[..., None] + (big - g[..., None]) * sat
        big += (.45 if W != 1080 else .25) * (big - cv2.GaussianBlur(big, (0, 0), 1.6)); big = big.clip(0, 255)
        A = cv2.resize(al, (1080, 1920), interpolation=cv2.INTER_CUBIC); A = ((A - .10) / .82).clip(0, 1); A3 = A[..., None]
        # colour of the person at soft edges without the wall behind (blur fusion), at half size
        s = lambda z: cv2.resize(z, (540, 960), interpolation=cv2.INTER_AREA); hc, ha = s(big), s(A)[..., None]; bl = lambda z, k: cv2.blur(z, (k, k)).reshape(960, 540, -1)
        bA = bl(ha, 23); F = bl(hc * ha, 23) / (bA + 1e-4); B = bl(hc * (1 - ha), 23) / (1 - bA + 1e-4); F = (F + ha * (hc - ha * F - (1 - ha) * B)).clip(0, 255); F = cv2.resize(F, (1080, 1920), interpolation=cv2.INTER_LINEAR); wt = ((A3 - .8) / .18).clip(0, 1); F = big * wt + F * (1 - wt)
        cv2.imwrite(d + f'f{i:04d}.jpg', big.astype(np.uint8), [1, 92]); cv2.imwrite(d + f'p{i:04d}.webp', np.dstack([F, A * 255]).clip(0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 90])
    return c, a, b, n, round(time.time() - t0)
if __name__ == '__main__':
    cv2.setNumThreads(1); L = ranges(sys.argv[3:]); print(len(L), 'ranges,', sum(b - a for _, a, b in L), 'frames', flush=True)
    with Pool(4) as p:
        for r in p.imap_unordered(job, L, 1): print(*r, flush=True)
