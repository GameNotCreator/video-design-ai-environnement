"""Sound sheets of video-186, 187 and 188: every effect sits on the event it belongs to (times come from the cut, tools/mix3/tl.py).
usage: sound.py   writes video/video-<id>/sound.json, read by tools/ugc_mix.py"""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')) + '/'; TL = json.load(open(R + 'tools/remotion/src/mix3/tl.json')); TAIL = 3
def api(v):
    seg = {s[0]: s for s in TL[v]['segs']}; A = lambda n: seg[n][2] / 30; B = lambda n: seg[n][3] / 30
    W = lambda n, w, k=0: [q[1] for q in TL[v]['words'] if A(n) - .1 <= q[1] < B(n) and ''.join(c for c in q[0].lower() if c.isalnum() or c == '*').startswith(w)][k]
    return A, B, W, TL[v]['end']
def save(v, reveal, music, sfx, **more):
    e = TL[v]['end']; sfx = sorted([round(max(0, t), 3), n, g] for t, n, g in sfx)
    json.dump({'dur': round(e + TAIL, 4), 'end': e, 'reveal': round(reveal, 3), 'voice': 'assets/voice.wav', 'out': 'out/mix.wav', 'music': music, 'fx_duck': .45, **more, 'sfx': sfx}, open(f'{R}video/video-{v}/sound.json', 'w'), indent=0)
row = lambda t0, n, step, name, g: [[t0 + i * step, name, g] for i in range(n)]

A, B, W, E = api('186'); cage = W('cage', 'cage'); st = W('eating', 'studying'); felt = W('eating', 'felt'); no = W('nothing', 'nothing'); d1 = W('access', 'problem'); ha = W('access', 'i', 1); d2 = W('access', 'problem', 1); only = W('code', 'only')
save('186', cage, dict(id='01qStKYB7ts', drop=55.72, gain=1.05), [[0, 'dundun', .8], [.1, 'shutter', .4], [W('furious', 'furious'), 'hit', .8],
  [A('eating') - .06, 'whoosh', .5], [A('eating') + .19, 'slap', .9], [W('eating', 'focus') - .38, 'whoosh', .5], [W('eating', 'focus') + .01, 'slap', 1.0], [W('eating', 'motivation') - .4, 'whoosh', .5], [W('eating', 'motivation'), 'slap', 1.0], [st - .1, 'whoosh', .5], [st + .22, 'tape', .4], [felt + .13, 'slap', 1.0], [felt + .13, 'dundun', .8],
  [A('wakes'), 'static', .7], [W('wakes', 'wakes') - .1, 'beep', .4], [W('wakes', 'wakes') + .04, 'beep', .4], [W('wakes', 'it', 1) - .06, 'static', .7], [W('wakes', 'sleeps') - .1, 'beep', .4], [W('wakes', 'sleeps') + .04, 'beep', .4],
  [A('nothing') - .02, 'whoosh', .5]] + row(A('nothing') + .1, 3, .13, 'tick', .7) + [[no + .09, 'stamp', 1.1],
  [A('access') - .03, 'whoosh', .5], [A('access') + .24, 'shutter', .8], [d1 + .09, 'stamp', 1.0], [ha - .18, 'whoosh', .6], [ha + .2, 'shutter', .8], [d2 + .09, 'stamp', 1.1], [d2 + .09, 'dundun', .7],
  [A('cage') - .02, 'whoosh', .5]] + row(W('cage', 'my') + .02, 5, .13, 'click', .8) + [[cage - .87, 'riser', .6], [cage, 'cell', 1.2], [cage + .19, 'lock', 1.0], [W('cage', 'welockin'), 'ding', .5],
  [A('until') - .02, 'whoosh', .5], [W('until', 'my'), 'switch', 1.0], [W('until', 'exams') + .18, 'click', .9], [W('until', 'over'), 'gavel', 1.2]] + row(W('code', 'by') - .12, 4, .15, 'beep', .35) + [[only, 'whoosh', .4], [only + .12, 'msg', .5], [W('code', 'friend') - .06, 'thud', .9], [W('code', 'friend') - .06, 'msg', .45],
  [A('unbox') - .02, 'whoosh', .5], [W('unbox', 'no') + .08, 'buzz', .35], [W('unbox', 'unboxing') - .08, 'tape', .9], [W('unbox', 'early') + .09, 'stamp', 1.1],
  [A('back') - .02, 'whoosh', .5], [W('back', 'back') + .09, 'stamp', 1.0], [W('back', 'back') + .12, 'shine', .5], [A('cta') + .05, 'shutter', .4], [W('cta', 'welockin'), 'ding', .6], [W('cta', 'on'), 'pop', .8],
  [E - .02, 'whoosh', .5], [E + .12, 'thud', .8], [E + .42, 'pop', .8], [E + .71, 'stamp', 1.1], [E + .71, 'dundun', .7]],
  bleep=[[W('furious', 'sh*t'), W('furious', 'made')]], amb=[[A('wakes'), A('nothing') + .1, 'hum', .4]])

