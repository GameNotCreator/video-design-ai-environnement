// video-67 "Le match du samedi" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Saturday 8:50 a.m., the club pitch, kick-off at 9. He sits in the dugout in his kit, his teammates warm up, the coach
// waits for him. Upstairs he scrolls ("Coming…") and stays: "You're on the bench."; the others play and score without
// him. Downstairs he locks his phone for the 90 minutes, puts it in his bag, warms up with them, plays, calls for the
// ball ("Pass!") and scores; his teammates run to him, the coach: "What a goal!".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 8.6, 14.0];
export const T = {
  capOut: 3.2, lock: .8, bag: 2.1, lockEnd: 3.0, ask: 3.25, go: 3.6, warm: 4.6, kick: 8.6, pass: 11.5, shot: 12.4, goal: 12.75,
  verdict: 14.0, lift: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 8:50 (warm-up), 1 he goes (or not), 2 9:00 kick-off / 9:40, 3 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Kickoff in 10 minutes.' : 'Match dans 10 minutes.';
export const LINES = [
  { id: 'c1', who: 'COACH', text: EN ? 'We\'re waiting for you!' : 'On t\'attend !', a: 3.25, b: 6.32, y: 900 },
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'Coming…' : 'J\'arrive…', a: 6.36, b: 8.56, y: 900 },
  { id: 'c2', who: 'COACH', text: EN ? 'You\'re on the bench.' : 'Toi, sur le banc.', a: 8.8, b: 11.4, y: 900 },
  { id: 'y2', who: EN ? 'YOU' : 'TOI', text: EN ? 'Pass!' : 'Passe !', a: 11.5, b: 14.0, y: 900 },
  { id: 'c3', who: 'COACH', text: EN ? 'What a goal!' : 'Quel but !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], 'Saturday 8:50 AM'], [JUMPS[1], '9:00 AM'], [T.pass, '9:40 AM']] : [[JUMPS[0], 'Samedi, 8:50'], [JUMPS[1], '9:00'], [T.pass, '9:40']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: T.bag, type: 'zip' }, { t: T.kick, type: 'whistle' }, { t: T.shot, type: 'kick' },
  { t: T.goal, type: 'goal' }, { t: T.verdict, type: 'verdict' },
];
export const TXT1 = EN ? 'Same match.\nTwo Saturdays.' : 'Même match.\nDeux samedis.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'aQkfOkFvx2U' };
