"""Empty-ish room: median of frames spread over the take; reference for stabilising. usage: plate.py <take.mp4> <out png>"""
import cv2, numpy as np, sys
c = cv2.VideoCapture(sys.argv[1]); F = []; i = 0
while 1:
    ok, f = c.read()
    if not ok: break
    if i % 21 == 0: F.append(f)
    i += 1
cv2.imwrite(sys.argv[2], np.median(np.stack(F), 0).astype(np.uint8))
