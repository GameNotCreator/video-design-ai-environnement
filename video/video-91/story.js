// video-91 "La cabane" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Wednesday afternoon, the living room (the sofa on the right under the window, two chairs on the left, the door at the
// back): he is babysitting his little cousin Léa, six, who holds out a blanket: "On fait une cabane ?". Upstairs he keeps
// scrolling ("Après, promis."): she tries alone, the blanket slides off the chairs; the card says 0 laughs. Downstairs he
// locks his phone, they drape the blanket over the two chairs, kneel inside, he switches on a flashlight: 3, 7, 12 laughs.
// 6 p.m., her mother comes home: "Alors, ce mercredi ?". Upstairs Léa is asleep on a chair under the fallen blanket, he
// still scrolls: "Il était sur son téléphone.". Downstairs the fort glows: "On a fait une cabane !", she runs to her
// mother; he winks.
export const DUR = 24.4;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the jump: 6 p.m., on the first big hit of the track (film 7.70 = track 7.70 s)
export const JUMPS = [7.7];
export const T = {
  capOut: 4.35, lock: .8, lockEnd: 3.15, down: 1.0, go: 1.3, drape: 1.9, kneel: 2.6, rep: 4.4, repEnd: 7.4,
  turn: 5.3, again2: 5.6, again3: 6.7,
  next: 7.7, door: 8.0, um: 8.3, umEnd: 11.15, wake: 12.3,
  verdict: 12.95, verdictEnd: 16.9, run: 13.35, wink: 15.45, spin: 16.0, end: 17.1,
  txt: 17.3, txt2: 18.3, txtOut: 21.1, card: 21.1, logo: 21.15, line: 21.25, plat: 21.45,
};
// phase: 0 the afternoon (the fort), 1 at 6 p.m. (her mother comes home)
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Wednesday, he\'s babysitting.\nShe\'s only six.' : 'Mercredi, il garde sa cousine.\n6 ans.';
export const LINES = [
  // frame 0: she stands in front of him with the blanket in her arms, already asking, on both floors
  { id: 's0', who: 'LÉA', text: EN ? 'Can we build a fort?' : 'On fait une cabane ?', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer (upstairs still on his phone, downstairs in the fort); at 6 p.m. her mother, then Léa
export const REPLY = {
  up: EN ? 'Later, I promise.' : 'Après, promis.', down: EN ? 'And a light inside!' : 'Une lampe dedans !',
  um: EN ? 'So, how was it?' : 'Alors, ce mercredi ?', res: EN ? 'So, how was it?' : 'Alors, ce mercredi ?',
  fail: EN ? 'He was on his phone.' : 'Il était sur son téléphone.', pass: EN ? 'We built a fort!' : 'On a fait une cabane !',
};
// the card: how many times she burst out laughing (upstairs 0, downstairs 3, 7, 12)
export const WORDS = { name: EN ? 'Laughs' : 'Fous rires', n: k => `${k}` };
export const COUNTER = EN ? [[T.next, '6 p.m.']] : [[T.next, '18 h']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.down, type: 'pocket' }, { t: T.go, type: 'steps' },
  { t: T.drape, type: 'blanket' }, { t: T.kneel, type: 'kneel' }, { t: T.again2, type: 'torch' }, { t: T.again2 + .3, type: 'giggle' },
  { t: T.again3, type: 'giggle' }, { t: T.turn, type: 'steps' }, { t: T.again2 + .1, type: 'blanket' }, { t: T.again3, type: 'flop' },
  { t: T.next, type: 'hit' }, { t: T.door, type: 'door' }, { t: T.door + .2, type: 'steps' },
  { t: T.verdict, type: 'verdict' }, { t: T.run, type: 'steps' }, { t: T.wink, type: 'chime' }, { t: T.spin, type: 'laugh' },
];
export const TXT1 = EN ? 'One afternoon.\nTwo Wednesdays.' : 'Un après-midi.\nDeux mercredis.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'aQkfOkFvx2U' };
