// video-49 "Le concours" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Three months before his entrance exam, twice, one floor above the other. Upstairs he scrolls month after month and
// opens his books the night before; downstairs he locks his phone and studies, the books pile up, and he sleeps the night
// before. Results day, in front of the list: upstairs "Lucas, are you on the list?" / "…I can't find my name."; downstairs
// his name is on it ("You got in!").
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 4.6, 6.2, 7.8, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, work: 2.0, eve: 6.2, results: 7.8, list: 14.1, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 three months before, 1 two months, 2 one month, 3 the night before, 4 results day, 5 the list
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'In 3 months: his exam.' : 'Dans 3 mois : son concours.';
export const LINES = [
  { id: 'a1', who: EN ? 'HIS FRIEND' : 'SON AMIE', text: EN ? 'Lucas, did you pass?' : 'Lucas, t\'es admis ?', a: 8.2, b: 11.0, y: 900 },
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? '…I can\'t find my name.' : '…je trouve pas mon nom.', a: 11.1, b: 13.9, y: 900 },
  { id: 'a2', who: EN ? 'HIS FRIEND' : 'SON AMIE', text: EN ? 'You got in!' : 'T\'es reçu !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], '2 MONTHS BEFORE'], [JUMPS[1], '1 MONTH BEFORE'], [JUMPS[2], 'THE NIGHT BEFORE'], [JUMPS[3], 'RESULTS DAY']]
  : [[JUMPS[0], '2 MOIS AVANT'], [JUMPS[1], '1 MOIS AVANT'], [JUMPS[2], 'LA VEILLE'], [JUMPS[3], 'LES RÉSULTATS']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 62 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: JUMPS[0], type: 'page' }, { t: JUMPS[1], type: 'page' }, { t: T.results, type: 'crowd' }, { t: T.verdict, type: 'verdict' },
];
export const TXT1 = EN ? 'Same exam.\nTwo results.' : 'Même concours.\nDeux résultats.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'A9hzqHsocEA' };
