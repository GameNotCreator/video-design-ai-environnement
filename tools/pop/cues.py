"""video-180 to 182: sound cues (video/video-N/sound.json) and subtitles, from the same word times as the picture.  cues.py <timeline.json> <id>…"""
import json, os, re, sys
T = json.load(open(sys.argv[1])); ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); TAIL = 3.2
MUS = {'180': ('client-cameras', 27.52, 'app'), '181': ('client-hyfr', 41.16, 'app'), '182': ('client-trust-issues', 17.16, None)}
for i in sys.argv[2:]:
    J = T[i]; A = {s[0]: s[1] for s in J['segs']}; B = {s[0]: s[2] for s in J['segs']}; E = J['end']
    def w(x, k=0): return [q for q in J['words'] if re.sub(r"[^a-z']", '', q[0].lower()).startswith(x)][k][1]
    f = []; add = lambda t, n, g: f.append([round(max(0, t), 3), n, g])
    def many(n, ts, g): [add(t, n, g * (1 + .25 * (k % 3 - 1))) for k, t in enumerate(ts)]
    if i == '180':
        pop, feed, slow = w('popcorn') - .12, w('so') - .3, w('real') - .12
        add(0, 'ticks', .3); many('page', [pop, feed, slow, A['focus'] - .12, A['book'] - .12, A['will'] - .12, A['set'] - .1, w('select') - .2, A['laptop'] - .1, A['wont'] - .1, A['keep'] - .1, A['cta'] - .1], .6)
        add(pop + .1, 'thud', .8); many('pop', [pop + .2 + k * .13 for k in range(11)], .42); many('tick', [feed + .3 + k * .2 for k in range(11)], .45); add(slow + .05, 'leave', .6); add(w('slow') - .05, 'switch', .6)
        many('pop', [A['focus'] - .12 + x for x in (.75, 1.1, 1.45, 1.8)], .55); add(w('read'), 'ticks', .4); add(B['will'] - .55, 'flap', .9); add(B['will'] - .3, 'thud', .6); add(A['app'] - .9, 'riser', .3)
        add(A['app'], 'hit', .75); add(A['app'] + .05, 'lock', .8); add(w('welockin') - .08, 'stamp', .7); add(w('set') - .05, 'ticks', .4); add(w('timer') + .15, 'switch', .7); many('click', [w('which') - .12 + k * .22 for k in range(5)], .6)
        add(w('block', 1) + .15, 'lock', 1.1); add(w('blocked') + .05, 'lock', 1.2); add(w('try') + .1, 'click', .8); add(w('doom', 1) + .2, 'lock', 1.1); many('thud', [w('simply'), w("won't") + .05, w('let') + .05], .8)
        many('pop', [w('all') - .2 + k * .06 for k in range(7)], .3); add(w('quit') + .05, 'switch', 1.0); add(A['cta'] + .3, 'pop', .6); add(w('off') - .1, 'ding', .45)
    if i == '181':
        pcs = w('popcorn') - .1
        add(w('pages') - .22, 'whoosh', .6); add(w('pages') - .1, 'meow', .55); add(pcs, 'thud', 1.); add(w('brain') - .05, 'thud', .8); many('pop', [pcs + .1 + k * .12 for k in range(13)], .42); add(w('instant') - .1, 'whoosh', .5); add(w('instant'), 'heart', .8)
        add(w('real') - .12, 'leave', .9); add(w('slow') - .1, 'switch', .5); add(A['grab'], 'buzz', .9); add(w('phone') + .2, 'whoosh', .45); many('tick', [w('swipe') + k * .15 for k in range(4)], .6)
        add(A['will'] + .05, 'pop', .5); add(w('willpower') - .22, 'whoosh', .35); add(w('not', 0) - .02, 'stamp', .7); add(A['delete'] + .12, 'dlg', .8); add(w('apps') + .28, 'click', 1.); add(w('apps') + .62, 'ding', .5); add(w('when') - .05, 'whoosh', .4); add(w('when') + .05, 'notif', .6); add(A['app'] - .85, 'riser', .28)
        add(A['app'], 'hit', .8); add(w('designed') - .1, 'pop', .8); add(w('welockin') - .02, 'lock', .9); add(A['set'], 'whoosh', .6); add(w('set'), 'ticks', .4); add(w('timer') + .2, 'switch', .7); many('click', [w('which') - .1 + k * .2 for k in range(5)], .6)
        add(A['wont'] - .05, 'meow', .55); add(w('simply') - .22, 'stamp', 1.1); add(w('simply') + .15, 'lock', 1.1); many('pop', [w('keep') - .1 + k * .05 for k in range(10)], .3); add(w('quit') - .05, 'thud', .6); add(w('quit') + .25, 'rip', .7); add(A['cta'] + .1, 'pop', .6); add(w('off') - .1, 'ding', .45)
    if i == '182':
        many('whoosh', [.36, .72, 1.02], .3); jam = w('it') - .05; many('thud', [jam + .05, w('simply') + .17], .9); add(w('let') - .12, 'hit', .8); add(w('let') + .02, 'lock', 1.2)
        many('whoosh', [A[k] - .06 for k in ('power', 'delete', 'app', 'keep', 'cta')], .6); add(A['power'] + .28, 'msg', .6); add(A['delete'] + .3, 'msg', .6); add(w('download') - .12, 'ticks', .35); add(w('again') - .02, 'ding', .6)
        add(w('welockin') - .02, 'click', 1.); add(w('welockin') + .08, 'whoosh', .5); add(w('set') - .02, 'ticks', .4); add(w('timer') + .2, 'switch', .7); many('click', [w('which') - .1 + k * .22 for k in range(5)], .6); add(A['laptop'] - .12, 'whoosh', .6)
        add(w('block', 1) + .12, 'lock', 1.1); add(w('blocked') + .05, 'lock', 1.2); add(A['keep'] + .25, 'msg', .6); many('pop', [w('all') - .25 + k * .07 for k in range(6)], .3); add(w('quit') - .02, 'lock', .9); add(A['cta'] + .3, 'pop', .6); add(w('off') - .1, 'ding', .45)
    add(E, 'pluck', .8); add(E + .3, 'thud', .4)
    m, drop, seg = MUS[i]; rev = A[seg] if seg else w('let') - .12; V = os.path.join(ROOT, f'video/video-{i}')
    json.dump(dict(dur=round(E + TAIL, 4), end=E, reveal=round(rev, 3), voice='assets/voice.wav', music=dict(id=m, drop=drop, gain=1.95, pre_lp=5000, pre_db=-23), sfx=sorted(f)), open(f'{V}/sound.json', 'w'), indent=1)
    g = []; cur = []
    for q in J['words']:
        cur.append(q)
        if len(cur) >= 7 or q[0][-1] in '.,?!': g.append(cur); cur = []
    if cur: g.append(cur)
    ft = lambda t: f"{int(t // 3600):02}:{int(t // 60 % 60):02}:{int(t % 60):02},{int(round(t % 1 * 1000)) % 1000:03}"
    os.makedirs(f'{V}/output', exist_ok=True); open(f'{V}/output/subtitles_en.srt', 'w').write('\n'.join(f"{n + 1}\n{ft(q[0][1])} --> {ft(max(q[-1][2], q[-1][1] + .25))}\n{' '.join(x[0] for x in q)}\n" for n, q in enumerate(g)))
    print(i, 'reveal', round(rev, 2), 'music from', round(drop - rev, 2), len(f), 'cues')
