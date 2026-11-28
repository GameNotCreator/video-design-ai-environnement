// video-46 "Le petit frère" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Sunday 5 p.m., his little brother has a maths test tomorrow and he promised to help, twice, one floor above the other.
// Upstairs he stays on the sofa scrolling: the boy works alone, waits, falls asleep on his homework; on Monday he comes
// home with 7/20 ("You promised…" / "This weekend, promise."). Downstairs he locks his phone and sits down with him;
// on Monday the boy runs in with 17/20.
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 4.6, 6.2, 7.8, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, leave: 1.9, home: 7.8, grades: 14.1, gradeB: 14.1, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 Sunday 5 p.m., 1 6 p.m., 2 7 p.m., 3 9 p.m., 4 Monday 5 p.m. (the test comes back), 5 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'He promised to help him.' : 'Il a promis de l\'aider.';
export const LINES = [
  { id: 'b1', who: EN ? 'LITTLE BROTHER' : 'PETIT FRÈRE', text: EN ? 'You promised…' : 'T\'avais promis…', a: 8.2, b: 11.0, y: 900 },
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'Next time, I promise.' : 'Ce week-end, promis.', a: 11.1, b: 13.9, y: 900 },
  { id: 'b2', who: EN ? 'LITTLE BROTHER' : 'PETIT FRÈRE', text: EN ? 'I got an A!' : 'J\'ai eu 17 !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], '6 PM'], [JUMPS[1], '7 PM'], [JUMPS[2], '9 PM'], [JUMPS[3], 'MONDAY 5 PM']]
  : [[JUMPS[0], '18:00'], [JUMPS[1], '19:00'], [JUMPS[2], '21:00'], [JUMPS[3], 'LUNDI 17:00']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 68 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: JUMPS[0], type: 'pencil' }, { t: T.home, type: 'door' }, { t: T.verdict, type: 'verdict' },
];
export const TXT1 = EN ? 'Same promise.\nTwo tests.' : 'Même promesse.\nDeux contrôles.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'kn5HyDC8q7c' };
