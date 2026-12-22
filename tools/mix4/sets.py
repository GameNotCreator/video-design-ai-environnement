"""Drawn sets of video-186 to 188 (no third-party picture): cork wall, crumpled paper, ink stamps, camera noise, night stadium.
usage: sets.py [wall paper stamps noise stadium]   writes tools/remotion/public/mix4/*"""
import os, tempfile
import cv2, numpy as np
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont
from scipy.spatial import Delaunay
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')) + '/tools/remotion/public/'; O = R + 'mix4/'; os.makedirs(O, exist_ok=True); G = np.random.default_rng(12)
nz = lambda h, w, s: (lambda q: (q - q.mean()) / q.std())(cv2.resize(cv2.GaussianBlur(G.standard_normal((max(4, int(h / s) + 3), max(4, int(w / s) + 3))).astype(np.float32), (0, 0), 1.1), (w, h), interpolation=cv2.INTER_CUBIC))
def wall(n=2000):
    a = .75 * nz(n, n, 2) + .55 * nz(n, n, 5) + .10 * nz(n, n, 24) + .16 * nz(n, n, 260); g = 1 / (1 + np.exp(-1.5 * a)); c0, c1 = np.array([40, 66, 98], np.float32), np.array([84, 124, 166], np.float32); im = c0 + (c1 - c0) * g[..., None]
    m = np.zeros((n, n), np.float32)
    for _ in range(9000):
        x, y = G.integers(0, n, 2); r = G.integers(2, 9); cv2.ellipse(m, (int(x), int(y)), (int(r), int(max(2, r * G.uniform(.35, .8)))), float(G.uniform(0, 180)), 0, 360, float(G.choice([-1, -1, .8])), -1)
    m = cv2.GaussianBlur(m, (0, 0), 1.1); im = im * (1 + .30 * m[..., None]); h = cv2.GaussianBlur(a + .8 * m, (0, 0), 1.2); im *= (1 + .16 * (np.roll(h, 2, 0) - np.roll(h, -2, 0)))[..., None]
    cv2.imwrite(O + 'wall.jpg', im.clip(0, 255).astype(np.uint8), [1, 88])
def paper(name, w=1000, h=1400, seed=3, tone=(222, 234, 241), k=1.):
    r = np.random.default_rng(seed); s = np.zeros((h, w), np.float32)
    for pts, amp in ((46, 1.0), (170, .55), (620, .28)):
        p = np.vstack([r.uniform([-80, -80], [w + 80, h + 80], (pts, 2)), [[-90, -90], [w + 90, -90], [-90, h + 90], [w + 90, h + 90]]]); z = r.standard_normal(len(p)) * amp * 60 / np.sqrt(pts / 46); f = np.zeros((h, w), np.float32)
        for t in Delaunay(p).simplices:
            a, b, c = [np.append(p[i], z[i]) for i in t]; q = np.cross(b - a, c - a); q = q / np.linalg.norm(q) * np.sign(q[2]); cv2.fillConvexPoly(f, np.int32(p[t]), float(q @ np.array([-.55, -.62, .56])))
        s += cv2.GaussianBlur(f - f.mean(), (0, 0), {46: 3.2, 170: 2., 620: 1.4}[pts]) * amp
    s = s / s.std(); fib = nz(h, w, 2) * .012 + nz(h, w, 90) * .02; v = 1 + .052 * k * s.clip(-3, 2.2) + fib; e = np.minimum(np.minimum(np.arange(w)[None], w - 1 - np.arange(w)[None]), np.minimum(np.arange(h)[:, None], h - 1 - np.arange(h)[:, None])) / 90; v *= .90 + .10 * np.clip(e, 0, 1)
    cv2.imwrite(O + name + '.jpg', (np.array(tone, np.float32) * v[..., None]).clip(0, 255).astype(np.uint8), [1, 90])
def stamps():
    f = TTFont(R + 'fonts/Anton.woff2'); f.flavor = None; p = tempfile.mktemp('.ttf'); f.save(p)
    for name, txt, col in (('guilty', 'GUILTY', 'r'), ('cleared', 'CLEARED', 'k'), ('nothing', 'NOTHING', 'r'), ('noparole', 'NO PAROLE', 'r'), ('found', 'FOUND', 'r'), ('closed', 'CASE CLOSED', 'r'), ('granted', 'GRANTED', 'r')):
        ft = ImageFont.truetype(p, 260); d = ImageDraw.Draw(Image.new('L', (8, 8))); x0, y0, x1, y1 = d.textbbox((0, 0), txt, font=ft); w, h = x1 - x0 + 150, y1 - y0 + 130; im = Image.new('L', (w + 40, h + 40), 0); d = ImageDraw.Draw(im)
        d.rounded_rectangle((20, 20, 20 + w, 20 + h), 34, outline=255, width=22); d.rounded_rectangle((52, 52, w - 12, h - 12), 18, outline=255, width=6); d.text((20 + 75 - x0, 20 + 65 - y0), txt, 255, font=ft); a = np.asarray(im, np.float32) / 255; H, W = a.shape
        a = cv2.GaussianBlur(a, (0, 0), 1.6) + .16 * nz(H, W, 5) - .06; a = np.clip((a - .42) * 6, 0, 1); ink = np.clip(1.02 + .26 * nz(H, W, 26) + .22 * nz(H, W, 3), .12, 1); ink = np.where(nz(H, W, 9) > 2.05, .15, ink); a = cv2.GaussianBlur((a * ink).astype(np.float32), (0, 0), .7)
        c = {'r': (196, 25, 25), 'k': (32, 28, 26)}[col]; Image.fromarray(np.dstack([np.full((H, W), v, np.uint8) for v in c] + [(a * 255).clip(0, 255).astype(np.uint8)]), 'RGBA').save(O + f'st-{name}.webp', quality=88); print(name, W, H)
