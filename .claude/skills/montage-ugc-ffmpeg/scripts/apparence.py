#!/usr/bin/env python3
"""Change l'apparence d'une personne à l'image : couleur du pull, des cheveux, barbe, lunettes. Visage, corps et peau ne changent pas.
usage : apparence.py entree.mp4 sortie.mp4 --personne generee|consentante [--accord "nom ou référence de l'accord écrit"]
        [--pull "#7a1f2b"] [--cheveux "#5a3a22"] [--barbe courte|pleine] [--couleur-barbe "#2a1c14"]
        [--lunettes rondes|carrees|papillon] [--monture "#1c1c1f"] [--image 2.0]
--image t : une seule image avant/après (JPEG), pour régler avant de lancer le rendu (environ 1 s de calcul par image, réparti sur les processeurs).
Personne réelle : adulte, non célèbre, accord écrit pour CE changement. Installer : pip install mediapipe opencv-python-headless numpy"""
import argparse, os, subprocess, sys, urllib.request
from concurrent.futures import ProcessPoolExecutor
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('e'); a.add_argument('s'); a.add_argument('--personne', required=True, choices=['generee', 'consentante']); a.add_argument('--accord'); a.add_argument('--pull'); a.add_argument('--cheveux'); a.add_argument('--barbe', choices=['courte', 'pleine']); a.add_argument('--couleur-barbe'); a.add_argument('--lunettes', choices=['rondes', 'carrees', 'papillon']); a.add_argument('--monture', default='#1c1c1f'); a.add_argument('--image', type=float); a.add_argument('--modeles', default=os.path.expanduser('~/.cache/apparence')); a.add_argument('--processus', type=int, default=max(1, (os.cpu_count() or 2) - 1))
if __name__ == '__main__': A = a.parse_args()
else: A = None
try: import cv2, numpy as np
except ImportError: sys.exit('✗ pip install mediapipe opencv-python-headless numpy')
URL = 'https://storage.googleapis.com/mediapipe-models/'
MOD = dict(seg=URL + 'image_segmenter/selfie_multiclass_256x256/float32/latest/selfie_multiclass_256x256.tflite', face=URL + 'face_landmarker/face_landmarker/float16/latest/face_landmarker.task')
hexa = lambda h: np.array([int(h.lstrip('#')[i:i + 2], 16) for i in (4, 2, 0)], np.float32) / 255   # BGR
lab = lambda x: cv2.cvtColor(x.astype(np.float32), cv2.COLOR_BGR2LAB); bgr = lambda x: np.clip(cv2.cvtColor(x.astype(np.float32), cv2.COLOR_LAB2BGR), 0, 1)
def doux(x, u, v): t = np.clip((x - u) / (v - u), 0, 1); return t * t * (3 - 2 * t)
def guide(I, p, r=7, e=8e-4):   # colle le bord du masque au bord de l'image
    k = (2 * r + 1,) * 2; B = lambda q: cv2.boxFilter(q, -1, k); mI, mp = B(I), B(p); a_ = (B(I * p) - mI * mp) / (B(I * I) - mI * mI + e); return np.clip(B(a_) * I + B(mp - a_ * mI), 0, 1)
_M = {}
def modeles(d):
    if not _M:
        import mediapipe as mp; v = mp.tasks.vision; b = lambda k: mp.tasks.BaseOptions(model_asset_path=os.path.join(d, k))
        _M.update(mp=mp, seg=v.ImageSegmenter.create_from_options(v.ImageSegmenterOptions(base_options=b('seg.tflite'), output_confidence_masks=True)), face=v.FaceLandmarker.create_from_options(v.FaceLandmarkerOptions(base_options=b('face.task'), num_faces=2)))
    return _M
