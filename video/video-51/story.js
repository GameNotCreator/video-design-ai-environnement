// video-51 "La course" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Three months before his first 10K, 5 p.m. in the park, twice, one floor above the other. Upstairs he sits on the bench
// in his running clothes and scrolls, month after month. Downstairs he locks his phone and runs laps. Race day, at the
// finish arch his two friends wait: upstairs "When's he coming?" / "He quit at km 5…"; downstairs he crosses the line
// ("You did it!!").
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 4.6, 6.2, 7.8, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, run: 1.9, race: 7.8, sprint: 12.6, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 5 p.m. three months before, 1 a month later, 2 two months later, 3 the day before, 4 race day, 5 the finish
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'In 3 months: his first 10K.' : 'Dans 3 mois : son 10 km.';
export const LINES = [
  { id: 'a1', who: EN ? 'HIS FRIEND' : 'SON POTE', text: EN ? 'Where is he?' : 'Il arrive quand ?', a: 8.2, b: 11.0, y: 900 },
  { id: 'a2', who: EN ? 'HIS FRIEND' : 'SA POTE', text: EN ? 'He quit at km 5…' : 'Il a lâché au 5e…', a: 11.1, b: 13.9, y: 900 },
  { id: 'a3', who: EN ? 'HIS FRIEND' : 'SA POTE', text: EN ? 'You did it!!' : 'Tu l\'as fait !!', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], '1 MONTH LATER'], [JUMPS[1], '2 MONTHS LATER'], [JUMPS[2], 'THE DAY BEFORE'], [JUMPS[3], 'RACE DAY']]
  : [[JUMPS[0], '1 MOIS APRÈS'], [JUMPS[1], '2 MOIS APRÈS'], [JUMPS[2], 'LA VEILLE'], [JUMPS[3], 'LE JOUR J']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 62 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: T.run, type: 'steps' }, { t: T.race, type: 'crowd' }, { t: T.verdict, type: 'verdict' }, { t: T.verdict + .2, type: 'cheer' },
];
export const TXT1 = EN ? 'Same race.\nTwo finishes.' : 'Même course.\nDeux arrivées.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'aQkfOkFvx2U' };
