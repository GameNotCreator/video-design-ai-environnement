// video-58 "Le concert" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// His friend plays tonight in a bar and kept him a seat, twice, one floor above the other. Downstairs he locks his phone,
// takes his jacket and goes; he is at the little table in front of the stage all evening. Upstairs he scrolls on his bed.
// At 10 p.m., the last song, both floors are the bar: upstairs the seat is empty, his friend: "For my friend…" / "…He's
// not here."; downstairs he is there, standing and clapping: "Thanks for coming!".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 4.6, 6.2, 7.8, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, out: 2.2, bar: 3.0, last: 7.8, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 7:30 p.m. (home), 1 8:30, 2 9:00, 3 9:30, 4 10:00 the last song (both floors at the bar), 5 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'His friend plays tonight.' : 'Son pote joue ce soir.';
export const LINES = [
  { id: 'p1', who: EN ? 'MAX' : 'MAX', text: EN ? 'For my best friend…' : 'Pour mon pote…', a: 8.2, b: 11.0, y: 900 },
  { id: 'p2', who: EN ? 'MAX' : 'MAX', text: EN ? '…He\'s not here.' : '…Il est pas là.', a: 11.1, b: 13.9, y: 900 },
  { id: 'p3', who: EN ? 'MAX' : 'MAX', text: EN ? 'Thanks for coming!' : 'Merci d\'être venu !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], '8:30 PM'], [JUMPS[1], '9 PM'], [JUMPS[2], '9:30 PM'], [JUMPS[3], '10 PM']]
  : [[JUMPS[0], '20:30'], [JUMPS[1], '21:00'], [JUMPS[2], '21:30'], [JUMPS[3], '22:00']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: T.out, type: 'door' }, { t: T.bar, type: 'crowd' }, { t: JUMPS[1], type: 'strum' }, { t: JUMPS[2], type: 'strum' },
  { t: T.last, type: 'strum' }, { t: T.verdict, type: 'verdict' }, { t: T.verdict, type: 'applause' },
];
export const TXT1 = EN ? 'Same concert.\nOne empty seat.' : 'Même concert.\nUne place vide.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'aQkfOkFvx2U' };
