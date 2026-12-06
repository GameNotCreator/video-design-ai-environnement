// video-77 "Le dernier cours" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Friday 10 a.m., a classroom: his old history teacher gives his last lesson before retiring ("C'est mon dernier
// cours."). Upstairs he scrolls in the back row; the class rep holds out the card for the teacher, he doesn't look up,
// the card goes on without his name. Downstairs he locks his phone, moves to the empty front row and signs the card.
// Noon: the class stands and claps (the music's drop); upstairs he misses it under his earbuds, the room empties and
// the teacher switches the light off on his way out; downstairs the teacher shakes his hand: "Thanks for listening.".
// The class photo: upstairs he is outside the frame on his phone; downstairs he stands next to the teacher.
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [7.7, 14.0];
export const T = {
  capOut: 4.1, lock: .8, lockEnd: 3.0, stand: 1.4, go: 1.6, front: 2.95,
  rep: 3.7, ask: 4.3, sign: 5.0, signEnd: 6.6, back: 6.7, give: 6.4,
  bell: 7.7, clapEnd: 9.8, leave: 9.9, prof: 9.8, shake: 10.3, shakeEnd: 12.8, off: 13.0, up: 13.2,
  verdict: 14.0, flash: 14.53, end: 17.0, txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 the last lesson, 1 noon (the end of it), 2 the class photo (the verdict)
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? '40 years teaching.\nYour teacher\'s last class.' : '40 ans de cours.\nAujourd\'hui, le dernier.';
const PROF = EN ? 'YOUR TEACHER' : 'TON PROF', REP = EN ? 'CLASS REP' : 'LA DÉLÉGUÉE';
export const LINES = [
  // frame 0: his line, already there on both floors (he stands at the board)
  { id: 's0', who: PROF, text: EN ? 'This is my last class.' : 'C\'est mon dernier cours.', a: 0, b: 3.3, y: 900, instant: true },
  { id: 'c1', who: REP, text: EN ? 'Will you sign the card?' : 'Tu signes la carte ?', a: 4.3, b: 6.95, y: 900 },
  { id: 'v1', who: PROF, text: EN ? 'Thanks for listening.' : 'Merci d\'avoir écouté.', a: 10.3, b: 13.3, y: 900 },
  { id: 'v2', who: REP, text: EN ? 'Everyone in the photo!' : 'Tout le monde sur la photo !', a: 14.0, b: 16.97, y: 900 },
];
export const COUNTER = EN ? [[T.capOut, 'Friday 10:00 AM'], [T.bell, 'Friday 12:00 PM'], [T.verdict, 'The class photo']]
  : [[T.capOut, 'Vendredi, 10:00'], [T.bell, 'Vendredi, 12:00'], [T.verdict, 'La photo de promo']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: .3, type: 'chalk' }, { t: T.lock, type: 'lock' }, { t: T.stand, type: 'chair' }, { t: T.go, type: 'steps' }, { t: T.go + 1.0, type: 'steps' },
  { t: T.rep, type: 'steps' }, { t: T.ask, type: 'paper' }, { t: T.sign + .3, type: 'pen' }, { t: T.give, type: 'paper' },
  { t: T.bell, type: 'book' }, { t: T.bell + .05, type: 'applause' }, { t: T.leave + .2, type: 'steps' }, { t: T.leave + 1.2, type: 'steps' },
  { t: T.shake, type: 'shake' }, { t: 11.95, type: 'steps' }, { t: T.off, type: 'switch' },
  { t: T.verdict, type: 'verdict' }, { t: T.flash, type: 'flash' },
];
export const TXT1 = EN ? 'Same teacher.\nTwo photos.' : 'Même prof.\nDeux photos.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'aQkfOkFvx2U' };
// the card he signs (lower floor), and the class photo frames (both floors)
export const CARD_IN = { a: 5.05, b: 7.4, pen: [5.35, 6.35] };
export const PHOTO = { a: T.flash, b: T.end - .05 };
