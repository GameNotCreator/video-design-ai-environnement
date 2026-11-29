// video-54 "Le train" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// The night before going home, the 7:12 train, twice, one floor above the other. Upstairs he scrolls until 2 a.m., sleeps
// through the alarm and wakes at 7:20; at 10:30 his parents wait on the platform at home: "Can you see him?" / "He missed
// his train…". Downstairs he locks his phone, sleeps, leaves at 6:45 with his bag, and steps off the train into their arms
// ("There you are!").
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 4.6, 6.2, 7.8, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, bed: 2.2, alarm: 4.6, out: 5.4, woke: 6.2, station: 7.8, arrive: 8.8, step: 9.2,
  leave: 14.3, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 10 p.m., 1 2 a.m., 2 6:45 (the alarm), 3 7:20, 4 10:30 at the home station, 5 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Tomorrow: the 7:12 train.' : 'Demain : le train de 7 h 12.';
export const LINES = [
  { id: 'm1', who: EN ? 'MOM' : 'MAMAN', text: EN ? 'Can you see him?' : 'Tu le vois ?', a: 8.2, b: 11.0, y: 900 },
  { id: 'p1', who: EN ? 'DAD' : 'PAPA', text: EN ? 'He missed his train…' : 'Il a raté son train…', a: 11.1, b: 13.9, y: 900 },
  { id: 'm2', who: EN ? 'MOM' : 'MAMAN', text: EN ? 'There you are!' : 'Te voilà !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], '2 AM'], [JUMPS[1], '6:45 AM'], [JUMPS[2], '7:20 AM'], [JUMPS[3], '10:30 AM']]
  : [[JUMPS[0], '02:00'], [JUMPS[1], '06:45'], [JUMPS[2], '07:20'], [JUMPS[3], '10:30']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: T.alarm, type: 'alarm' }, { t: T.out, type: 'door' }, { t: T.station, type: 'train' }, { t: T.verdict, type: 'verdict' },
];
export const TXT1 = EN ? 'Same train.\nTwo platforms.' : 'Même train.\nDeux quais.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'BYGz4ttihm8' };
