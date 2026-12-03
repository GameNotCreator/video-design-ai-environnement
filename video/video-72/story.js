// video-72 "La permanence" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Tuesday 4 p.m., his maths teacher holds her office hours (4–5 p.m.) and waits at her open door: "Any questions on
// exercise 3?". Upstairs he scrolls on the corridor bench; the clock turns to 5, she looks out ("Anyone still here?"),
// closes her door and leaves. Downstairs he locks his phone and goes in: she explains the graph on the whiteboard, he
// gets up and solves it on the board. Exam day: exercise 3 again. "I've seen this one before…": upstairs his sheet stays
// blank, head in his hands; downstairs he fills it, and she smiles as she walks past: "Knew you'd get it."
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 8.6, 14.0];   // 3.0: downstairs only, into her office; 8.6: exam day on both floors
export const T = {
  capOut: 4.1, lock: .8, lockEnd: 3.0, stand: 1.4, go: 1.6, office: 3.0, board: 6.2, solved: 7.2, clap: 7.6, look: 5.4, close: 8.0,
  exam: 8.6, sheet: 9.2, write: 10.6, done: 13.6, prof: 12.4, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Exercise 3 is on the exam.\nShe knows.' : 'L\'exercice 3 tombe au partiel.\nElle le sait.';
const PROF = EN ? 'YOUR PROFESSOR' : 'TA PROF', YOU = EN ? 'YOU' : 'TOI';
export const LINES = [
  // frame 0: her question, already there on both floors (she stands at her open door)
  { id: 'p0', who: PROF, text: EN ? 'Any questions on exercise 3?' : 'Des questions sur l\'exercice 3 ?', a: 0, b: 3.45, y: 900, instant: true },
  { id: 'p1', who: PROF, text: EN ? 'Anyone still here?' : 'Il reste quelqu\'un ?', a: 5.5, b: 8.3, y: 900 },
  { id: 'y1', who: YOU, text: EN ? 'I\'ve seen this one before…' : 'Je l\'ai déjà vu, celui-là…', a: 9.75, b: 12.9, y: 900 },
  { id: 'v1', who: PROF, text: EN ? 'Knew you\'d get it.' : 'Je savais que tu l\'aurais.', a: 13.9, b: 16.97, y: 900 },
];
export const COUNTER = EN ? [[T.capOut, 'Tuesday 4:00 PM'], [T.exam, 'Exam day']] : [[T.capOut, 'Mardi, 16:00'], [T.exam, 'Le jour du partiel']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'tick' }, { t: T.lock, type: 'lock' }, { t: 2.5, type: 'steps' }, { t: 2.75, type: 'door' },
  { t: 3.1, type: 'marker' }, { t: 4.3, type: 'marker' }, { t: T.look, type: 'door' }, { t: 6.8, type: 'steps' },
  { t: 6.9, type: 'marker' }, { t: T.solved, type: 'circle' }, { t: T.clap, type: 'clap' }, { t: T.close, type: 'doorShut' },
  { t: 8.4, type: 'steps' }, { t: T.exam + .05, type: 'hall' }, { t: T.sheet, type: 'paper' }, { t: T.write, type: 'pen' },
  { t: 13.3, type: 'steps' }, { t: T.done, type: 'circle' }, { t: T.verdict, type: 'verdict' }, { t: 15.4, type: 'steps' },
];
export const TXT1 = EN ? 'Same exercise.\nTwo exam days.' : 'Même exercice.\nDeux partiels.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'Q_rAdk72b-k' };
