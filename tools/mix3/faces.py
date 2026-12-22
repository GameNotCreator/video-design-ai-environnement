"""Face centre and half height of every clip, one key every 5 frames, smoothed. usage: faces.py <src dir> <out.json>"""
import cv2, glob, json, os, sys
import numpy as np
from concurrent.futures import ThreadPoolExecutor
cv2.setNumThreads(1)
def one(d):
    c = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'); fs = sorted(glob.glob(d + '/s*.jpg')); K = []
    for f in fs[::5]:
        g = cv2.imread(f, 0); r = c.detectMultiScale(g, 1.08, 6, minSize=(70, 70)); r = max(r, key=lambda q: q[2]) if len(r) else None
        K.append([np.nan] * 3 if r is None else [(r[0] + r[2] / 2) / 432, (r[1] + r[3] * .5) / 768, r[3] / 2 / 768])
    K = np.array(K); hit = np.isfinite(K[:, 0]).mean(); med = np.nanmedian(K, 0); K[np.abs(K[:, 0] - med[0]) > .2] = np.nan; K[np.abs(K[:, 1] - med[1]) > .13] = np.nan
    x = np.arange(len(K))
    for j in range(3):
        ok = np.isfinite(K[:, j]); K[:, j] = np.interp(x, x[ok], K[ok, j]); p = np.pad(K[:, j], 3, 'edge'); K[:, j] = np.array([np.median(p[i:i + 7]) for i in x]); p = np.pad(K[:, j], 2, 'edge'); K[:, j] = np.convolve(p, np.ones(5) / 5, 'valid')
    return os.path.basename(d), len(fs), hit, K.round(4).tolist()
with ThreadPoolExecutor(4) as ex: R = list(ex.map(one, sorted(glob.glob(sys.argv[1] + '/*'))))
json.dump({n: {'n': c, 'k': k} for n, c, h, k in R}, open(sys.argv[2], 'w'))
for n, c, h, k in R: print(n, c, f'{h:.2f}', np.median(k, 0).round(3), np.ptp(np.array(k), 0).round(3))