A, B, W, E = api('187'); drop = A('push'); bt = lambda k: drop + k * 60 / 90; fin = W('hours', 'finished'); gl = W('sess', 'finish'); dis = W('lock', 'distractions'); we = W('leo', 'we')
save('187', drop, dict(id='Q_rAdk72b-k', drop=26.74, gain=1.0), [[0, 'horn', .2], [0, 'thud', .9], [W('win', 'win'), 'whoosh', .5], [W('win', 'win') + .02, 'dlg', .4],
  [A('comp') - .1, 'whoosh', .5], [W('comp', 'competitive') + .08, 'stamp', .8], [W('comp', 'and') + .08, 'lock', .9], [W('comp', 'study') + .08, 'stamp', .8], [A('sess') - .1, 'whoosh', .5], [A('sess') + .06, 'ticks', .45], [gl, 'whistle', .35], [gl, 'roar', .4], [gl, 'ding', .4], [W('sess', 'welockin'), 'pop', .7],
  [drop - .87, 'riser', .7], [drop, 'boom', 1.1]] + [[bt(k), 'thud', 1.0] for k in (2, 3, 4, 5)] + [[bt(k) - .05, 'swipe', .6] for k in (2, 3, 4, 5)] + [[bt(5), 'roar', .7], [W('push', 'focus'), 'dlg', .7],
  [A('lock') - .24, 'whoosh', .9], [A('lock') - .02, 'thud', .8], [W('lock', 'lock') + .1, 'ticks', .4]] + row(dis, 6, .065, 'lock', .6) + [[W('lock', 'welockin'), 'boom', .8], [W('lock', 'welockin'), 'ding', .5], [W('lock', 'so') - .04, 'whoosh', .4], [W('lock', 'so') + .32, 'thud', .7], [W('lock', 'never'), 'buzz', .35],
  [A('leo') - .04, 'whoosh', .5]] + row(A('leo') + .04, 3, .16, 'beep', .5) + [[W('leo', 'leo'), 'meow', .45], [W('leo', 'quit'), 'scratch', .6], [we, 'notif', .5], [we + .26, 'notif', .4], [W('leo', 'warned') + .04, 'whistle', .55], [A('nego') - .1, 'whistle', .8], [W('nego', 'nego') - .02, 'stamp', 1.1],
  [A('hours') - .08, 'whoosh', .5], [W('hours', 'two') - .08, 'ticks', .7], [fin - .04, 'whistle3', .5], [fin, 'roar', .8], [fin, 'horn', .25], [A('turn') - .24, 'whoosh', .9], [A('turn') + .05, 'beep', .35], [W('turn', 'your'), 'beep', .4], [W('turn', 'your') + .12, 'beep', .4], [W('turn', 'join') - .06, 'flap', .8], [W('turn', 'welockin'), 'pop', .9],
  [E, 'boom', .7], [E, 'roar', .9], [E + .2, 'whoosh', .4], [E + .36, 'pop', .8]], amb=[[0, E + TAIL, 'crowd', .42]])

A, B, W, E = api('188'); an = W('cant', 'and'); ev = W('same', 'everyone'); names = ['cant', 'sched', 'same', 'code', 'amb', 'mine']
save('188', A('apps'), dict(id='kn5HyDC8q7c', drop=17.02, gain=1.05), [[0, 'pop', .6], [.32, 'msg', .4], [W('did', 'app'), 'click', 1.0], [A('apps') - .1, 'swipe', .9], [A('apps'), 'boom', .7]] + row(W('apps', 'locks') - .02, 5, .12, 'click', .7) + [[W('apps', 'until') - .05, 'whoosh', .5], [W('apps', 'until') + .35, 'ticks', .5], [W('apps', 'ends') + .1, 'ding', .35]]
  + [[A(n) - .14, 'swipe', 1.0] for n in names] + [[W('cant', 'open') - .2, 'click', .8], [W('cant', 'open') + .02, 'lock', 1.1], [an, 'pop', .4], [an + .33, 'error', .4], [W('cant', 'switch') + .12, 'meow', .5], [W('sched', 'block'), 'lock', 1.2], [W('sched', 'block'), 'boom', .6],
  [A('same') + .05, 'join', .6], [A('same') + .2, 'join', .5], [ev, 'lock', .7], [ev + .16, 'lock', .7]] + row(ev + .3, 4, .11, 'pop', .5) + [[W('same', 'blocked'), 'lock', 1.2], [W('code', 'by'), 'msg', .45], [W('code', 'gave'), 'msg', .45], [W('code', 'i', 1), 'hit', .7], [W('amb', 'sounds'), 'switch', .7], [W('mine', 'mine') - .05, 'shine', .7],
  [A('get') - .04, 'swipe', .9], [W('get', 'welockin') - .02, 'click', 1.1], [W('get', 'app'), 'pop', .9], [W('get', 'app'), 'ding', .3], [E, 'switch', 1.0], [E + .02, 'boom', .6], [E + .3, 'pop', .7]], amb=[[A('amb') - .1, A('mine') + .3, 'rain', 1.3]])
