// video-95 "Le marché de Noël" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// His mother comes to his student town for one afternoon: the Christmas market square (a wooden stall, a bench, the street
// lamp, the string lights). "On fait le marché de Noël ?". Upstairs he scrolls on the bench ("Deux minutes, maman."): she
// buys two hot chocolates alone and sits at the other end of the bench; the card says 0 h together. Downstairs he locks
// his phone, they go to the stall: the hot chocolates, the scarf she buys him: 1 h, 2 h, 3 h.
// 6 p.m., her train: upstairs she leaves alone by the passage while he scrolls ("Maman est déjà partie ?"); downstairs he
// carries her suitcase, the scarf around his neck ("Garde-la, elle te va bien !"); he winks.
export const DUR = 24.4;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the jump: 6 p.m., her train, on the track's rise
export const JUMPS = [7.7];
export const T = {
  capOut: 4.35, lock: .8, lockEnd: 3.15, down: 1.0, go: 1.3, sitDown: 1.9, deal: 2.6, rep: 4.4, repEnd: 7.4,
  turn: 5.3, again2: 5.6, again3: 6.7,
  next: 7.7, um: 8.3, umEnd: 11.2, leave: 10.8, wake: 12.3,
  verdict: 12.95, verdictEnd: 16.9, wink: 15.45, spin: 16.0, end: 17.1,
  txt: 17.3, txt2: 18.3, txtOut: 21.1, card: 21.1, logo: 21.15, line: 21.25, plat: 21.45,
};
// phase: 0 the afternoon (the stall), 1 at 6 p.m. (her train)
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'His mom is visiting.\nOne afternoon only.' : 'Sa mère vient.\nUn seul après-midi.';
export const LINES = [
  // frame 0: his mother stands in front of him, her small suitcase beside her, asking, on both floors
  { id: 's0', who: EN ? 'MOM' : 'MAMAN', text: EN ? 'Shall we do the Christmas market?' : 'On fait le marché de Noël ?', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer (upstairs still on his phone, downstairs at the table); at 6 a.m. Nico, then the verdict
export const REPLY = {
  up: EN ? 'Two minutes.' : 'Deux minutes.', down: EN ? 'Thanks, Mom!' : 'Merci, maman !',
  um: EN ? 'My train leaves at 6:30.' : 'Mon train part à 18 h 30.', res: EN ? 'My train leaves at 6:30.' : 'Mon train part à 18 h 30.',
  fail: EN ? 'Is Mom already gone?' : 'Maman est déjà partie ?', pass: EN ? 'Keep it, it suits you!' : 'Garde-la, elle te va bien !',
};
// the card: how many games they played (upstairs 0, downstairs 1, 2, 3)
export const WORDS = { name: EN ? 'Together' : 'Ensemble', n: k => EN ? `${k}h` : `${k} h` };
export const COUNTER = EN ? [[T.next, '6 p.m.']] : [[T.next, '18 h']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.down, type: 'pocket' }, { t: T.go, type: 'steps' },
  { t: T.deal, type: 'buy' }, { t: T.again2, type: 'buy' }, { t: T.again2 + .3, type: 'laugh2' },
  { t: T.again3, type: 'laugh2' }, { t: T.turn, type: 'steps' }, { t: T.again2, type: 'buy' }, { t: T.again3, type: 'steps' },
  { t: T.next, type: 'hit' }, { t: T.next + .3, type: 'wheels' }, { t: T.leave, type: 'wheels' }, { t: T.leave + .2, type: 'door' },
  { t: T.verdict, type: 'verdict' }, { t: T.wink, type: 'chime' }, { t: T.spin, type: 'laugh' },
];
export const TXT1 = EN ? 'One market.\nTwo afternoons.' : 'Un marché.\nDeux après-midi.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'BYGz4ttihm8' };
