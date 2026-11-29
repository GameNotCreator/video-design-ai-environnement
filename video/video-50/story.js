// video-50 "La bibliothèque" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// An afternoon at the library with his study partner, a week before the exam, twice, one floor above the other. Upstairs
// he scrolls while she works, laughs at his phone, and she leaves alone at 6. Downstairs he locks his phone and they work
// side by side. Exam day, two desks in the exam room: upstairs "Psst… what's number 3?" / "Should've studied with me…";
// downstairs they finish together ("We nailed it!").
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 4.6, 6.2, 7.8, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, work: 2.0, leave: 6.4, exam: 7.8, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 2 p.m. at the library, 1 3 p.m., 2 4:30, 3 6 p.m., 4 exam day, 5 the end of the exam
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Exam in a week. Library day.' : 'Partiel dans 1 semaine. BU.';
export const LINES = [
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'Psst… what\'s number 3?' : 'Psst… c\'est quoi la 3 ?', a: 8.2, b: 11.0, y: 900 },
  { id: 'b1', who: EN ? 'YOUR STUDY BUDDY' : 'TA BINÔME', text: EN ? 'You should\'ve come…' : 'Fallait venir bosser…', a: 11.1, b: 13.9, y: 900 },
  { id: 'b2', who: EN ? 'YOUR STUDY BUDDY' : 'TA BINÔME', text: EN ? 'We nailed it!' : 'On l\'a eu !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], '3 PM'], [JUMPS[1], '4:30 PM'], [JUMPS[2], '6 PM'], [JUMPS[3], 'EXAM DAY']]
  : [[JUMPS[0], '15:00'], [JUMPS[1], '16:30'], [JUMPS[2], '18:00'], [JUMPS[3], 'LE PARTIEL']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 68 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: JUMPS[0], type: 'page' }, { t: JUMPS[1], type: 'page' }, { t: T.exam, type: 'tick' }, { t: T.verdict, type: 'verdict' },
];
export const TXT1 = EN ? 'Same buddy.\nTwo exams.' : 'Même binôme.\nDeux partiels.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'Q_rAdk72b-k' };
