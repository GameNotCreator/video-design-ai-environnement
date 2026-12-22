"""video-174: chalkboard that replaces the wall (board.webp), and the grain that turns vector strokes into chalk (chalk.png). usage: board.py <out dir>"""
import cv2, numpy as np, sys
O = sys.argv[1].rstrip('/') + '/'; R = np.random.default_rng(4); W, H = 1080, 1920
n = lambda sx, sy: (lambda z: (z - z.mean()) / z.std())(cv2.GaussianBlur(R.standard_normal((H, W)).astype(np.float32), (0, 0), sigmaX=sx, sigmaY=sy))
im = np.zeros((H, W, 3), np.float32); im[:] = (57, 74, 50)                                   # BGR deep green
im += (n(120, 90) * 4 + n(46, 9) * 2.6 + n(14, 3) * 1.5 + n(.7, .7) * 1.7)[..., None] * np.float32([.95, 1.05, .95])
for _ in range(16):                                                                            # old eraser passes
    m = np.zeros((H, W), np.float32); x, y = R.uniform(-100, W), R.uniform(120, 1330); a = R.uniform(-.35, .2); L = R.uniform(260, 620); d = np.float32([np.cos(a), np.sin(a)]) * L
    cv2.line(m, (int(x), int(y)), (int(x + d[0]), int(y + d[1])), 1., int(R.uniform(46, 90))); m = cv2.GaussianBlur(m, (0, 0), 13); im += (m * (3.6 + 2.2 * n(30, 2)))[..., None]
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); light = np.exp(-(((xx + 60) / 760) ** 2 + ((yy - 520) / 900) ** 2)); im *= (.74 + .62 * light)[..., None]; im += (light * 13)[..., None] * np.float32([.55, .85, 1.])
def wood(y0, y1, base, hi):
    z = cv2.GaussianBlur(R.standard_normal((y1 - y0, W)).astype(np.float32), (0, 0), sigmaX=60, sigmaY=1.6); z = z / z.std(); c = np.float32(base) + z[..., None] * np.float32([5, 8, 11]); g = np.linspace(0, 1, y1 - y0)[:, None, None]; c = c * (1.12 - .34 * g) + hi * np.exp(-(g / .08) ** 2); return c * (.80 + .42 * light[y0:y1, :, None])
im[0:64] = (196, 206, 214); im[0:64] *= (.72 + .35 * light[0:64, :, None]); im[64:112] = wood(64, 112, (62, 104, 150), 26); im[112:132] *= np.linspace(.55, 1, 20)[:, None, None]
B = 1372; im[B:B + 30] = wood(B, B + 30, (62, 104, 150), 22); im[B + 30:B + 58] = wood(B + 30, B + 58, (78, 124, 172), 34)                       # tray
wall = np.float32([172, 190, 205]) * (.62 + .42 * light[B + 58:, :, None]) + n(2, 2)[B + 58:, :, None] * .8; wall[:46] *= np.linspace(.62, 1, 46)[:, None, None]; im[B + 58:] = wall
def stick(x, w, col):                                                                          # chalk sticks and eraser on the tray
    y = B + 24; cv2.rectangle(im, (x + 2, y + 15), (x + w + 3, y + 19), (40, 62, 92), -1); cv2.rectangle(im, (x, y), (x + w, y + 15), col, -1); im[y:y + 4, x:x + w] += 20; im[y + 11:y + 15, x:x + w] *= .84
stick(38, 62, (238, 242, 244)); stick(112, 44, (120, 214, 246)); stick(930, 56, (238, 242, 244)); stick(998, 40, (92, 92, 226))
cv2.imwrite(O + 'board.webp', im.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 93])
g = n(.8, .8) * .55 + n(2.2, 2.2) * .5 + n(7, 7) * .28; a = np.clip(.86 + g * .30, .16, 1); cv2.imwrite(O + 'chalk.png', np.dstack([np.full((H, W, 3), 255, np.uint8), (a * 255).astype(np.uint8)]))
