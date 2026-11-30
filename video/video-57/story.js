// video-57 "Le chat" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// His cat wants to play, a piece of string in its mouth, twice, one floor above the other. Upstairs he scrolls on the
// sofa: the cat paws at his leg, gives up, and goes to sleep alone in its basket; a month later he calls it ("Here,
// kitty!") and it ignores him ("He ignores me…"). Downstairs he locks his phone and plays with it on the floor; that
// evening it falls asleep on his lap, and a month later it never leaves him ("My little shadow!").
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 4.6, 6.2, 7.8, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, away: 6.2, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 6 p.m., 1 6:20, 2 6:45, 3 7:30 p.m., 4 a month later, 5 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'His cat wants to play.' : 'Son chat veut jouer.';
export const LINES = [
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'Here, kitty!' : 'Viens, minou !', a: 8.2, b: 11.0, y: 900 },
  { id: 'y2', who: EN ? 'YOU' : 'TOI', text: EN ? 'He ignores me…' : 'Il m\'ignore…', a: 11.1, b: 13.9, y: 900 },
  { id: 'y3', who: EN ? 'YOU' : 'TOI', text: EN ? 'My little shadow!' : 'Mon pot de colle !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], '6:20 PM'], [JUMPS[1], '6:45 PM'], [JUMPS[2], '7:30 PM'], [JUMPS[3], 'A month later']]
  : [[JUMPS[0], '18:20'], [JUMPS[1], '18:45'], [JUMPS[2], '19:30'], [JUMPS[3], 'Un mois après']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .35, type: 'meow' }, { t: T.lock, type: 'lock' }, { t: JUMPS[0], type: 'jingle' }, { t: JUMPS[1], type: 'jingle' }, { t: T.away, type: 'meowsad' },
  { t: JUMPS[3], type: 'purr' }, { t: T.verdict, type: 'verdict' }, { t: 14.2, type: 'purr' },
];
export const TXT1 = EN ? 'Same cat.\nTwo owners.' : 'Même chat.\nDeux maîtres.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '01qStKYB7ts' };
