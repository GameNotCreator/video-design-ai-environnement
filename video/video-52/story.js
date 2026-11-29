// video-52 "Le dîner de famille" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Dinner at his parents', twice, one floor above the other. His father tells a story. Upstairs he scrolls under the table:
// the story stops, his mother sighs, "Are you listening?" / "Huh? Yeah, yeah…", and his parents leave the table, he stays
// alone with his phone. Downstairs he locks his phone and listens: they laugh, share the dessert, "Your turn, tell us!".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 4.6, 6.2, 7.8, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, leave: 14.4, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 8 p.m., 1 8:20, 2 8:40, 3 9 p.m. (dessert), 4 9:30, 5 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Dinner at his parents\'.' : 'Dîner chez ses parents.';
export const LINES = [
  { id: 'd1', who: EN ? 'DAD' : 'PAPA', text: EN ? 'Are you listening?' : 'Tu m\'écoutes ?', a: 8.2, b: 11.0, y: 900 },
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'Huh? Yeah, yeah…' : 'Hein ? Oui, oui…', a: 11.1, b: 13.9, y: 900 },
  { id: 'd2', who: EN ? 'DAD' : 'PAPA', text: EN ? 'Your turn, tell us!' : 'À toi, raconte !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], '8:20 PM'], [JUMPS[1], '8:40 PM'], [JUMPS[2], '9 PM'], [JUMPS[3], '9:30 PM']]
  : [[JUMPS[0], '20:20'], [JUMPS[1], '20:40'], [JUMPS[2], '21:00'], [JUMPS[3], '21:30']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: JUMPS[0], type: 'clink' }, { t: JUMPS[1], type: 'laugh' }, { t: JUMPS[2], type: 'clink' }, { t: T.verdict, type: 'verdict' },
];
export const TXT1 = EN ? 'Same dinner.\nTwo evenings.' : 'Même dîner.\nDeux soirées.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '4JZ-o3iAJv4' };
