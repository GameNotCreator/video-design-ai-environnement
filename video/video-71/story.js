// video-71 "La coloc en pleurs" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Saturday 9 p.m., the shared flat: his roommate failed her exam and cries at the kitchen table, the marked paper in
// front of her. Upstairs he walks in with his earbuds and his phone, takes a soda from the fridge; she asks "Got two
// minutes?", he doesn't hear and goes back to his room. A month later she carries her last box out; "You're leaving?",
// no answer. Downstairs he sees her, locks his phone, sits with her, makes tea; a month later she comes out of her room
// with her resit paper (14/20), the cake he made, the candle, "Thanks for being there."
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [8.6, 14.0];
export const T = {
  capOut: 4.1, lock: .9, lockEnd: 3.2, kettle: 1.45, fridge: 2.0, can: 2.6, boil: 4.85, close: 5.0, exit: 5.2, pour: 6.1, mugs: 7.15,
  month: 8.6, paper: 9.6, cheer: 10.2, blow: 12.3, verdict: 14.0, cheer2: 14.35, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 Saturday 9 p.m., 1 a month later, 2 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Your roommate failed her exam.\nShe\'s crying.' : 'Ta coloc a raté son partiel.\nElle pleure.';
const HER = EN ? 'YOUR ROOMMATE' : 'TA COLOC', YOU = EN ? 'YOU' : 'TOI';
export const LINES = [
  { id: 'c1', who: HER, text: EN ? 'Got two minutes?' : 'T\'as deux minutes ?', a: 4.2, b: 7.0, y: 900 },
  { id: 'y1', who: YOU, text: EN ? 'You\'re leaving?' : 'Tu pars ?', a: 9.2, b: 11.8, y: 900 },
  { id: 'v1', who: HER, text: EN ? 'Thanks for being there.' : 'Merci d\'avoir été là.', a: 14.0, b: 16.97, y: 900 },
];
export const COUNTER = EN ? [[T.capOut, 'Saturday 9:00 PM'], [JUMPS[0], 'A month later']] : [[T.capOut, 'Samedi, 21:00'], [JUMPS[0], 'Un mois après']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'door' }, { t: .3, type: 'sob' }, { t: .85, type: 'steps' }, { t: T.lock, type: 'lock' }, { t: T.kettle, type: 'click' },
  { t: T.fridge, type: 'fridge' }, { t: 2.45, type: 'steps' }, { t: T.can, type: 'can' }, { t: T.boil, type: 'kettle' },
  { t: T.close, type: 'fridgeShut' }, { t: 6.0, type: 'steps' }, { t: T.pour, type: 'pour' }, { t: 6.45, type: 'door' },
  { t: 7.1, type: 'steps' }, { t: T.mugs, type: 'mugs' }, { t: 7.4, type: 'sob' }, { t: T.month + .05, type: 'door' },
  { t: 9.25, type: 'steps' }, { t: T.paper, type: 'paper' }, { t: T.cheer, type: 'cheer' }, { t: 11.5, type: 'steps' },
  { t: T.blow, type: 'blow' }, { t: 13.65, type: 'steps' }, { t: 13.9, type: 'door' }, { t: T.verdict, type: 'verdict' }, { t: T.cheer2, type: 'cheer' },
];
export const TXT1 = EN ? 'Same roommate.\nTwo Saturday nights.' : 'Même coloc.\nDeux samedis soir.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'kn5HyDC8q7c' };
