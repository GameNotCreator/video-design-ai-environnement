"""video-172: rigid-body popcorn (pymunk) around the speaker, drawn with cut-outs of real popcorn (CC0 photo).
Two layers: b%05d.webp behind him, a%05d.webp in front of him, 1080x1920, one pair per film frame until the popcorn is gone; pile.webp for the end card.
usage: popcorn.py <sprites dir> <out dir> [part/parts]      time = film time of video-172 (timeline.json)"""
import cv2, glob, json, math, numpy as np, os, random, sys, pymunk
SP, OUT = sys.argv[1:3]; part, parts = map(int, (sys.argv[3] if len(sys.argv) > 3 else '0/1').split('/')); os.makedirs(OUT, exist_ok=True); cv2.setNumThreads(1)
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')) + '/'
W = json.load(open(R + 'tools/remotion/src/ugc4/timeline.json'))['172']; say = lambda w, k=0: [q[1] for q in W['words'] if q[0].lower().strip('.,').startswith(w)][k]; seg = lambda n: next(s[1] for s in W['segs'] if s[0] == n)
FPS, SUB, DROP, GONE = 30, 8, seg('why'), 1.45
A0, A1 = map(int, os.environ.get('POP_FRAMES', '0-99999').split('-'))  # redo only some frames
rnd = random.Random(11); HEAD = (540, 850); PHONE = (790, 1010); LOCK = (540, 1330)
E = []                                                      # (time, layer, x, y, vx, vy, radius)
def pop(t, n, layer, at=HEAD, spread=520, up=(1150, 1750), sx=75, r=None):
    for _ in range(n):
        rr = rnd.uniform(*(r or ((30, 48) if layer == 'a' else (19, 30))))
        E.append((t + rnd.uniform(0, .05) * (n > 2), layer, at[0] + rnd.uniform(-sx, sx), at[1] + rnd.uniform(-10, 25), rnd.uniform(-spread, spread), -rnd.uniform(*up), rr))
for t, a, b in ((-.42, 1, 1), (-.27, 1, 1), (-.14, 1, 1), (-.04, 1, 1), (.3, 1, 1), (.62, 1, 0), (.9, 1, 1), (1.18, 1, 1), (1.4, 1, 0), (1.58, 1, 1), (1.8, 1, 1), (2.02, 1, 1), (2.3, 1, 1), (2.55, 1, 1), (2.8, 1, 1)): pop(t, a, 'a'); pop(t + .08, b, 'b')
p = say('popcorn')
for t, a, b in ((p, 5, 6), (p + .2, 4, 5), (p + .42, 7, 8), (p + .62, 4, 5), (p + .85, 3, 4)): pop(t, a, 'a', spread=640); pop(t, b, 'b', spread=640)
t = seg('stim') + .1; slow = say('real')
while t < slow - .25: pop(t, 1, 'a', spread=600); pop(t + .03, 2, 'b', spread=640); t += .135
for q in (slow - .3, slow - .2, slow - .12, slow - .05): pop(q, 2, 'a', spread=560, up=(1500, 1900)); pop(q, 3, 'b', spread=640, up=(1450, 1950))
for q in (say('swipe'), say('swipe') + .2, say('again') + .12, say('again') + .32): pop(q, 4, 'a', PHONE, 420, (700, 1300), 60); pop(q, 3, 'b', PHONE, 420, (700, 1300), 60)
t = seg('focus') + .05
while t < seg('focus') + 1.75:
    for _ in range(2): E.append((t + rnd.uniform(0, .05), 'a', rnd.uniform(0, 1080), rnd.uniform(-160, -60), rnd.uniform(-60, 60), rnd.uniform(500, 1100), rnd.uniform(30, 48)))
    for _ in range(3): E.append((t + rnd.uniform(0, .05), 'b', rnd.uniform(0, 1080), rnd.uniform(-160, -60), rnd.uniform(-60, 60), rnd.uniform(500, 1100), rnd.uniform(19, 30)))
    t += .046
