// video-60 "Le voisin" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// The landing of his building, twice, one floor above the other. His 80-year-old neighbor comes up with four bags of
// groceries. Upstairs he scrolls on the top step, earbuds in: an orange rolls away, she picks it up alone and goes in.
// Downstairs he locks his phone and carries her bags to her door. A month later: upstairs he says "Hello!" and she walks
// past without a word ("She never answers…"); downstairs she knocks with a cake: "For my hero!".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 4.6, 6.2, 7.8, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, stand: 1.6, help: 2.0, drop: 3.2, back: 7.8, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 6 p.m. (she comes up), 1 6:02, 2 6:05, 3 6:10, 4 a month later, 5 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'His 80-year-old neighbor.' : 'Sa voisine de 80 ans.';
export const LINES = [
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'Hello!' : 'Bonjour !', a: 8.2, b: 11.0, y: 900 },
  { id: 'y2', who: EN ? 'YOU' : 'TOI', text: EN ? 'She never answers…' : 'Elle répond plus…', a: 11.1, b: 13.9, y: 900 },
  { id: 'n1', who: EN ? 'NEIGHBOR' : 'LA VOISINE', text: EN ? 'For my hero!' : 'Pour mon héros !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], '6:02 PM'], [JUMPS[1], '6:05 PM'], [JUMPS[2], '6:10 PM'], [JUMPS[3], 'A month later']]
  : [[JUMPS[0], '18:02'], [JUMPS[1], '18:05'], [JUMPS[2], '18:10'], [JUMPS[3], 'Un mois après']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .3, type: 'steps' }, { t: T.lock, type: 'lock' }, { t: T.drop, type: 'drop' }, { t: JUMPS[2], type: 'door' }, { t: T.back, type: 'steps' },
  { t: 12.0, type: 'door' }, { t: 13.4, type: 'knock' }, { t: T.verdict, type: 'verdict' },
];
export const TXT1 = EN ? 'Same neighbor.\nTwo landings.' : 'Même voisine.\nDeux paliers.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'kn5HyDC8q7c' };
