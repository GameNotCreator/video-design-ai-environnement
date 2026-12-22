"""video-175: gilded frames of any size cut from one real frame (photo, public domain mark, PD12M) + plaster tile. usage: gilt.py <photo.jpg> <out dir>"""
import cv2, numpy as np, sys
S = cv2.imread(sys.argv[1]); O = sys.argv[2].rstrip('/') + '/'; H, W = S.shape[:2]; k = W / 1000
L, R, T, B = [int(v * k) for v in (187, 812, 188, 1023)]; b = 4                                 # opening of the photographed frame; b = photo margin
top, left, right = S[b:T, L:R], S[T:B, b:L], S[T:B, R:W - b]; bot = S[B:H - b, L:int(455 * k)]; bot = np.hstack([bot, bot[:, ::-1]])   # bottom without the auction sticker
C = [S[b:T, b:L], S[b:T, R:W - b], S[B:H - b, b:L], S[B:H - b, R:W - b]]
def run(im, n, ax):                                                                              # mirror-tiled strip, centred
    im = np.concatenate([im, np.flip(im, ax)], ax); m = im.shape[ax]; r = np.concatenate([im] * (n // m + 3), ax); s = (r.shape[ax] - n) // 2; s = s // m * m + (m // 4 if n < m // 2 else 0); return np.take(r, range(s, s + n), ax)
def frame(w, h, t):
    f = L / t; iw, ih = round(w * f), round(h * f); X = np.zeros((T + ih + (H - B), L + iw + (W - R), 4), np.uint8); X = X[b:-b, b:-b].copy(); l, tp, r, bt = L - b, T - b, W - R - b, H - B - b
    def put(y, x, im): X[y:y + im.shape[0], x:x + im.shape[1], :3] = im; X[y:y + im.shape[0], x:x + im.shape[1], 3] = 255
    put(0, l, run(top, iw, 1)); put(tp + ih, l, run(bot, iw, 1)); put(tp, 0, run(left, ih, 0)); put(tp, l + iw, run(right, ih, 0))
    for im, (y, x) in zip(C, ((0, 0), (0, l + iw), (tp + ih, 0), (tp + ih, l + iw))): put(y, x, im)
    o = cv2.resize(X, (w + 2 * t, h + 2 * t), interpolation=cv2.INTER_AREA); o[t + 1:t + h - 1, t + 1:t + w - 1, 3] = 0; cv2.imwrite(f'{O}g_{w}x{h}.webp', o, [cv2.IMWRITE_WEBP_QUALITY, 90])
for w, h, t in ((720, 654, 104), (600, 732, 104), (590, 738, 104), (640, 800, 104), (640, 744, 104), (760, 623, 104), (600, 750, 104), (740, 660, 104), (400, 400, 92), (430, 830, 96), (150, 150, 38)): frame(w, h, t)
g = np.random.default_rng(2); n = np.zeros((512, 512), np.float32)                                # seamless plaster
for s, a in ((1.0, 1.0), (3.5, 1.1), (14, .9), (40, .8)): z = g.standard_normal((512, 512)).astype(np.float32); z = cv2.GaussianBlur(np.tile(z, (3, 3)), (0, 0), s)[512:1024, 512:1024]; n += a * z / z.std()
n = n / n.std(); v = np.clip(128 + 9 * n, 0, 255).astype(np.uint8); cv2.imwrite(O + 'plaster.png', v)
