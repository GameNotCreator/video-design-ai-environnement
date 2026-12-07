// video-81 "La raclette" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Friday evening, the end-of-semester raclette in a student flat: the table laid, the raclette grill, the empty cheese
// board. He is the one bringing the cheese. Léa, holding out the empty board: "Tu passes prendre le fromage ?".
// Upstairs he scrolls on the sofa ("J'y vais dans 5 min."). Downstairs he locks his phone and goes out. 9 p.m.: upstairs
// he comes to the table empty-handed and Sami lifts the lid: pasta ("Bon… pâtes."); downstairs he walks in with the
// cheese, the grill lights up ("Enfin !"). The group photo: upstairs the two of them with their pasta, him on the sofa
// out of the frame; downstairs the three of them around the raclette.
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the jumps: 9 p.m. on the first big hit of the track (7.70 s), the photo 12 beats later (123 BPM)
export const JUMPS = [7.7, 13.55];
export const T = {
  capOut: 4.35, lock: .8, lockEnd: 3.0, stand: 1.4, toDoor: 1.55, door: 2.5, gone: 2.85,
  rep: 4.4, repEnd: 7.25, boardDown: 4.6, boardDownD: .95, sitL: 5.55,
  next: 7.7, upGo: 8.0, upSit: 9.0, lid: 9.55, pasta: 9.75, pastaEnd: 12.4,
  inDoor: 7.75, inWalk: 7.85, put: 8.9, sitD: 9.3, on: 9.65, fin: 10.0, finEnd: 12.6,
  verdict: 13.55, beep1: 14.04, beep2: 14.53, flash: 15.02, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 Friday evening (the cheese to fetch), 1 9 p.m. (dinner), 2 the group photo
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Raclette night.\nYou can\'t forget the cheese.' : 'Soirée raclette.\nN\'oublie pas le fromage.';
const LEA = EN ? 'LÉA, YOUR FLATMATE' : 'LÉA, TA COLOC';
export const LINES = [
  // frame 0: her line, already there on both floors (she holds out the empty cheese board)
  { id: 's0', who: LEA, text: EN ? 'You\'re getting the cheese, right?' : 'Tu passes prendre le fromage ?', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer upstairs; at 9 p.m. Sami upstairs (the pot of pasta) and Léa downstairs (the cheese) (speech bubbles, extra.js)
export const REPLY = { up: EN ? 'Five more minutes.' : 'J\'y vais dans 5 min.', pasta: EN ? 'Pasta, then.' : 'Bon… pâtes.', fin: EN ? 'Finally!' : 'Enfin !' };
export const COUNTER = EN ? [[T.next, '9 PM'], [T.verdict, 'The group photo']] : [[T.next, '21:00'], [T.verdict, 'La photo de groupe']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.stand, type: 'sofa' }, { t: T.toDoor, type: 'steps' }, { t: T.door, type: 'door' },
  { t: T.boardDownD, type: 'board' }, { t: T.boardDown, type: 'board' }, { t: T.sitL, type: 'chair' },
  { t: T.inDoor, type: 'door' }, { t: T.inWalk, type: 'steps' }, { t: T.upGo, type: 'steps' }, { t: T.put, type: 'board' }, { t: T.upSit, type: 'chair' },
  { t: T.on, type: 'switch' }, { t: T.on + .3, type: 'sizzle' }, { t: T.lid, type: 'lid' }, { t: T.sitD, type: 'chair' },
  { t: T.verdict, type: 'verdict' }, { t: T.beep1, type: 'beep' }, { t: T.beep2, type: 'beep' }, { t: T.flash, type: 'shutter' },
];
export const TXT1 = EN ? 'One night.\nTwo photos.' : 'Une soirée.\nDeux photos.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'aQkfOkFvx2U' };
// the close up of the raclette pan (lower floor, 9 p.m.); the camera's viewfinder over the table (both floors)
export const PAN_IN = { a: 10.6, b: 13.4 };
export const FINDER = { a: 13.75, b: T.flash + .25 };
