// video-94 "Le pari" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Early December, the flat: his friend Sam bets that nobody holds without social media until the exams, the loser buys
// the pizzas. Upstairs he scrolls on the sofa ("Facile."): Sam revises alone at the table; the card says 0 flashcards.
// Downstairs he locks his phone and they quiz each other at the table: 1, 2, 3.
// The last exam: upstairs he comes in by the door carrying the pizzas ("Merci pour les pizzas !"); downstairs the pizza
// is open on the table between them ("T'as tenu ! C'est pour moi."); he winks.
export const DUR = 24.4;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the jump: the last exam, on the track's rise
export const JUMPS = [7.7];
export const T = {
  capOut: 4.35, lock: .8, lockEnd: 3.15, down: 1.0, go: 1.3, sitDown: 1.9, deal: 2.6, rep: 4.4, repEnd: 7.4,
  turn: 5.3, again2: 5.6, again3: 6.7,
  next: 7.7, um: 8.3, umEnd: 10.95, leave: 10.8, wake: 12.3,
  verdict: 12.95, verdictEnd: 16.9, wink: 15.45, spin: 16.0, end: 17.1,
  txt: 17.3, txt2: 18.3, txtOut: 21.1, card: 21.1, logo: 21.15, line: 21.25, plat: 21.45,
};
// phase: 0 the evening of the bet (the flashcards), 1 the last exam (the pizzas)
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'The bet: no apps until finals.\nLoser pays.' : 'Le pari : zéro réseaux\njusqu\'aux partiels.';
export const LINES = [
  // frame 0: Sam stands in front of him, the flashcards on the table, the bet, on both floors
  { id: 's0', who: 'SAM', text: EN ? 'Loser buys the pizza.' : 'Le perdant paie les pizzas.', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer (upstairs still on his phone, downstairs at the table); at 6 a.m. Nico, then the verdict
export const REPLY = {
  up: EN ? 'Easy.' : 'Facile.', down: EN ? 'Next question!' : 'Question suivante !',
  um: EN ? 'So, who cracked?' : 'Alors, qui a craqué ?', res: EN ? 'So, who cracked?' : 'Alors, qui a craqué ?',
  fail: EN ? 'Thanks for the pizza!' : 'Merci pour les pizzas !', pass: EN ? 'You made it! My treat.' : 'T\'as tenu ! C\'est pour moi.',
};
// the card: how many games they played (upstairs 0, downstairs 1, 2, 3)
export const WORDS = { name: EN ? 'Flashcards' : 'Fiches', n: k => `${k * 10}` };
export const COUNTER = EN ? [[T.next, 'Last exam']] : [[T.next, 'Dernier partiel']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.down, type: 'pocket' }, { t: T.go, type: 'steps' },
  { t: T.sitDown, type: 'chair' }, { t: T.deal, type: 'deal' }, { t: T.again2, type: 'deal' }, { t: T.again2 + .3, type: 'laugh2' },
  { t: T.again3, type: 'deal' }, { t: T.turn, type: 'steps' }, { t: T.again2, type: 'chair' }, { t: T.again3, type: 'solo' },
  { t: T.next, type: 'hit' }, { t: T.next, type: 'door' }, { t: T.next + 1.4, type: 'boxes' }, { t: T.um + .3, type: 'laugh2' },
  { t: T.verdict, type: 'verdict' }, { t: T.wink, type: 'chime' }, { t: T.spin, type: 'laugh' },
];
export const TXT1 = EN ? 'One bet.\nTwo endings.' : 'Un pari.\nDeux fins.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'kn5HyDC8q7c' };
