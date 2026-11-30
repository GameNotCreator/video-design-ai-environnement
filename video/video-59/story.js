// video-59 "L'appel de papa" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Tonight his father calls, twice, one floor above the other. Downstairs he locks his phone and works; after his
// session he calls his father back and they talk for an hour. Upstairs he scrolls; when his father calls he says "I'll
// call you back." and never does. A month later both floors are his father's living room: upstairs his father sits
// alone, "He never calls back…" / "He must be busy."; downstairs he laughs on a call with his son, "Tell me everything!".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 4.6, 6.2, 7.8, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, work: 1.8, ring: 3.0, decline: 4.3, back: 4.6, dad: 7.8, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 7:30 p.m., 1 8 p.m. (the call), 2 10 p.m. (downstairs calls back), 3 10:45, 4 a month later (his father's living room), 5 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Tonight, Dad calls.' : 'Ce soir, papa appelle.';
export const LINES = [
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'I\'ll call you back.' : 'Je te rappelle.', a: 3.3, b: 6.0, y: 900 },
  { id: 'd1', who: EN ? 'DAD' : 'PAPA', text: EN ? 'He never calls back…' : 'Il rappelle jamais…', a: 8.2, b: 11.0, y: 900 },
  { id: 'd2', who: EN ? 'DAD' : 'PAPA', text: EN ? 'He must be busy.' : 'Il doit être occupé.', a: 11.1, b: 13.9, y: 900 },
  { id: 'd3', who: EN ? 'DAD' : 'PAPA', text: EN ? 'Tell me everything!' : 'Raconte-moi tout !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], '8 PM'], [JUMPS[1], '10 PM'], [JUMPS[2], '10:45 PM'], [JUMPS[3], 'A month later']]
  : [[JUMPS[0], '20:00'], [JUMPS[1], '22:00'], [JUMPS[2], '22:45'], [JUMPS[3], 'Un mois après']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: T.work, type: 'keys' }, { t: T.ring, type: 'ring' }, { t: T.decline, type: 'decline' }, { t: T.back, type: 'dial' },
  { t: JUMPS[2], type: 'laugh' }, { t: T.verdict, type: 'verdict' }, { t: 14.2, type: 'laugh' },
];
export const TXT1 = EN ? 'Same dad.\nTwo sons.' : 'Même père.\nDeux fils.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '4JZ-o3iAJv4' };