NEAR = [(rnd.uniform(.0, 1.0), x, rnd.uniform(95, 130), rnd.uniform(-2, 2), t0) for x, t0 in ((120, 3.55), (980, 4.3), (210, 6.2), (900, 6.9), (60, 11.9), (1010, 12.15), (250, 12.6), (860, 12.95), (150, 13.2))]
E.sort(key=lambda e: e[0]); print(sum(e[1] == 'a' for e in E), 'front', sum(e[1] == 'b' for e in E), 'back')
def space(floor):
    s = pymunk.Space(); s.iterations = 20; s.gravity = (0, 2500); s.damping = .93
    for a, b in (((-70, -900), (-70, 2400)), ((1150, -900), (1150, 2400)), ((-400, floor), (1500, floor))):
        q = pymunk.Segment(s.static_body, a, b, 40); q.friction = .9; q.elasticity = .1; s.add(q)
    return s
S = dict(a=space(2010), b=space(1690)); B = dict(a=[], b=[]); clock = lambda t: 1 - .84 * min(1, max(0, (t - (slow - .28)) / .3)) * (1 - min(1, max(0, (t - (seg('grab') - .25)) / .3)))
K = [cv2.imread(f, -1).astype(np.float32) / 255 for f in sorted(glob.glob(SP + '/k*.png'))]
for i, k in enumerate(K): k[..., :3] *= k[..., 3:]
FR = []; i = 0; t = -.5; N = round((DROP + GONE) * FPS) + 1; dt = 1 / FPS / SUB; snap = None
for n in range(-15, N):
    for _ in range(SUB):
        while i < len(E) and E[i][0] <= t:
            _, l, x, y, vx, vy, r = E[i]; b = pymunk.Body(1, pymunk.moment_for_circle(1, 0, r)); b.position = x, y; b.velocity = vx, vy; b.angle = rnd.uniform(0, 6.28); b.angular_velocity = rnd.uniform(-9, 9); c = pymunk.Circle(b, r * .86); c.friction = .85; c.elasticity = .18; S[l].add(b, c)
            B[l].append((b, r, rnd.randrange(len(K)), rnd.random() < .5, t, rnd.uniform(.86, 1.06))); i += 1
        q = clock(t) if t < DROP else 0
        if q:
            for s in S.values(): s.step(dt * q)
        t += dt
    if n >= 0: FR.append({l: [(b.position.x, b.position.y, b.angle, b.velocity.y * clock(t), r, k, f, max(0, t - t0), sh) for b, r, k, f, t0, sh in B[l]] for l in 'ab'})
top = lambda l, x: min([p[1] - p[4] for p in FR[-1][l] if abs(p[0] - x) < 90] or [9999]); print('pile top', {l: [round(top(l, x)) for x in (100, 320, 540, 760, 980)] for l in 'ab'})
def put(C, k, x, y, r, ang, flip, a=1., sh=1., tint=(.90, .965, 1.0), blur=0, shadow=.42, mb=0):
    s = 2.25 * r / 300; ca, sa = math.cos(ang) * s, math.sin(ang) * s; h = int(r * 1.75 + 14 + 3 * blur + 2.5 * mb); x0, y0 = int(x) - h, int(y) - h; m = 150
    im = K[k][:, ::-1] if flip else K[k]
    M = np.float32([[ca, -sa, x - x0 - (ca - sa) * m], [sa, ca, y - y0 - (sa + ca) * m]]); q = cv2.warpAffine(im, M, (2 * h, 2 * h), flags=cv2.INTER_AREA if s < .5 else cv2.INTER_LINEAR)
    if mb: q = cv2.GaussianBlur(q, (0, 0), sigmaX=.6, sigmaY=mb)
    if blur: q = cv2.GaussianBlur(q, (0, 0), blur)
    X0, Y0, X1, Y1 = max(0, x0), max(0, y0), min(1080, x0 + 2 * h), min(1920, y0 + 2 * h)
    if X1 <= X0 or Y1 <= Y0: return
    D = C[Y0:Y1, X0:X1]
    if shadow:
        z = cv2.GaussianBlur(cv2.warpAffine(q[..., 3], np.float32([[1, 0, r * .10], [0, 1, r * .26]]), (2 * h, 2 * h)), (0, 0), r * .2)[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0, None] * shadow * a
        D[..., :3] = D[..., :3] * (1 - z) + z * np.float32([.06, .11, .17]); D[..., 3:] = D[..., 3:] * (1 - z) + z
    q = q[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0] * a; D[..., :3] = D[..., :3] * (1 - q[..., 3:]) + q[..., :3] * np.float32(tint) * sh; D[..., 3:] = D[..., 3:] * (1 - q[..., 3:]) + q[..., 3:]
