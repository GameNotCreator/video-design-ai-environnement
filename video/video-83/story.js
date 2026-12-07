// video-83 "Le premier Noël loin" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// 23 December, the kitchen of a student residence. Matteo, his Erasmus friend from Italy, is not going home for
// Christmas: "Tu fais quoi le 24 ?". Upstairs he keeps scrolling ("Je te dis…") and never does. Downstairs he locks his
// phone, puts it face down and answers: "Viens chez mes parents !". 24 December, 8 p.m.: upstairs Matteo eats alone in
// the empty kitchen, one plate, his message still on "Vu"; downstairs his mother puts one more plate on the table, for
// Matteo ("Une assiette de plus !"). The Christmas Eve photo: upstairs Matteo's selfie, alone; downstairs the family
// photo, Matteo in the middle.
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the jumps: Dec 24 on the rise of the track (film 7.70 = track 14.42 s), the photo 5.85 s later
export const JUMPS = [7.7, 13.55];
export const T = {
  capOut: 4.35, lock: .8, lockEnd: 3.15, down: 1.0, rep: 4.4, repEnd: 7.0, inv: 4.4, invEnd: 7.6, clap: 5.0,
  next: 7.7, phone: 8.7, chat: 9.0, chatEnd: 12.6, put: 8.9, plate: 9.25, plateEnd: 12.35, momGo: 12.35, momSit: 13.3,
  verdict: 13.55, beep1: 14.04, beep2: 14.53, flash: 15.02, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 the 23rd (the question), 1 the 24th, 8 p.m. (dinner), 2 the Christmas Eve photo
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Matteo spends Christmas alone.\nUnless you answer.' : 'Seul à Noël.\nSauf si tu réponds.';
const MAT = EN ? 'MATTEO, YOUR ERASMUS FRIEND' : 'MATTEO, TON POTE ERASMUS';
export const LINES = [
  // frame 0: his question, already there on both floors
  { id: 's0', who: MAT, text: EN ? 'What are you doing on the 24th?' : 'Tu fais quoi le 24 ?', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer upstairs (still on his phone) and downstairs (phone locked); at 8 p.m. his mother downstairs
export const REPLY = { up: EN ? 'I\'ll let you know…' : 'Je te dis…', inv: EN ? 'Come home with me!' : 'Viens chez mes parents !', plate: EN ? 'One more plate!' : 'Une assiette de plus !' };
// Matteo's phone upstairs at 8 p.m.: his message of the 23rd, seen, no answer
export const CHAT = { day: EN ? 'Dec 23' : '23 déc.', msg: EN ? 'So, the 24th?' : 'Alors, pour le 24 ?', seen: EN ? 'Seen' : 'Vu', clock: '20:00' };
export const COUNTER = EN ? [[T.next, 'Dec 24, 8 PM'], [T.verdict, 'Photo time']] : [[T.next, '24/12, 20 h'], [T.verdict, 'La photo du 24']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.down, type: 'tap' }, { t: T.clap, type: 'clap' },
  { t: T.next, type: 'bells' }, { t: T.phone, type: 'tap' }, { t: T.chat, type: 'pop' }, { t: T.put, type: 'plate' },
  { t: T.momGo, type: 'steps' }, { t: T.momSit, type: 'chair' },
  { t: T.verdict, type: 'verdict' }, { t: T.beep1, type: 'beep' }, { t: T.beep2, type: 'beep' }, { t: T.flash, type: 'shutter' },
];
export const TXT1 = EN ? 'One Christmas Eve.\nTwo tables.' : 'Un réveillon.\nDeux tables.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'BYGz4ttihm8' };
// the close up of Matteo's phone (upper floor, 8 p.m.); the viewfinder over the table (both floors)
export const CHAT_IN = { a: T.chat, b: T.chatEnd };
export const FINDER = { a: 13.75, b: T.flash + .25 };
