// video-55 "Le resto U" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Lunch at the university cafeteria with his two friends, twice, one floor above the other. A ski poster on the wall.
// Upstairs he scrolls at the table: Léa asks "Coming skiing on Saturday?", he doesn't hear, Hugo: "Forget it. Just us
// two.", and they leave with their trays; he stays alone with his phone. Downstairs he locks his phone and talks with
// them: they laugh, plan, and Léa: "All three of us!".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 4.6, 6.2, 7.8, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, leave: 14.4, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 12:00, 1 12:10, 2 12:25, 3 12:40 (dessert), 4 12:55, 5 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Noon, campus cafeteria.' : 'Midi, au resto U.';
export const LINES = [
  { id: 'l1', who: EN ? 'EMMA' : 'LÉA', text: EN ? 'Skiing on Saturday?' : 'Tu viens au ski samedi ?', a: 8.2, b: 11.0, y: 900 },
  { id: 'h1', who: EN ? 'JAKE' : 'HUGO', text: EN ? 'Forget it. Just us two.' : 'Laisse, on part à deux.', a: 11.1, b: 13.9, y: 900 },
  { id: 'l2', who: EN ? 'EMMA' : 'LÉA', text: EN ? 'All three of us!' : 'On part à trois !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], '12:10 PM'], [JUMPS[1], '12:25 PM'], [JUMPS[2], '12:40 PM'], [JUMPS[3], '12:55 PM']]
  : [[JUMPS[0], '12:10'], [JUMPS[1], '12:25'], [JUMPS[2], '12:40'], [JUMPS[3], '12:55']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: JUMPS[0], type: 'clink' }, { t: JUMPS[1], type: 'laugh' }, { t: JUMPS[2], type: 'clink' },
  { t: T.verdict, type: 'verdict' }, { t: T.leave, type: 'chairs' },
];
export const TXT1 = EN ? 'Same lunch.\nTwo weekends.' : 'Même midi.\nDeux week-ends.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'A9hzqHsocEA' };
