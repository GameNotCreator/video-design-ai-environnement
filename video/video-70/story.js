// video-70 "Le pote du lycée" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Friday 6 p.m., his best friend from high school is in town for one night and texts him "You free tonight?". Upstairs
// he keeps scrolling: at 8 p.m. his friend eats alone at the kebab shop next to an empty chair ("Still no reply…"), at
// 11:40 p.m. he waits alone on the platform with his bag when the answer comes in ("sorry just saw this") and takes
// his train alone. Downstairs he reads the message, locks his phone and goes: they laugh at the kebab table, he walks him
// to his train, a hug, "Thanks for tonight!".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 8.0, 14.0];   // 8.0: the music's first hit (track 19.0 s) on the cut to the platform
export const T = {
  capOut: 4.1, lock: .8, lockEnd: 3.0, stand: 1.6, go: 2.0, out: 2.6, arrive: 3.0, greet: 3.95, sit: 4.45,
  laugh1: 5.4, laugh2: 6.45, laugh3: 7.35, train: 8.0, hug: 10.9, board: 12.6, verdict: 14.0, depart: 14.4, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 his bedroom at 6 p.m., 1 the kebab shop at 8 p.m., 2 the platform at 11:40 p.m., 3 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'One night only.\nYour high school best friend.' : 'Un seul soir.\nTon meilleur pote du lycée.';
const HUGO = 'HUGO', YOU = EN ? 'YOU' : 'TOI';
export const LINES = [
  // frame 0: his text, already there on both floors (an unread message, no typing)
  { id: 'm0', who: HUGO, text: EN ? 'You free tonight?' : 'T\'es dispo ce soir ?', a: 0, b: 2.9, y: 900, instant: true },
  { id: 'h1', who: HUGO, text: EN ? 'Still no reply…' : 'Toujours pas de réponse…', a: 4.0, b: 6.95, y: 900 },
  { id: 'y1', who: YOU, text: EN ? 'sorry just saw this' : 'dsl je viens de voir', a: 9.4, b: 12.4, y: 900 },
  { id: 'v1', who: HUGO, text: EN ? 'Thanks for tonight!' : 'Merci pour ce soir !', a: 13.95, b: 16.97, y: 900 },
];
export const COUNTER = EN ? [[T.capOut, 'Friday 8:00 PM'], [JUMPS[1], '11:40 PM']] : [[T.capOut, 'Vendredi, 20:00'], [JUMPS[1], '23:40']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'buzz' }, { t: T.lock, type: 'lock' }, { t: T.out, type: 'steps' }, { t: T.out + .2, type: 'door' },
  { t: T.arrive + .05, type: 'bell' }, { t: T.arrive + .8, type: 'steps' }, { t: T.greet, type: 'greet' },
  { t: T.laugh1, type: 'laugh' }, { t: T.laugh2, type: 'laugh' }, { t: T.laugh3, type: 'laugh' },
  { t: T.train + .1, type: 'train' }, { t: 9.35, type: 'buzz' }, { t: T.hug, type: 'greet' }, { t: 13.3, type: 'doors' },
  { t: T.verdict, type: 'verdict' }, { t: T.depart, type: 'depart' },
];
export const TXT1 = EN ? 'Same friend.\nTwo Fridays.' : 'Même pote.\nDeux vendredis.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '4JZ-o3iAJv4' };
