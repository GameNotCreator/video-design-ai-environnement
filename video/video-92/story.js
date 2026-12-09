// video-92 "La dernière soirée" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// The flat's living room at 8 p.m. (the sofa on the right under the window, a small table and two chairs on the left, the
// door at the back, a suitcase ready by the wall): his flatmate Nico leaves for six months abroad tomorrow at 6 a.m.:
// "Une dernière partie ?". Upstairs he keeps scrolling ("Deux minutes."): Nico sits alone and lays out a solitaire; the
// card says 0 games. Downstairs he locks his phone, they sit at the table and play: 1, 2, 3 games ("Allez, la revanche !").
// 6 a.m.: Nico pulls his suitcase ("Bon… j'y vais."). Upstairs he is asleep on the sofa, Nico leaves alone; he wakes:
// "Il est déjà parti ?". Downstairs he holds the suitcase by the door: "La meilleure dernière soirée !"; he winks.
export const DUR = 24.4;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the jump: 6 a.m., on the first big hit of the track
export const JUMPS = [7.7];
export const T = {
  capOut: 4.35, lock: .8, lockEnd: 3.15, down: 1.0, go: 1.3, sitDown: 1.9, deal: 2.6, rep: 4.4, repEnd: 7.4,
  turn: 5.3, again2: 5.6, again3: 6.7,
  next: 7.7, um: 8.3, umEnd: 10.75, leave: 10.8, wake: 12.3,
  verdict: 12.95, verdictEnd: 16.9, wink: 15.45, spin: 16.0, end: 17.1,
  txt: 17.3, txt2: 18.3, txtOut: 21.1, card: 21.1, logo: 21.15, line: 21.25, plat: 21.45,
};
// phase: 0 the evening (the cards), 1 at 6 a.m. (the suitcase)
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'My roommate leaves tomorrow.\nFor six months.' : 'Son coloc part demain.\nPour six mois.';
export const LINES = [
  // frame 0: Nico stands in front of him, the suitcase already by the wall, asking, on both floors
  { id: 's0', who: 'NICO', text: EN ? 'One last game?' : 'Une dernière partie ?', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer (upstairs still on his phone, downstairs at the table); at 6 a.m. Nico, then the verdict
export const REPLY = {
  up: EN ? 'Two minutes.' : 'Deux minutes.', down: EN ? 'Come on, rematch!' : 'Allez, la revanche !',
  um: EN ? 'Well… I\'m off.' : 'Bon… j\'y vais.', res: EN ? 'Well… I\'m off.' : 'Bon… j\'y vais.',
  fail: EN ? 'Is he already gone?' : 'Il est déjà parti ?', pass: EN ? 'Best last night ever!' : 'La meilleure dernière soirée !',
};
// the card: how many games they played (upstairs 0, downstairs 1, 2, 3)
export const WORDS = { name: EN ? 'Games' : 'Parties', n: k => `${k}` };
export const COUNTER = EN ? [[T.next, '6 a.m.']] : [[T.next, '6 h']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.down, type: 'pocket' }, { t: T.go, type: 'steps' },
  { t: T.sitDown, type: 'chair' }, { t: T.deal, type: 'deal' }, { t: T.again2, type: 'deal' }, { t: T.again2 + .3, type: 'laugh2' },
  { t: T.again3, type: 'deal' }, { t: T.turn, type: 'steps' }, { t: T.again2, type: 'chair' }, { t: T.again3, type: 'solo' },
  { t: T.next, type: 'hit' }, { t: T.next + .3, type: 'wheels' }, { t: T.leave, type: 'wheels' }, { t: T.leave + .2, type: 'door' },
  { t: T.verdict, type: 'verdict' }, { t: T.wink, type: 'chime' }, { t: T.spin, type: 'laugh' },
];
export const TXT1 = EN ? 'One night.\nTwo goodbyes.' : 'Une soirée.\nDeux au revoir.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'Q_rAdk72b-k' };
