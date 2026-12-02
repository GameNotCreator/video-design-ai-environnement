// video-69 "La collecte" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Saturday 10 a.m., the student association's food drive in front of the supermarket, and he is still in bed.
// Upstairs he scrolls; at the drive his two friends are one pair of hands short ("We need more hands!"), an old lady
// comes out of the store with a bag of pasta and gives it to his friend, he texts "5 min!" at 11:45 and runs in at
// 12:30: it's over, they carry the boxes away and he stays alone at the bare table. Downstairs he locks his phone,
// gets up, holds the table with them: the lady gives the pasta to him and shakes his hand, the boxes are full by
// 12:30, the group photo has him in it, and "Same time next week?".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 6.2, 8.6, 14.0];
export const T = {
  capOut: 3.7, lock: .8, lockEnd: 3.0, stand: 1.6, go: 2.0, out: 2.6, arrive: 3.0, ask: 3.75, drop1: 4.6, drop2: 5.0, drop3: 5.6,
  slide: 6.3, give: 7.4, fill: 7.6, shake: 7.8, run: 8.75, carry: 10.8, flash: 11.8, verdict: 14.0, cheer: 14.35, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 his bedroom at 10:05, 1 the drive at 10:30, 2 11:45 (the lady), 3 12:30 (the end of the drive), 4 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Food drive at 10.\nYou\'re already late.' : 'Collecte à 10 h.\nT\'es déjà en retard.';
const FR = EN ? 'YOUR FRIEND' : 'TON AMIE', YOU = EN ? 'YOU' : 'TOI';
export const LINES = [
  { id: 's1', who: FR, text: EN ? 'We need more hands!' : 'On manque de bras !', a: T.ask, b: 6.4, y: 900 },
  { id: 'y1', who: YOU, text: EN ? '5 min!' : '5 min !', a: 6.45, b: 8.56, y: 900 },
  { id: 's2', who: FR, text: EN ? 'It\'s over. We packed up.' : 'C\'est fini. On a tout rangé.', a: 8.8, b: 12.6, y: 900 },
  { id: 's3', who: FR, text: EN ? 'Same time next week?' : 'Tu reviens samedi ?', a: 13.95, b: 16.97, y: 900 },
];
// the clock comes in once the two-line hook has gone (it overlapped it from 3.0 to 3.7 in the first render)
export const COUNTER = EN ? [[T.capOut, 'Saturday 10:30 AM'], [JUMPS[1], '11:45 AM'], [JUMPS[2], '12:30 PM']]
  : [[T.capOut, 'Samedi, 10:30'], [JUMPS[1], '11:45'], [JUMPS[2], '12:30']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: T.out, type: 'steps' }, { t: T.out + .2, type: 'door' }, { t: T.arrive + .7, type: 'steps' },
  { t: T.drop1, type: 'drop' }, { t: T.drop2, type: 'drop' }, { t: T.drop3, type: 'drop' }, { t: T.slide, type: 'slide' },
  { t: T.give, type: 'bag' }, { t: T.shake, type: 'shake' }, { t: T.fill, type: 'drop' }, { t: T.run + .5, type: 'run' },
  { t: T.flash, type: 'flash' }, { t: T.verdict, type: 'verdict' }, { t: T.cheer, type: 'cheer' },
];
export const TXT1 = EN ? 'Same food drive.\nTwo Saturdays.' : 'Même collecte.\nDeux samedis.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'A9hzqHsocEA' };
