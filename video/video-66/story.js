// video-66 "Le Nuclear lock" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// 1 a.m., an exam at 8, the same bedroom twice. Upstairs nothing is locked: he scrolls in bed, "Just one video…", then
// 2 a.m., 3 a.m. ("One more…", "Last one…", "Exam at 8…"). Downstairs he locks his phone for six hours, then wants "just
// one video": the lock refuses, he restarts the phone (still locked), he deletes the app (still locked); he laughs
// ("Okay, fine."), puts the phone down and sleeps.
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 8.6, 14.0];
export const T = {
  capOut: 3.2, lock: .8, ask: 3.25, tap: 3.6, restart: 4.2, boot: 5.0, trash: 5.6, deny: 6.05, laugh: 6.3, down: 7.6, phoneDown: 7.9,
  lockEnd: 8.1, lampOff: 8.2, sleep: 8.4, two: 8.6, three: 11.5, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 1 a.m. (he locks it), 1 he tries to cheat, 2 2 a.m. / 3 a.m., 3 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Exam tomorrow, 8 AM.' : 'Partiel demain, 8 h.';
export const LINES = [
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'Just one video…' : 'Juste une vidéo…', a: 3.25, b: 6.25, y: 900 },
  { id: 'y2', who: EN ? 'YOU' : 'TOI', text: EN ? 'Okay, fine.' : 'Bon, OK.', a: 6.3, b: 8.56, y: 900 },
  { id: 'y3', who: EN ? 'YOU' : 'TOI', text: EN ? 'One more…' : 'Encore une…', a: 8.8, b: 11.4, y: 900 },
  { id: 'y4', who: EN ? 'YOU' : 'TOI', text: EN ? 'Last one…' : 'La dernière…', a: 11.5, b: 14.0, y: 900 },
  { id: 'y5', who: EN ? 'YOU' : 'TOI', text: EN ? 'Exam at 8…' : 'Partiel à 8 h…', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], '1 AM'], [JUMPS[1], '2 AM'], [T.three, '3 AM']] : [[JUMPS[0], '1:00'], [JUMPS[1], '2:00'], [T.three, '3:00']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: T.tap, type: 'deny' }, { t: T.restart, type: 'off' }, { t: T.boot, type: 'boot' },
  { t: T.trash, type: 'trash' }, { t: T.deny, type: 'deny' }, { t: T.phoneDown, type: 'put' }, { t: T.lampOff, type: 'switch' },
  { t: T.verdict, type: 'verdict' },
];
export const TXT1 = EN ? 'Same urge.\nTwo nights.' : 'Même envie.\nDeux nuits.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '01qStKYB7ts' };
