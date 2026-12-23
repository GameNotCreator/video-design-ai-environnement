"""video-176 to 179, step 2: bake.py <take.mp4> <alpha dir> [workers] -> tools/remotion/public/work/pop176/ f%05d.jpg (the take, untouched) and
p%05d.webp (him without the room), plus src/pop176/head.json (head centre x, top, face y for each shot of the take)."""
import json, os, sys, cv2, numpy as np
from multiprocessing import Pool
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')) + '/'; OUT = R + 'tools/remotion/public/work/pop176/'; os.makedirs(OUT, exist_ok=True)
TAKE, AL = sys.argv[1], sys.argv[2]; NW = int(sys.argv[3]) if len(sys.argv) > 3 else 4; N = 1363
SHOT = [0, 450, 518, 689, 763, 912, 1190, 1277, N]        # jump zooms already in the take
def alpha(i): return cv2.imread(f'{AL}/{i:05d}.png', 0).astype(np.float32) / 255
def job(r):
    cv2.setNumThreads(1); c = cv2.VideoCapture(TAKE); c.set(cv2.CAP_PROP_POS_FRAMES, r[0]); B = lambda z, k: cv2.blur(z, (k, k))
    for i in range(*r):
        f = c.read()[1]; cv2.imwrite(OUT + f'f{i:05d}.jpg', f, [1, 93])
        a = cv2.resize(alpha(i), (1080, 1920), interpolation=cv2.INTER_CUBIC); a = np.clip((a - .07) / .87, 0, 1)
        ys = np.where(a.max(1) > .02)[0]; y0 = max(0, ys[0] - 8); C = f[y0:].astype(np.float32); A = a[y0:, :, None]
        bA = B(A, 45)[..., None]; F = B(C * A, 45) / (bA + 1e-4); G = B(C * (1 - A), 45) / (1 - bA + 1e-4); F = np.clip(F + A * (C - A * F - (1 - A) * G), 0, 255)      # his colour at the hair edge, without the wall
        bA = B(A, 7)[..., None]; F = np.where(A > .97, C, np.clip((B(F * A, 7) / (bA + 1e-4)) + A * (C - A * F - (1 - A) * G), 0, 255))
        o = np.zeros((1920, 1080, 4), np.uint8); o[y0:, :, :3] = F; o[..., 3] = a * 255; cv2.imwrite(OUT + f'p{i:05d}.webp', o, [cv2.IMWRITE_WEBP_QUALITY, 90])
    return r
if __name__ == '__main__':
    H = []
    for a, b in zip(SHOT, SHOT[1:]):
        X = []; Y = []; Z = []
        for i in range(a, b, 6):
            m = alpha(i) > .5; rows = np.where(m.sum(1) > 24)[0]; y0 = rows[0]; X.append(np.where(m[y0 + 60:y0 + 160])[1].mean() * 1.5); Y.append(y0 * 1.5); Z.append(np.median(m[y0 + 90:y0 + 150].sum(1)) * 1.5)
        H.append([a, round(float(np.median(X))), round(float(np.median(Y))), round(float(np.min(Y))), round(float(np.median(Z)))])
    print(H); json.dump(H, open(R + 'tools/remotion/src/pop176/head.json', 'w'))
    if NW:
        with Pool(NW) as p:
            for k, r in enumerate(p.imap_unordered(job, [(i, min(N, i + 40)) for i in range(0, N, 40)])): print(k, r, flush=True)