def save(C, f): a = np.maximum(C[..., 3:], 1e-4); o = np.dstack([np.clip(C[..., :3] / a, 0, 1), C[..., 3]]); cv2.imwrite(f, (o * 255 + .5).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 90])
DESK = 1 - cv2.imread(R + 'tools/remotion/public/ugc4/desk.png', -1)[..., 3:].astype(np.float32) / 255
for n, F in enumerate(FR):
    if n % parts != part or not A0 <= n < A1: continue
    t = n / FPS
    for l in 'ab':
        C = np.zeros((1920, 1080, 4), np.float32)
        for j, (x, y, an, vy, r, k, f, age, sh) in enumerate(F[l]):
            if y < -220: continue
            g = min(1, .25 + age / .09)                      # a kernel bursts open in 3 frames
            if t > DROP:                                    # everything is pulled into the phone, nearest kernels first
                d = math.hypot(x - LOCK[0], y - LOCK[1]); fly = y < 1230 or abs(vy) > 160; w = np.clip((t - DROP - (.0 if fly else .10 + d / 1500 * .5)) / (.42 if fly else .62), 0, 1); e = w ** 2.2
                if w >= 1: continue
                a0 = math.atan2(y - LOCK[1], x - LOCK[0]) + 1.5 * e; dd = d * (1 - e); x, y = LOCK[0] + math.cos(a0) * dd, LOCK[1] + math.sin(a0) * dd; g = 1 - .72 * e; an += 5 * e; vy = 0
            dark = sh * (.86 if l == 'b' else 1)
            v = abs(vy) / FPS if t < DROP else 0
            put(C, k, x, y, r * g, an, f, 1, dark, blur=1.1 if l == 'b' else 0, mb=v * .17 if v > 22 else 0, shadow=.42 if v < 22 else 0, tint=(.80, .92, 1.0) if l == 'b' else (.88, .965, 1.0))
        if l == 'a':
            for z, x, r, sp, t0 in NEAR:                    # a few pieces close to the lens, out of focus
                y = -200 + (t - t0) * 2300
                if t >= t0 and y < 2150: put(C, int(z * 9), x, y, r, sp * (t - t0) * 2, z > .5, 1, .97, blur=9, shadow=0)
        if l == 'b': C *= DESK
        save(C, f'{OUT}/{l}{n:05d}.webp')
    if n % 60 == part: print(n, flush=True)
if part == 0 and not os.environ.get('POP_FRAMES'):                                               # end card: a resting pile
    rnd.seed(5); s = space(1990); L = []
    for j in range(95):
        r = rnd.uniform(34, 58); b = pymunk.Body(1, pymunk.moment_for_circle(1, 0, r)); b.position = rnd.uniform(0, 1080), rnd.uniform(-2600, 1500); b.angle = rnd.uniform(0, 6.28); c = pymunk.Circle(b, r * .86); c.friction = .9; s.add(b, c); L.append((b, r, rnd.randrange(len(K)), rnd.random() < .5))
    for _ in range(1600): s.step(1 / 240)
    C = np.zeros((1920, 1080, 4), np.float32)
    for b, r, k, f in sorted(L, key=lambda q: q[0].position.y): put(C, k, b.position.x, b.position.y, r, b.angle, f)
    save(C, f'{OUT}/pile.webp'); print('pile', round(min(b.position.y for b, *_ in L)))
print('done', part, len(FR))
