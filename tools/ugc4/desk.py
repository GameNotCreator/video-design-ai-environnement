"""Static mask of what stands in front of the wall when the wall is replaced: desk, pot plant, books, candle. usage: desk.py <frame 0 jpg> <out png>"""
import cv2, numpy as np, sys
f = cv2.imread(sys.argv[1]); M = np.zeros((1920, 1080), np.uint8)
cv2.fillPoly(M, [np.int32([(0, 1526), (258, 1526), (300, 1608), (560, 1609), (1080, 1613), (1080, 1920), (0, 1920)])], 255)
x1, y0, y1 = 165, 1395, 1660; c = f[y0:y1, 0:x1]; m = np.full(c.shape[:2], cv2.GC_PR_BGD, np.uint8); h = cv2.cvtColor(c, cv2.COLOR_BGR2HSV)
green = (h[..., 0] > 28) & (h[..., 0] < 55) & (h[..., 1] > 95) & (h[..., 2] < 215); m[green] = cv2.GC_FGD
yy, xx = np.mgrid[y0:y1, 0:x1]; m[(xx < 62) & (yy > 1500)] = cv2.GC_FGD; m[(xx > 82) & (yy < 1430)] = cv2.GC_BGD; m[(xx > 140)] = cv2.GC_BGD; m[(xx > 75) & (xx < 100) & (yy > 1440) & (yy < 1460) & ~green] = cv2.GC_PR_BGD
cv2.grabCut(c, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 3, cv2.GC_INIT_WITH_MASK)
g = np.where((m == 1) | (m == 3), 255, 0).astype(np.uint8); g = cv2.morphologyEx(g, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); M[y0:y1, 0:x1] = np.maximum(M[y0:y1, 0:x1], g)
cv2.fillPoly(M, [np.int32([(184, 1506), (190, 1500), (262, 1500), (268, 1508), (264, 1575), (280, 1590), (276, 1612), (168, 1612), (166, 1586), (186, 1576)])], 255)   # candle
a = cv2.GaussianBlur(M, (0, 0), 1.1); cv2.imwrite(sys.argv[2], np.dstack([a, a, a, a]))
if len(sys.argv) > 3: k = a[..., None] / 255.; cv2.imwrite(sys.argv[3], (f * k + np.float32([46, 62, 40]) * (1 - k))[1300:].astype(np.uint8))
