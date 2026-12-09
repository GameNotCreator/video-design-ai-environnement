// video-96 "Les échecs de papi" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Sunday 3 p.m., Papi's living room: he has set up the chessboard on the little table, as every week: "Une partie ?".
// Upstairs his grandson scrolls on the sofa ("Après, papi."): Papi plays alone against himself; the card says 0 games.
// Downstairs he locks his phone and they play at the table: 1, 2, 3 games, he loses laughing.
// One month later: upstairs the board is back in its box, Papi alone at the table ("Je l'ai rangé, l'échiquier."),
// the grandson still on his phone; downstairs he checkmates Papi, who claps ("Échec et mat ! Bravo !"); he winks.
export const DUR = 24.4;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the jump: one month later, on the track's rise
export const JUMPS = [7.7];
export const T = {
  capOut: 4.35, lock: .8, lockEnd: 3.15, down: 1.0, go: 1.3, sitDown: 1.9, deal: 2.6, rep: 4.4, repEnd: 7.4,
  turn: 5.3, again2: 5.6, again3: 6.7,
  next: 7.7, um: 8.3, umEnd: 11.15, leave: 10.8, wake: 12.3,
  verdict: 12.95, verdictEnd: 16.9, wink: 15.45, spin: 16.0, end: 17.1,
  txt: 17.3, txt2: 18.3, txtOut: 21.1, card: 21.1, logo: 21.15, line: 21.25, plat: 21.45,
};
// phase: 0 Sunday (the board set up), 1 one month later
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Your grandpa\'s 78.\nHe set up the chessboard.' : 'Papi, 78 ans,\na sorti l\'échiquier.';
export const LINES = [
  // frame 0: Papi stands in front of him, the chessboard set up on the table, asking, on both floors
  { id: 's0', who: EN ? 'GRANDPA' : 'PAPI', text: EN ? 'One game?' : 'Une partie ?', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer (upstairs still on his phone, downstairs at the table); at 6 a.m. Nico, then the verdict
export const REPLY = {
  up: EN ? 'Later, Grandpa.' : 'Après, papi.', down: EN ? 'Lost again!' : 'Encore perdu !',
  um: EN ? 'Shall we play today?' : 'On joue, aujourd\'hui ?', res: EN ? 'Shall we play today?' : 'On joue, aujourd\'hui ?',
  fail: EN ? 'I put the board away.' : 'J\'ai rangé l\'échiquier.', pass: EN ? 'Checkmate! Well done!' : 'Échec et mat ! Bravo !',
};
// the card: how many games they played (upstairs 0, downstairs 1, 2, 3)
export const WORDS = { name: EN ? 'Games' : 'Parties', n: k => `${k}` };
export const COUNTER = EN ? [[T.next, 'One month later']] : [[T.next, 'Un mois après']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.down, type: 'pocket' }, { t: T.go, type: 'steps' },
  { t: T.sitDown, type: 'chair' }, { t: T.deal, type: 'deal' }, { t: T.again2, type: 'deal' }, { t: T.again2 + .3, type: 'laugh2' },
  { t: T.again3, type: 'deal' }, { t: T.turn, type: 'steps' }, { t: T.again2, type: 'chair' }, { t: T.again3, type: 'solo' },
  { t: T.next, type: 'hit' }, { t: T.next + .4, type: 'box' }, { t: T.um + .4, type: 'deal' },
  { t: T.verdict, type: 'verdict' }, { t: T.wink, type: 'chime' }, { t: T.spin, type: 'laugh' },
];
export const TXT1 = EN ? 'One board.\nTwo Sundays.' : 'Un échiquier.\nDeux dimanches.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '4JZ-o3iAJv4' };
