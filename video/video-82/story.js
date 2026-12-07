// video-82 "Tous les écrans" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// The night before the exam, his student room, twice, one floor above the other. Yanis, his study partner, leaves: "Demain
// 8 h. Révise bien le chapitre 5." Upstairs he puts his phone away (he throws it onto the bed) but his PC stays free: he
// opens a video ("Juste une vidéo."), and at midnight he is still in front of the screen ("Minuit ?! Le chapitre 5…").
// Downstairs one WeLockIn session locks his phone and his PC at once: the video site shows "Verrouillé", he goes back to
// his notes, ticks chapter 5 and goes to bed. The exam, 8 a.m.: question 2 (chapter 5), a blank page upstairs, a full
// page downstairs.
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the jumps: midnight, then the exam (the track's pulse comes back on the verdict)
export const JUMPS = [7.7, 13.55];
export const T = {
  capOut: 4.35, lock: .8, lockEnd: 3.15, toss: .8, tossEnd: 1.2,
  wave: 1.3, yGo: 1.6, door: 2.15, gone: 2.5,
  click: 3.4, play: 4.0, back: 5.8, rep: 4.4, repEnd: 7.25,
  next: 7.7, tick: 8.9, nbEnd: 10.0, stand: 10.15, lampOff: 10.55, toBed: 10.7, lie: 11.6,
  late: 9.4, lateEnd: 12.4, notesUp: 10.2,
  verdict: 13.55, sheets: 13.75, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 the evening (9 p.m.), 1 midnight, 2 the exam (8 a.m.)
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'You lock your phone.\nBut not your PC?' : 'Tu bloques ton tel.\nMais pas ton PC ?';
const YANIS = EN ? 'YANIS, YOUR STUDY PARTNER' : 'YANIS, TON BINÔME';
export const LINES = [
  // frame 0: his line from the door, already there on both floors (he is leaving, his bag on his shoulder)
  { id: 's0', who: YANIS, text: EN ? 'Exam at 8. Do chapter 5, okay?' : 'Demain 8 h. Révise bien le chapitre 5.', a: 0, b: T.capOut, y: 900, instant: true },
];
// his words upstairs (speech bubbles, extra.js)
export const REPLY = { up: EN ? 'Just one video.' : 'Juste une vidéo.', late: EN ? 'Midnight?! Chapter 5…' : 'Minuit ?! Le chapitre 5…' };
export const COUNTER = EN ? [[T.next, 'Midnight'], [T.verdict, 'The exam, 8 AM']] : [[T.next, '00:00'], [T.verdict, 'Le partiel, 8 h']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.toss, type: 'toss' }, { t: T.tossEnd, type: 'thud' },
  { t: T.yGo, type: 'steps' }, { t: T.door, type: 'door' }, { t: T.gone + .2, type: 'doorclose' },
  { t: T.click, type: 'click' }, { t: T.click + .05, type: 'deny' }, { t: T.play, type: 'video' }, { t: T.back, type: 'click' },
  { t: 2.7, type: 'write' }, { t: 6.2, type: 'write' }, { t: 8.0, type: 'write' }, { t: T.tick, type: 'tick' },
  { t: T.stand, type: 'chair' }, { t: T.lampOff, type: 'switch' }, { t: T.toBed, type: 'steps' }, { t: T.lie, type: 'bed' },
  { t: T.notesUp, type: 'click' },
  { t: T.verdict, type: 'verdict' }, { t: T.sheets, type: 'paper' },
];
export const TXT1 = EN ? 'One chapter.\nTwo exam papers.' : 'Un chapitre.\nDeux copies.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '01qStKYB7ts' };
// the close ups: both monitors (the video site upstairs, the lock downstairs), his notebook (downstairs, the tick), the
// two exam papers (question 2, chapter 5)
export const SCR_IN = { a: 3.55, b: 6.9 };
export const NB_IN = { a: 8.0, b: 9.9 };
export const SHEET_IN = { a: T.sheets, b: T.end };
