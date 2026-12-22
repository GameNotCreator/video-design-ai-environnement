"""ugc4 step 2: client take (720x1280) -> frames shared by the four edits (video-172 to 175).
f%05d.jpg  1080x1920, stabilised on the room, face half-restored (Real-ESRGAN general-x4v3), light sharpening
p%05d.webp cut-out of the speaker (Robust Video Matting alpha), edge colours cleaned of the wall
usage: frames.py <take.mp4> <alpha.mkv> <esr.onnx> <plate.png> <outdir> [part/parts]"""
import cv2, numpy as np, onnxruntime as ort, os, sys, json, time
src, al, esr, plate, out = sys.argv[1:6]; part, parts = map(int, (sys.argv[6] if len(sys.argv) > 6 else '0/1').split('/'))
os.makedirs(out, exist_ok=True); so = ort.SessionOptions(); so.intra_op_num_threads = 1; net = ort.InferenceSession(esr, so); cv2.setNumThreads(1)
P = cv2.cvtColor(cv2.imread(plate), cv2.COLOR_BGR2GRAY).astype(np.float32)
R = [(95, 480, 245, 900), (590, 545, 720, 900)]                       # shelf and plant: the parts of the room he never hides
WIN = [cv2.createHanningWindow((x1 - x0, y1 - y0), cv2.CV_32F) for x0, y0, x1, y1 in R]
def shift(g):
    s = [cv2.phaseCorrelate(P[y0:y1, x0:x1], g[y0:y1, x0:x1], w) for (x0, y0, x1, y1), w in zip(R, WIN)]
    w = np.array([q[1] for q in s]) + 1e-6; d = np.array([q[0] for q in s]); return (d * w[:, None]).sum(0) / w.sum()
fx0, fy0, fx1, fy1 = 225, 520, 500, 850; mask = np.zeros((fy1 - fy0, fx1 - fx0), np.float32); mask[16:-16, 16:-16] = 1; mask = cv2.GaussianBlur(mask, (0, 0), 7)
a = cv2.VideoCapture(src); b = cv2.VideoCapture(al); n = -1; t0 = time.time(); log = {}
box = lambda z, k: cv2.blur(z, (k, k))
while 1:
    ok, f = a.read(); ok2, m = b.read()
    if not ok or not ok2: break
    n += 1
    if n % parts != part or os.path.exists(f'{out}/p{n:05d}.webp'): continue
    dx, dy = shift(cv2.cvtColor(f, cv2.COLOR_BGR2GRAY).astype(np.float32)); M = np.float32([[1, 0, -dx], [0, 1, -dy]]); log[n] = [round(float(dx), 2), round(float(dy), 2)]
    q = f[fy0:fy1, fx0:fx1]; r = net.run(None, {'in': q[..., ::-1].transpose(2, 0, 1)[None].astype(np.float32) / 255})[0][0].transpose(1, 2, 0)[..., ::-1].clip(0, 1) * 255
    # everything goes to 1080x1920 in one resampling, shift included
    T = np.float32([[1.5, 0, -dx * 1.5 + .25], [0, 1.5, -dy * 1.5 + .25]])
    big = cv2.warpAffine(f, T, (1080, 1920), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    r = cv2.GaussianBlur(r, (0, 0), 1.0); s = 1.5 / 4; Tr = np.float32([[s, 0, (fx0 - dx) * 1.5], [0, s, (fy0 - dy) * 1.5]])
    rr = cv2.warpAffine(r, Tr, (1080, 1920), flags=cv2.INTER_LINEAR); Tm = np.float32([[1.5, 0, (fx0 - dx) * 1.5], [0, 1.5, (fy0 - dy) * 1.5]])
    mm = cv2.warpAffine(mask, Tm, (1080, 1920))[..., None] * .5
    big = big * (1 - mm) + rr * mm; big = (big + .3 * (big - cv2.GaussianBlur(big, (0, 0), 1.8))).clip(0, 255)
    cv2.imwrite(f'{out}/f{n:05d}.jpg', big.astype(np.uint8), [1, 93])
    A = cv2.warpAffine(m[..., 0], T, (1080, 1920), flags=cv2.INTER_CUBIC).astype(np.float32).clip(0, 255) / 255; A = ((A - .08) / .86).clip(0, 1)
    y0 = 740; A3 = A[y0:, :, None]; C = big[y0:]
    bA = box(A3[..., 0], 45)[..., None]; F = box(C * A3, 45) / (bA + 1e-4); B = box(C * (1 - A3), 45) / (1 - bA + 1e-4); F = (F + A3 * (C - A3 * F - (1 - A3) * B)).clip(0, 255)
    bA = box(A3[..., 0], 7)[..., None]; F2 = box(F * A3, 7) / (bA + 1e-4); F = np.where(A3 > .97, C, (F2 + A3 * (C - A3 * F2 - (1 - A3) * B)).clip(0, 255))
    o = np.zeros((1920, 1080, 4), np.uint8); o[y0:, :, :3] = F; o[..., 3] = A * 255; o[:y0, :, 3] = 0
    cv2.imwrite(f'{out}/p{n:05d}.webp', o, [cv2.IMWRITE_WEBP_QUALITY, 92])
    if n % 100 == part: print(n, round(time.time() - t0), log[n], flush=True)
json.dump(log, open(f'{out}/shift_{part}.json', 'w')); print('done', part, n + 1)
