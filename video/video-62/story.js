// video-62 "Le coloc malade" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// His roommate has the flu, twice, one floor above the other. Upstairs he scrolls at the table: "Can you pass me the
// water?" / "Two seconds…". Downstairs he locks his phone, makes tea and sits with him. A week later HE has the flu:
// upstairs his roommate answers him the same "Two seconds…" without looking up; downstairs he brings him soup.
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 8.6, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, kettle: 2.0, tea: 3.0, week: 8.6, soup: 9.4, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 7 p.m. (he's sick), 1 7:30 p.m., 2 a week later (he is the one with the flu), 3 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'His roommate has the flu.' : 'Son coloc a la grippe.';
export const LINES = [
  { id: 'c1', who: EN ? 'ROOMMATE' : 'LE COLOC', text: EN ? 'Pass me the water?' : 'Tu me passes l\'eau ?', a: 3.3, b: 5.9, y: 900 },
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'Two seconds…' : 'Deux secondes…', a: 6.0, b: 8.4, y: 900 },
  { id: 'y2', who: EN ? 'YOU' : 'TOI', text: EN ? 'Pass me the water?' : 'Tu me passes l\'eau ?', a: 8.8, b: 11.4, y: 900 },
  { id: 'c2', who: EN ? 'ROOMMATE' : 'LE COLOC', text: EN ? 'Two seconds…' : 'Deux secondes…', a: 11.5, b: 14.0, y: 900 },
  { id: 'c3', who: EN ? 'ROOMMATE' : 'LE COLOC', text: EN ? 'Homemade soup!' : 'Soupe maison !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], '7:30 PM'], [JUMPS[1], 'A week later']] : [[JUMPS[0], '19:30'], [JUMPS[1], 'Une semaine après']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .4, type: 'sneeze' }, { t: T.lock, type: 'lock' }, { t: T.kettle, type: 'kettle' }, { t: 4.6, type: 'cough' },
  { t: T.week, type: 'sneeze' }, { t: T.soup, type: 'clink' }, { t: T.verdict, type: 'verdict' },
];
export const TXT1 = EN ? 'Same flu.\nTwo roommates.' : 'Même grippe.\nDeux colocs.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'A9hzqHsocEA' };