def noise():
    for i in range(5): cv2.imwrite(O + f'noise{i}.jpg', (128 + 46 * nz(960, 540, 1.6)).clip(0, 255).astype(np.uint8), [1, 70])
def stadium(w=1400, h=2100):
    im = np.zeros((h, w, 3), np.float32); y = np.linspace(0, 1, h)[:, None, None]; im += np.array([34, 24, 18], np.float32) * (1 - y) + np.array([20, 16, 14], np.float32) * y
    def add(l, sig, g): q = cv2.resize(l, (w // 8, h // 8), interpolation=cv2.INTER_AREA); return cv2.resize(cv2.GaussianBlur(q, (0, 0), sig / 8), (w, h), interpolation=cv2.INTER_LINEAR) * g
    crowd = np.zeros_like(im)
    for tier, (ya, yb, n) in enumerate(((640, 860, 2600), (900, 1230, 4200))):
        for _ in range(n):
            x = int(G.uniform(0, w)); v = G.uniform(0, 1); yy = int(ya + (yb - ya) * v + 60 * ((x / w - .5) * 2) ** 2 * -1); b = G.uniform(.06, .5) * (1.6 if G.random() < .05 else .7); c = np.array(G.choice([[1, .95, .88], [.8, .85, 1.], [.95, .95, .95], [.35, .32, .85]], p=[.45, .22, .29, .04])) * 255 * b
            cv2.circle(crowd, (x, yy), int(G.integers(3, 7)), c.tolist(), -1)
    im += cv2.GaussianBlur(crowd, (0, 0), 3.2) * .62 + add(crowd, 60, .5)
    for yy in (880, 1250): cv2.line(im, (0, yy + 40), (w, yy + 40), (16, 13, 12), 46); cv2.line(im, (0, yy + 14), (w, yy + 14), (120, 112, 108), 5)
    L = np.zeros_like(im); beam = np.zeros_like(im)
    for cx, cy, sl in ((230, 330, .16), (1170, 330, -.16), (700, 150, 0)):
        for r in range(4):
            for c in range(7): cv2.circle(L, (int(cx + (c - 3) * 46), int(cy + r * 44 + (c - 3) * 46 * sl)), 15, (255, 250, 240), -1)
        for k in range(5):
            a = (k - 2) * .30 + (.35 if cx < 600 else -.35 if cx > 800 else 0); p = np.int32([[cx - 14, cy + 60], [cx + 14, cy + 60], [cx + np.sin(a + .07) * 1900, cy + np.cos(a + .07) * 1900], [cx + np.sin(a - .07) * 1900, cy + np.cos(a - .07) * 1900]]); cv2.fillConvexPoly(beam, p, (62, 56, 50))
    im += cv2.GaussianBlur(L, (0, 0), 2.2) + add(L, 40, .9) + add(L, 130, 1.5) + add(L, 330, 1.4) + add(beam, 26, .38)
    f = np.clip((np.arange(h) - 1290) / 60, 0, 1)[:, None, None]; g = np.array([40, 58, 34], np.float32) * (1 + .10 * nz(h, w, 2)[..., None]) * (1.15 - .5 * (np.arange(h) / h))[:, None, None]; stripe = (((np.arange(h) - 1290).clip(0) ** .72 / 11).astype(int) % 2)[:, None, None]; im = im * (1 - f) + (g * (1 + .14 * stripe) + add(L, 330, .7)) * f
    im = im * (1 + .035 * nz(h, w, 1.5)[..., None]); cv2.imwrite(O + 'stadium.jpg', im.clip(0, 255).astype(np.uint8), [1, 89])
if __name__ == '__main__':
    import sys
    todo = {'wall': wall, 'paper': lambda: (paper('paper'), paper('paper2', seed=9, tone=(206, 222, 232)), paper('folder', w=1100, h=1500, seed=5, tone=(128, 178, 214), k=.45)), 'stamps': stamps, 'noise': noise, 'stadium': stadium}
    [f() for k, f in todo.items() if len(sys.argv) < 2 or k in sys.argv[1:]]
