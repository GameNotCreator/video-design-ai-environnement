// video-63 "Le sapin" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// The Christmas tree, twice, one floor above the other. His little sister holds the star: "Help me with the star?".
// Upstairs he scrolls on the sofa ("Hang on…"); she can't reach the top and hangs the star on a low branch herself.
// Downstairs he locks his phone, brings her up on the stool and she puts the star on top. That evening the tree is
// lit: upstairs she sits alone in front of it ("Come and see?" / "Hang on…"); downstairs they sit together, "That's my star!".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 8.6, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, go: 2.0, ask: 3.25, climb: 6.4, reach: 6.8, starUp: 7.0, starOn: 7.6, low: 7.4,
  eve: 8.6, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 2 p.m. (the star), 1 the star goes up, 2 that evening (the tree is lit), 3 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'His sister wants the star up.' : 'Sa sœur veut mettre l\'étoile.';
export const LINES = [
  { id: 's1', who: EN ? 'HIS SISTER' : 'SA SŒUR', text: EN ? 'Help me with the star?' : 'Tu m\'aides pour l\'étoile ?', a: 3.25, b: 6.25, y: 900 },
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'Hang on…' : 'Attends…', a: 6.3, b: 8.5, y: 900 },
  { id: 's2', who: EN ? 'HIS SISTER' : 'SA SŒUR', text: EN ? 'Come and see?' : 'Tu viens voir ?', a: 8.8, b: 11.4, y: 900 },
  { id: 'y2', who: EN ? 'YOU' : 'TOI', text: EN ? 'Hang on…' : 'Attends…', a: 11.5, b: 14.0, y: 900 },
  { id: 's3', who: EN ? 'HIS SISTER' : 'SA SŒUR', text: EN ? 'That\'s my star!' : 'C\'est mon étoile !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], 'Saturday, 2 PM'], [JUMPS[1], 'That evening']] : [[JUMPS[0], 'Samedi, 14:00'], [JUMPS[1], 'Le soir']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: T.climb, type: 'step' }, { t: T.low, type: 'tink' }, { t: T.starOn, type: 'star' },
  { t: T.eve, type: 'switch' }, { t: T.verdict, type: 'verdict' },
];
export const TXT1 = EN ? 'Same tree.\nTwo memories.' : 'Même sapin.\nDeux souvenirs.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '4JZ-o3iAJv4' };
