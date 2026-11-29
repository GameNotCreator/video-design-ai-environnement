// video-53 "Minuit" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Sunday 8 p.m., the homework is due on the course platform at midnight, twice, one floor above the other. Downstairs he
// locks his phone, writes, submits at 22:04 and goes to sleep. Upstairs he scrolls, opens the laptop at 23:58 and types
// in a panic ("Two more minutes…"); at 00:01 the page says "Submissions closed" ("No… no… no…").
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 4.6, 6.2, 7.8, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, work: 2.0, sent: 4.9, bed: 6.2, closed: 11.0, cards: 14.1, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 8 p.m., 1 9 p.m., 2 10:04 p.m. (downstairs submits), 3 11:30 p.m., 4 11:58 p.m. → 00:01, 5 the two screens
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Homework due: midnight.' : 'Devoir à rendre : minuit.';
export const LINES = [
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'Two more minutes…' : 'Encore 2 minutes…', a: 8.2, b: 10.9, y: 900 },
  { id: 'y2', who: EN ? 'YOU' : 'TOI', text: EN ? 'No… no… no…' : 'Non… non… non…', a: 11.1, b: 13.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], '9 PM'], [JUMPS[1], '10:04 PM'], [JUMPS[2], '11:30 PM'], [JUMPS[3], '11:58 PM'], [T.closed, '12:01 AM']]
  : [[JUMPS[0], '21:00'], [JUMPS[1], '22:04'], [JUMPS[2], '23:30'], [JUMPS[3], '23:58'], [T.closed, '00:01']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: JUMPS[0], type: 'keys' }, { t: T.sent, type: 'sent' }, { t: JUMPS[3], type: 'keysfast' },
  { t: T.closed, type: 'buzz' }, { t: T.verdict, type: 'verdict' },
];
export const TXT1 = EN ? 'Same homework.\nTwo midnights.' : 'Même devoir.\nDeux minuits.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'kn5HyDC8q7c' };
