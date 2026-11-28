// video-48 "L'exposé de groupe" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Sunday 9 p.m., his group presentation is tomorrow at 8 and his part is not ready, twice, one floor above the other.
// Upstairs he scrolls until late; on Monday his slide is blank and he reads his phone, stammering ("So… uh… my part…" /
// his teammate: "You didn't prepare?!"). Downstairs he locks his phone, writes his slides and rehearses; on Monday he
// presents his chart and the professor claps ("Well done, very clear!").
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 4.6, 6.2, 7.8, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, work: 2.0, hall: 6.2, part: 7.8, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 Sunday 9 p.m., 1 10 p.m., 2 11:30 p.m., 3 Monday 8 a.m. (the hall), 4 8:10 (his part), 5 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Tomorrow: his presentation.' : 'Demain 8 h : son exposé.';
export const LINES = [
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'So… uh… my part…' : 'Alors… euh… ma partie…', a: 8.2, b: 11.0, y: 900 },
  { id: 'm1', who: EN ? 'HIS TEAMMATE' : 'SA BINÔME', text: EN ? 'You didn\'t prepare?!' : 'T\'as rien préparé ?!', a: 11.1, b: 13.9, y: 900 },
  { id: 'p1', who: EN ? 'PROFESSOR' : 'LE PROF', text: EN ? 'Very clear, bravo!' : 'Bravo, très clair !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], '10 PM'], [JUMPS[1], '11:30 PM'], [JUMPS[2], 'MONDAY 8 AM'], [JUMPS[3], '8:10 AM']]
  : [[JUMPS[0], '22:00'], [JUMPS[1], '23:30'], [JUMPS[2], 'LUNDI 08:00'], [JUMPS[3], '08:10']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 68 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: JUMPS[0], type: 'keys' }, { t: T.hall, type: 'bell' }, { t: T.verdict, type: 'verdict' }, { t: T.verdict + .3, type: 'applause' },
];
export const TXT1 = EN ? 'Same project.\nTwo presentations.' : 'Même exposé.\nDeux oraux.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'BYGz4ttihm8' };
