// video-97 "Le dernier match de papa" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Sunday, the amateur football ground: his father, goalkeeper for 25 years, plays his last match: "Tu viens me voir ?".
// Upstairs he scrolls on the stand ("Ouais, ouais…"): his father makes his saves alone; the card says 0 saves seen.
// Downstairs he locks his phone, stands in the front row, his scarf on, and cheers: 1, 2, 3 saves.
// Full time: upstairs his father sits alone on the bench, his gloves beside him ("Tu l'as vu, mon arrêt ?"); downstairs
// his father hands him his gloves ("Tiens, garde mes gants."); he winks.
export const DUR = 24.4;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the jump: full time, on the track's first big hit
export const JUMPS = [7.7];
export const T = {
  capOut: 4.35, lock: .8, lockEnd: 3.15, down: 1.0, go: 1.3, sitDown: 1.9, deal: 2.6, rep: 4.4, repEnd: 7.4,
  turn: 5.3, again2: 5.6, again3: 6.7,
  next: 7.7, um: 8.3, umEnd: 11.4, leave: 10.8, wake: 12.3,
  verdict: 12.95, verdictEnd: 16.9, wink: 15.45, spin: 16.0, end: 17.1,
  txt: 17.3, txt2: 18.3, txtOut: 21.1, card: 21.1, logo: 21.15, line: 21.25, plat: 21.45,
};
// phase: 0 the match (the saves), 1 full time (the gloves)
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Dad\'s last game. 25 years.\nWill you watch?' : 'Son dernier match.\nAprès 25 ans.';
export const LINES = [
  // frame 0: his father, in his goalkeeper's kit, stands in front of him, asking, on both floors
  { id: 's0', who: EN ? 'DAD' : 'PAPA', text: EN ? 'Are you coming?' : 'Tu viens me voir ?', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer (upstairs still on his phone, downstairs at the table); at 6 a.m. Nico, then the verdict
export const REPLY = {
  up: EN ? 'Yeah, yeah…' : 'Ouais, ouais…', down: EN ? 'Go, Dad!' : 'Allez, papa !',
  um: EN ? 'That was my last match.' : 'C\'était mon dernier match.', res: EN ? 'That was my last match.' : 'C\'était mon dernier match.',
  fail: EN ? 'Did you see my save?' : 'Tu l\'as vu, mon arrêt ?', pass: EN ? 'Here, keep my gloves.' : 'Tiens, garde mes gants.',
};
// the card: how many games they played (upstairs 0, downstairs 1, 2, 3)
export const WORDS = { name: EN ? 'Saves seen' : 'Arrêts vus', n: k => `${k}` };
export const COUNTER = EN ? [[T.next, 'Full time']] : [[T.next, 'Fin du match']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.down, type: 'pocket' }, { t: T.go, type: 'steps' },
  { t: T.deal - .5, type: 'kick' }, { t: T.deal, type: 'save' }, { t: T.again2 - .5, type: 'kick' }, { t: T.again2, type: 'save' }, { t: T.again2 + .1, type: 'cheer' },
  { t: T.again3 - .5, type: 'kick' }, { t: T.again3, type: 'save' }, { t: T.again3 + .1, type: 'cheer' }, { t: T.deal + .1, type: 'cheer' },
  { t: T.next, type: 'hit' }, { t: T.next, type: 'whistle' },
  { t: T.verdict, type: 'verdict' }, { t: T.wink, type: 'chime' }, { t: T.spin, type: 'laugh' },
];
export const TXT1 = EN ? 'One match.\nTwo memories.' : 'Un match.\nDeux souvenirs.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'A9hzqHsocEA' };
