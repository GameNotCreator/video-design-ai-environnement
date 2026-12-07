// video-80 "Le tutorat" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// A study room at the university library: a table, two chairs, two coffees, a whiteboard. Inès (first year) has her
// maths exam next week; he promised to help her with integrals. She slides a coffee to him: "Tu m'expliques les
// intégrales ?". Upstairs he scrolls: "Désolé, demain ?", she packs her things and leaves; the two coffees stay on the
// table. Downstairs he locks his phone, goes to the board: "Je t'explique." An hour later: upstairs he is still alone
// with his phone; downstairs she writes the next line herself, he ticks it. Results day: upstairs her text, "J'ai eu
// 6/20."; downstairs she walks in with her exam sheet (14/20) and puts a coffee down in front of him.
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [7.7, 13.7];
export const T = {
  capOut: 3.9, lock: .8, lockEnd: 3.0, stand: 1.4, toBoard: 1.55, atBoard: 2.5, w1: 2.8, w2: 3.4, w3: 4.0, w4: 5.6,
  rep: 4.0, repEnd: 6.6, hold: 4.2, holdEnd: 6.9, cupDown: 4.5, pack: 4.9, rise: 5.3, leave: 6.1, gone: 7.6,
  next: 7.7, h1: 8.5, h2: 9.2, h3: 9.9, look: 9.6, lookEnd: 10.5, tick: 11.2, got: 7.85, gotEnd: 10.25,
  verdict: 13.7, enter: 13.75, stop: 14.55, reply: 14.25, sheet: 14.55, cup: 15.4, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 she asks him (the study room), 1 an hour later, 2 results day
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Math exam.\nYou can\'t bail on her.' : 'Partiel de maths.\nTu as promis de l\'aider.';
const INES = EN ? 'INÈS, FRESHMAN' : 'INÈS, EN L1';
export const LINES = [
  // frame 0: her line, already there on both floors (she slides the coffee to him)
  { id: 's0', who: INES, text: EN ? 'Can you explain integrals?' : 'Tu m\'expliques les intégrales ?', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer, one per floor, and hers an hour later (speech bubbles, extra.js)
export const REPLY = { up: EN ? 'Sorry, tomorrow?' : 'Désolé, demain ?', down: EN ? 'Let me show you.' : 'Je t\'explique.', got: EN ? 'I get it!' : 'J\'ai compris !' };
export const COUNTER = EN ? [[T.next, '1 hour later'], [T.verdict, 'Results day']] : [[T.next, '1 h après'], [T.verdict, 'Les résultats']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const GRADE = EN ? { up: 'F', down: 'B+' } : { up: '6/20', down: '14/20' };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: .25, type: 'cupslide' }, { t: T.lock, type: 'lock' }, { t: T.stand, type: 'chair' }, { t: T.toBoard, type: 'steps' },
  { t: T.w1, type: 'marker' }, { t: T.w2, type: 'marker' }, { t: T.w3, type: 'marker' }, { t: T.w4, type: 'marker' },
  { t: T.cupDown, type: 'cup' }, { t: T.pack, type: 'zip' }, { t: T.rise, type: 'chair' }, { t: T.leave + .1, type: 'steps' },
  { t: T.h1, type: 'marker' }, { t: T.h2, type: 'marker' }, { t: T.h3, type: 'marker' }, { t: T.tick, type: 'tick' }, { t: T.tick + .05, type: 'ding' },
  { t: T.verdict, type: 'verdict' }, { t: T.enter, type: 'steps' }, { t: T.reply, type: 'buzz' }, { t: T.sheet, type: 'paper' }, { t: T.cup, type: 'cup' },
];
export const TXT1 = EN ? 'One hour.\nTwo grades.' : 'Une heure.\nDeux notes.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '4JZ-o3iAJv4' };
// the close up of the board (lower floor, an hour later), and the results (both floors)
export const BOARD_IN = { a: 10.1, b: 13.4 };
export const TEXT_IN = { a: T.reply, b: T.end - .05 };
