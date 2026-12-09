// video-93 "La maison de famille" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// The attic of his grandparents' house, sold: the last weekend to empty it (cardboard boxes on the left, an old sofa under
// a white sheet on the right, the skylight). His mother: "Tu m'aides au grenier ?". Upstairs he keeps scrolling on the
// covered sofa ("J'arrive."): she sorts the boxes alone; the card says 0 memories. Downstairs he locks his phone, they
// kneel at an open box and find his childhood drawings: 1, 2, 3 ("Ton dessin de la maison !").
// Sunday night, the boxes taped shut: "Dernier soir ici…". Upstairs she sits alone on a box: "J'ai tout trié seule.".
// Downstairs they sit side by side, his drawing of the house in her hands: "On garde celui-là !"; he winks.
export const DUR = 24.4;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the jump: Sunday night; the track's drop lands on the verdict
export const JUMPS = [7.7];
export const T = {
  capOut: 4.35, lock: .8, lockEnd: 3.15, down: 1.0, go: 1.3, kneel: 1.9, open: 2.6, rep: 4.4, repEnd: 7.4,
  turn: 5.3, again2: 5.6, again3: 6.7,
  next: 7.7, um: 8.3, umEnd: 10.9, sitBox: 9.0,
  verdict: 12.95, verdictEnd: 16.9, wink: 15.45, spin: 16.0, end: 17.1,
  txt: 17.3, txt2: 18.3, txtOut: 21.1, card: 21.1, logo: 21.15, line: 21.25, plat: 21.45,
};
// phase: 0 Saturday (sorting the boxes), 1 Sunday night (the boxes taped shut)
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'My grandparents\' house is sold.\nTwo days left.' : 'La maison de papi est vendue.\nDernier week-end.';
export const LINES = [
  // frame 0: his mother stands in front of him among the boxes, asking, on both floors
  { id: 's0', who: EN ? 'MOM' : 'MAMAN', text: EN ? 'Will you help me in the attic?' : 'Tu m\'aides au grenier ?', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer (upstairs still on his phone), her laugh downstairs; Sunday night her, then the verdict
export const REPLY = {
  up: EN ? 'Coming.' : 'J\'arrive.', down: EN ? 'Your drawing of the house!' : 'Ton dessin de la maison !',
  um: EN ? 'Last night here…' : 'Dernier soir ici…', res: EN ? 'Last night here…' : 'Dernier soir ici…',
  fail: EN ? 'I sorted it all alone.' : 'J\'ai tout trié seule.', pass: EN ? 'We\'re keeping this one!' : 'On garde celui-là !',
};
// the card: the memories they found (upstairs 0, downstairs 1, 2, 3)
export const WORDS = { name: EN ? 'Memories' : 'Souvenirs', n: k => `${k}` };
export const COUNTER = EN ? [[T.next, 'Sunday night']] : [[T.next, 'Dimanche soir']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.down, type: 'pocket' }, { t: T.go, type: 'steps' },
  { t: T.kneel, type: 'kneel' }, { t: T.open, type: 'box' }, { t: T.open + .3, type: 'paper' }, { t: T.again2, type: 'paper' }, { t: T.again2 + .3, type: 'laugh2' },
  { t: T.again3, type: 'paper' }, { t: T.turn, type: 'box' }, { t: T.again2, type: 'tape' }, { t: T.again3, type: 'box' },
  { t: T.next, type: 'hit' }, { t: T.sitBox, type: 'box' },
  { t: T.verdict, type: 'verdict' }, { t: T.wink, type: 'chime' }, { t: T.spin, type: 'laugh' },
];
export const TXT1 = EN ? 'One attic.\nTwo goodbyes.' : 'Un grenier.\nDeux adieux.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '01qStKYB7ts' };
