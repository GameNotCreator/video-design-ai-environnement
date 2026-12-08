// video-88 "La première neige" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Midnight, his room in the residence: the first snow of the year. A snowball bursts on his window; below, his friends
// Léo and Sarah call up: "Il neige ! Tu descends ?". Upstairs he keeps scrolling on the edge of his bed ("J'arrive…"),
// a second snowball hits the glass, he does not move; the card says 2 friends in the snow. Downstairs he locks his
// phone, goes to the window, waves ("J'arrive !") and runs out of the door: 3 in the snow.
// The yard, under the lamp post, snow falling. Upstairs Léo and Sarah throw snowballs at each other and roll a snowman,
// "Il arrive pas ?", his window lit blue up in the façade; at the photo "On la fait sans lui…", then his window goes dark.
// Downstairs the snowball fight ("Prends ça !"), the snowman built together, "Tout le monde sourit !", the three of them
// in the photo, then they throw snow in the air.
export const DUR = 24.3;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the jump: the yard, on the rise of the track (film 7.70 = track 14.42 s)
export const JUMPS = [7.7];
export const T = {
  capOut: 4.35, lock: .8, lockEnd: 3.15, down: 1.0, rise: 1.3, go: 1.7, rep: 4.4, repEnd: 7.1, turn: 5.3, door: 5.95, out: 6.2,
  next: 7.7, um: 8.3, umEnd: 11.15, throw2: 9.0, roll: 9.85, look: 10.45, head: 11.3,
  verdict: 13.7, verdictEnd: 16.9, flash: 14.4, spin: 16.0, end: 17.1,
  txt: 17.3, txt2: 18.3, txtOut: 21.1, card: 21.1, logo: 21.15, line: 21.25, plat: 21.45,
};
// phase: 0 his room at midnight, 1 the yard
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Midnight. First snow.\nYou\'re in bed.' : 'Minuit. Première neige.\nToi, t\'es au lit.';
export const LINES = [
  // frame 0: the snowball has just burst on his window, his friend calls up from the yard, on both floors
  { id: 's0', who: 'LÉO', text: EN ? 'It\'s snowing! Coming down?' : 'Il neige ! Tu descends ?', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer (upstairs still scrolling, downstairs at the window); in the yard: Léo, him; at the photo: Sarah, Léo
export const REPLY = {
  up: EN ? 'Coming…' : 'J\'arrive…', down: EN ? 'Coming!' : 'J\'arrive !',
  um: EN ? 'Isn\'t he coming?' : 'Il arrive pas ?', res: EN ? 'Take that!' : 'Prends ça !',
  fail: EN ? 'We\'ll take it without him…' : 'On la fait sans lui…', pass: EN ? 'Everybody smile!' : 'Tout le monde sourit !',
};
// the card: how many friends are out in the snow (upstairs 2, downstairs 2 then 3 when he runs out)
export const SNOW = { name: EN ? 'In the snow' : 'Dans la neige', n: k => EN ? `${k} friends` : `${k} potes` };
export const COUNTER = EN ? [[T.next, 'In the yard'], [T.verdict, 'The photo']] : [[T.next, 'Dans la cour'], [T.verdict, 'La photo']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .02, type: 'splat' }, { t: T.lock, type: 'lock' }, { t: T.down, type: 'pocket' }, { t: T.rise, type: 'chair' },
  { t: T.go, type: 'steps' }, { t: T.turn, type: 'splat' }, { t: T.turn + .1, type: 'steps' }, { t: T.door, type: 'door' },
  { t: T.next, type: 'hit' }, { t: T.um, type: 'throw' }, { t: T.throw2, type: 'throw' }, { t: T.roll, type: 'crunch' },
  { t: T.verdict, type: 'verdict' }, { t: T.flash, type: 'shutter' }, { t: T.flash + .2, type: 'cheer' }, { t: T.spin, type: 'whoosh' },
];
export const TXT1 = EN ? 'One snowfall.\nTwo nights.' : 'Une neige.\nDeux nuits.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'BYGz4ttihm8' };