def analyse(f, d):
    m = modeles(d); H, W = f.shape[:2]; im = lambda x: m['mp'].Image(image_format=m['mp'].ImageFormat.SRGB, data=np.ascontiguousarray(x[..., ::-1]))
    r = m['face'].detect(im(cv2.resize(f, (W // 2, H // 2), interpolation=cv2.INTER_AREA))); L = np.array([[p.x * W, p.y * H, p.z * W] for p in r.face_landmarks[0]], np.float32) if r.face_landmarks else None
    seg = lambda x: np.stack([np.squeeze(c.numpy_view()) for c in m['seg'].segment(im(cv2.resize(x, (512, 512), interpolation=cv2.INTER_AREA))).confidence_masks])
    w, h = W // 2, H // 2; S = np.stack([cv2.resize(c, (w, h)) for c in seg(f)]); P = np.full((h, w), .35, np.float32); S = S * P
    if L is not None:   # deux carrés plus fins, tête et buste, fondus dans la vue d'ensemble
        cx, cy = L[4, :2]; q = float(np.clip(np.linalg.norm(L[263, :2] - L[33, :2]) * 5.2, .5 * min(W, H), min(W, H)))
        for y in (cy - .1 * q, cy + .62 * q):
            x0, y0, n = int(np.clip(cx - q / 2, 0, W - q)), int(np.clip(y - q / 2, 0, H - q)), int(q); c = seg(f[y0:y0 + n, x0:x0 + n]); g = np.minimum(np.arange(n // 2), np.arange(n // 2)[::-1]).astype(np.float32); g = np.clip(np.minimum(g[None], g[:, None]) / (n * .06), 0, 1)
            for k in range(len(S)): S[k][y0 // 2:y0 // 2 + n // 2, x0 // 2:x0 // 2 + n // 2] += cv2.resize(c[k], (n // 2, n // 2)) * g
            P[y0 // 2:y0 // 2 + n // 2, x0 // 2:x0 // 2 + n // 2] += g
    S /= P; return L, (np.clip(np.stack([S[1], S[4], S[2] + S[3]]), 0, 1) * 255).astype(np.uint8), (0 if not r.face_landmarks else len(r.face_landmarks))
YEUX = [[33, 7, 163, 144, 145, 153, 154, 155, 133, 173, 157, 158, 159, 160, 161, 246], [263, 249, 390, 373, 374, 380, 381, 382, 362, 398, 384, 385, 386, 387, 388, 466]]; LEVRES = [61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291, 409, 270, 269, 267, 0, 37, 39, 40, 185]
MACHOIRE = [132, 58, 172, 136, 150, 149, 176, 148, 152, 377, 400, 378, 379, 365, 397, 288, 361, 323, 411, 410, 287, 2, 57, 186, 187, 93]
def poly(s, p, flou=0): m = np.zeros(s, np.uint8); cv2.fillPoly(m, [np.round(p * 16).astype(np.int32)], 255, cv2.LINE_AA, 4); m = m.astype(np.float32) / 255; return cv2.GaussianBlur(m, (0, 0), flou) if flou else m
class Visage:
    def __init__(s, l): n = lambda v: v / np.linalg.norm(v); s.l = l; s.x = n(l[263] - l[33]); d = n(l[152] - l[10]); s.z = n(np.cross(s.x, d)); s.y = np.cross(s.z, s.x); s.s = float(np.linalg.norm(l[263] - l[33])); s.o = (l[168] + l[6]) / 2
    def P(s, q): q = np.asarray(q, np.float32); return (s.o + s.s * (q[..., :1] * s.x + q[..., 1:2] * s.y + q[..., 2:3] * s.z))[..., :2]
_n = None
def poils(V, W, H):
    global _n
    if _n is None:
        r = np.random.default_rng(5); t = np.zeros((512, 512), np.float32)
        for _ in range(9000): x, y = r.random(2) * 512; an = np.pi / 2 + (x - 256) / 420 + r.normal() * .35; q = r.uniform(4, 10); cv2.line(t, (int(x * 16), int(y * 16)), (int((x + np.cos(an) * q) * 16), int((y + np.sin(an) * q) * 16)), float(r.uniform(.35, 1)), 1, cv2.LINE_AA, 4)
        _n = np.clip(cv2.GaussianBlur(t, (0, 0), .7) * 1.25, 0, 1)
    q = V.P(np.array([[-.85, .1, -.1], [.85, .1, -.1], [.85, 1.75, -.1], [-.85, 1.75, -.1]])); return cv2.warpPerspective(_n, cv2.getPerspectiveTransform(np.float32([[0, 0], [512, 0], [512, 512], [0, 512]]), q.astype(np.float32)), (W, H), flags=cv2.INTER_AREA)
def verre(k, g):
    t = np.linspace(0, 2 * np.pi, 72, endpoint=False); c, s = np.cos(t), np.sin(t)
    if k == 'rondes': X, Y = .315 * c, .30 * s
    elif k == 'carrees': X, Y = .325 * np.sign(c) * np.abs(c) ** .55, .255 * np.sign(s) * np.abs(s) ** .55
    else: X = .335 * c; Y = .255 * s; Y = Y - .09 * np.clip(X * g / .335, 0, 1) ** 2 * (Y < 0)
    return np.stack([X + g * .415, Y + .10, .17 - .12 * ((X + g * .415) / .75) ** 2], 1)
def lunettes(y, V, cheveux, peau, forme, coul):
    H, W = y.shape[:2]; c, R, n = V.o[:2], V.s * 1.35, 2; x0, y0, x1, y1 = [int(v) for v in (max(0, c[0] - R), max(0, c[1] - R * .8), min(W, c[0] + R), min(H, c[1] + R * .9))]; w, h = x1 - x0, y1 - y0
    if w < 20 or h < 20: return y
    fr, le, br = (np.zeros((h * n, w * n), np.uint8) for _ in range(3)); q = lambda p: np.round((p - [x0, y0]) * n * 16).astype(np.int32); ep = max(1, round(V.s * .034 * n))
    for g in (-1, 1): e = q(V.P(verre(forme, g))); cv2.fillPoly(le, [e], 255, cv2.LINE_AA, 4); cv2.polylines(fr, [e], True, 255, ep, cv2.LINE_AA, 4)
    cv2.polylines(fr, [q(V.P([[-.105 + .021 * i, .045 - .05 * np.sin(np.pi * i / 10), .18] for i in range(11)]))], False, 255, ep, cv2.LINE_AA, 4)
    for g, o in ((-1, 127), (1, 356)):
        p = V.P([g * .735, 0, .05]); r = V.l[o, :2] + V.y[:2] * V.s * .02
        if float(np.dot(r - p, V.x[:2])) * g / V.s > .02: cv2.line(br, tuple(q(p).tolist()), tuple(q(p + (r - p) * 1.06).tolist()), 255, ep, cv2.LINE_AA, 4)
    d = lambda t: cv2.resize(t, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; fr, le, br = d(fr), d(le), d(br); br *= np.clip(1 - cheveux[y0:y1, x0:x1] * 1.6, 0, 1) * np.clip(peau[y0:y1, x0:x1] * 1.5, 0, 1) * (1 - le); T = np.maximum(fr, br); k = V.s; r = y[y0:y1, x0:x1].copy()
    r *= 1 - (cv2.GaussianBlur(np.roll(T, (int(k * .045), int(k * .012)), (0, 1)), (0, 0), max(.3, k * .022)) * .42)[..., None]; le *= 1 - fr; r *= 1 - le[..., None] * .03
    Y, X = np.mgrid[0:h, 0:w].astype(np.float32); v = ((X + x0 - c[0]) * V.y[0] + (Y + y0 - c[1]) * V.y[1]) / k; u = ((X + x0 - c[0]) * V.x[0] + (Y + y0 - c[1]) * V.x[1]) / k; r += (le * np.exp(-((np.mod(u + v * .7 + V.z[0] * .9 + .12, .8) - .22) / .07) ** 2) * doux(-v, -.35, .25) * .10)[..., None]
    col = coul * (.75 + .6 * doux(-(v + .05), -.25, .3))[..., None] + .05; y = y.copy(); y[y0:y1, x0:x1] = r * (1 - T[..., None]) + col * T[..., None]; return y
def applique(f, m, l, o, ref):
    H, W = f.shape[:2]; x = f.astype(np.float32) / 255; g = cv2.cvtColor(cv2.resize(x, (W // 2, H // 2), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY); M = [cv2.resize(guide(g, k.astype(np.float32) / 255), (W, H)) for k in m]; s = np.maximum(sum(M), 1); ch, pu, pe = [k / s for k in M]; L = lab(x)
    if o['pull']:   # on garde les plis (écart à la clarté médiane du tissu), on déplace la couleur
        c = lab(hexa(o['pull'])[None, None])[0, 0]; d = L[..., 0] - ref['pull']; nl = c[0] + d * .9; nl = np.where(nl < 4, 4 * np.exp((np.minimum(nl, 4) - 4) / 8), np.minimum(nl, 98)); k = np.clip(nl / max(c[0], 1), .25, 1.5)[..., None] ** .8; N = np.dstack([nl, *(np.ones_like(nl) * c[i] for i in (1, 2))]); N[..., 1:] = N[..., 1:] * k + (L[..., 1:] - cv2.blur(L[..., 1:], (31, 31))) * .3; L = L + (N - L) * pu[..., None]
    if o['cheveux']: c = lab(hexa(o['cheveux'])[None, None])[0, 0]; nl = np.clip(c[0] + (L[..., 0] - ref['cheveux']) * 1.05, 2, 97); k = np.clip(nl / max(c[0], 1), .2, 1.6)[..., None] ** .7; N = np.dstack([nl, np.ones_like(nl) * c[1], np.ones_like(nl) * c[2]]); N[..., 1:] *= k; L = L + (N - L) * ch[..., None]
    y = bgr(L).astype(np.float32)
    if l is not None:
        V = Visage(l)
        if o['barbe']:
            z = poly((H, W), l[MACHOIRE, :2], V.s * .05) * np.clip(1 - poly((H, W), l[LEVRES, :2], 2), 0, 1) * np.clip(pe * 1.2, 0, 1); c = hexa(o['couleur_barbe'])[None, None] if o['couleur_barbe'] else np.clip(ref['teinte_cheveux'], .02, .5)[None, None]; k = np.clip(z * (.42 + .78 * poils(V, W, H)) * dict(courte=.55, pleine=.95)[o['barbe']], 0, .9)[..., None]; y = y * (1 - k) + (y * c * .35 + c * .5) * k
        if o['lunettes']: y = lunettes(y, V, ch, pe, o['lunettes'], hexa(o['monture']))
    return (np.clip(y, 0, 1) * 255 + .5).astype(np.uint8)
def lit(p, W, H, n0, n1, ips):
    q = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', p, '-vf', f'fps={ips},trim=start_frame={n0}:end_frame={n1},setpts=PTS-STARTPTS', '-fps_mode', 'passthrough', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE)
    try:
        while len(b := q.stdout.read(W * H * 3)) == W * H * 3: yield np.frombuffer(b, np.uint8).reshape(H, W, 3)
    finally: q.kill(); q.wait()
def passe1(j): cv2.setNumThreads(1); p, W, H, u, v, ips, d = j; return [analyse(f, d) for f in lit(p, W, H, u, v, ips)]
def passe2(j):
    cv2.setNumThreads(1); p, W, H, u, v, ips, R, o, ref, tmp = j; f = f'{tmp}.{u:06d}.mkv'; w = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', ips, '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-crf', '12', '-preset', 'veryfast', f], stdin=subprocess.PIPE)
    for im, (l, m) in zip(lit(p, W, H, u, v, ips), R): w.stdin.write(applique(im, m, l, o, ref).tobytes())
    w.stdin.close(); w.wait(); return f
def main():
    if A.personne == 'consentante' and not A.accord: sys.exit('✗ personne réelle : --accord est obligatoire (accord écrit, adulte, pour CE changement et cet usage). Sans accord, ne pas faire le changement.')
    o = {k: getattr(A, k) for k in ('pull', 'cheveux', 'barbe', 'couleur_barbe', 'lunettes', 'monture')}
    if not any(o[k] for k in ('pull', 'cheveux', 'barbe', 'lunettes')): sys.exit('✗ rien à changer : --pull, --cheveux, --barbe ou --lunettes')
    os.makedirs(A.modeles, exist_ok=True)
    for k, f in (('seg', 'seg.tflite'), ('face', 'face.task')):
        c = os.path.join(A.modeles, f)
        if not os.path.exists(c): print('téléchargement', f); urllib.request.urlretrieve(MOD[k], c + '.part'); os.rename(c + '.part', c)
    q = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,avg_frame_rate:format=duration', '-of', 'default=nw=1:nk=1', A.e], capture_output=True, text=True).stdout.split(); W, H, ips, D = int(q[0]), int(q[1]), q[2], float(q[3]); r = eval(ips.replace('/', '*1.0/')) if '/' in ips else float(ips); N = round(D * r)
    if W % 2 or H % 2: sys.exit('✗ dimensions impaires : recadrer d’abord')
    def reference(E):   # médianes sur tout le clip : la couleur ne clignote pas
        P, C, T = [], [], []
        for f, (l, m, _) in E: h = cv2.resize(f.astype(np.float32) / 255, (W // 4, H // 4), interpolation=cv2.INTER_AREA); L = lab(h)[..., 0]; q = [cv2.resize(k, (W // 4, H // 4)) for k in m]; P.append(L[q[1] > 200]); C.append(L[q[0] > 200]); T.append(h[q[0] > 200])
        z = lambda v, d: float(np.median(np.concatenate(v))) if sum(map(len, v)) > 50 else d; t = np.concatenate(T); return dict(pull=z(P, 50.), cheveux=z(C, 25.), teinte_cheveux=np.median(t, 0) if len(t) > 50 else np.float32([.08, .11, .16]))
    if A.image is not None:
        n = min(N - 1, round(A.image * r)); f = next(lit(A.e, W, H, n, n + 1, ips)); e = analyse(f, A.modeles); g = applique(f, e[1], e[0], o, reference([(f, e)])); cv2.imwrite(A.s, np.hstack([f, g]), [cv2.IMWRITE_JPEG_QUALITY, 90]); print(f'✓ {A.s} : avant | après à {A.image} s' + ('' if e[0] is not None else ' ! aucun visage trouvé')); return
    pas = max(1, -(-N // (A.processus * 2))); B = [(i, min(N, i + pas)) for i in range(0, N, pas)]
    with ProcessPoolExecutor(A.processus) as X:
        R = sum(X.map(passe1, [(A.e, W, H, u, v, ips, A.modeles) for u, v in B]), []); vus = [i for i, e in enumerate(R) if e[0] is not None]
        if not vus and (o['barbe'] or o['lunettes']): sys.exit('✗ aucun visage trouvé')
        if any(e[2] > 1 for e in R): print('! plusieurs visages : seul le premier trouvé est modifié. Recadrer sur une personne.')
        if vus:   # points du visage : trous courts comblés, puis lissés, sinon les lunettes tremblent
            Z = np.stack([R[min(vus, key=lambda j: abs(j - i))][0] for i in range(len(R))]); saut = np.linalg.norm(np.diff(Z[:, 4, :2], axis=0), axis=1); bord = [0, *[i + 1 for i, s in enumerate(saut) if s > np.linalg.norm(Z[i, 263] - Z[i, 33]) * .8], len(Z)]; g = np.exp(-.5 * (np.arange(-3, 4) / 1.1) ** 2); g /= g.sum()
            for u, v in zip(bord, bord[1:]): p = np.pad(Z[u:v], ((3, 3), (0, 0), (0, 0)), 'edge'); Z[u:v] = sum(g[k] * p[k:k + v - u] for k in range(7))
        loin = lambda i: not vus or min(abs(i - j) for j in vus) > 5; ech = list(range(0, len(R), max(1, len(R) // 12)))[:12]; ref = reference([(next(lit(A.e, W, H, i, i + 1, ips)), R[i]) for i in ech])
        F = list(X.map(passe2, [(A.e, W, H, u, v, ips, [(None if loin(i) else Z[i], R[i][1]) for i in range(u, min(v, len(R)))], o, ref, A.s) for u, v in B if u < len(R)]))
    L = A.s + '.txt'; open(L, 'w').writelines(f"file '{os.path.abspath(f)}'\n" for f in F); subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', L, '-i', A.e, '-map', '0:v', '-map', '1:a?', '-c:v', 'libx264', '-crf', '14', '-preset', 'medium', '-c:a', 'copy', A.s], check=True); [os.remove(f) for f in F + [L]]
    print(f'✓ {A.s} : {len(R)} images, visage trouvé sur {len(vus)}. Regarder une planche avant de continuer ; étiquette « contenu IA » à mettre au post.')
if __name__ == '__main__': main()
