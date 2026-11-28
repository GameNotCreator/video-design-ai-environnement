// video-47 "Le job étudiant" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Sunday 11 p.m., tomorrow is his first day at a café job, twice, one floor above the other. Upstairs he scrolls until
// 3 a.m., sleeps through the 7 a.m. alarm and walks into the café at 9:40 ("40 minutes late?" / "My alarm didn't
// ring…"); the boss points him to the door. Downstairs he locks his phone at 11, is up at 7 and behind the counter at 9
// ("Great first day!").
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 4.6, 6.2, 7.8, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, bed: 2.2, alarm: 4.6, cafe: 6.2, late: 7.8, out: 14.3, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 Sunday 11 p.m., 1 3 a.m., 2 7 a.m. (the alarm), 3 9 a.m. at the café, 4 9:40 (he walks in), 5 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Tomorrow: day one at his job.' : 'Demain : premier jour de job.';
export const LINES = [
  { id: 'b1', who: EN ? 'THE BOSS' : 'LA PATRONNE', text: EN ? '40 minutes late?' : '40 minutes de retard ?', a: 8.2, b: 11.0, y: 900 },
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'My alarm didn\'t ring…' : 'Mon réveil a pas sonné…', a: 11.1, b: 13.9, y: 900 },
  { id: 'b2', who: EN ? 'THE BOSS' : 'LA PATRONNE', text: EN ? 'Great first day!' : 'Super premier jour !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], '3 AM'], [JUMPS[1], '7 AM'], [JUMPS[2], '9 AM'], [JUMPS[3], '9:40 AM']]
  : [[JUMPS[0], '03:00'], [JUMPS[1], '07:00'], [JUMPS[2], '09:00'], [JUMPS[3], '09:40']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: T.alarm, type: 'alarm' }, { t: T.cafe, type: 'steam' }, { t: T.late, type: 'bell' }, { t: T.verdict, type: 'verdict' },
];
export const TXT1 = EN ? 'Same alarm.\nTwo first days.' : 'Même réveil.\nDeux premiers jours.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '01qStKYB7ts' };
