// video-74 "La tablette de mamie" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Sunday 11 a.m., grandma's living room: she sits next to him on the sofa, holding out her tablet: "Will you show me?"
// (how to make a video call). Upstairs he answers "Later, Grandma…" without looking up from his phone; she tries three
// times on her own (wrong app, wrong screen, the screen goes black) and puts the tablet down. Downstairs he locks his
// phone, slides next to her and points; three taps (contacts, Mom, the camera button) and Mom's face appears.
// Christmas Eve, she is alone: upstairs the call fails, "It won't work…", she puts the tablet down and looks at the
// snow; downstairs she calls the family group and the whole family appears on the screen, one tile at a time:
// "You're all here!".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [8.6, 14.0];
export const T = {
  capOut: 4.9, lock: .8, lockEnd: 3.0, slide: 1.4, slideEnd: 1.9, point: 2.0, tab: 4.2, taps: [5.2, 6.0, 6.8], mom: 7.4, down: 7.6,
  hour: 8.6, pick: 9.0, taps2: [9.3, 9.9], fail: 10.2, ring: 10.0, grid: 10.8, laugh: 12.2, down2: 12.6, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 Sunday 11 a.m., 1 Christmas Eve, 2 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Your grandma asked 3 times.\nChristmas won\'t wait.' : 'Mamie a demandé 3 fois.\nNoël n\'attend pas.';
const GMA = EN ? 'GRANDMA' : 'MAMIE', YOU = EN ? 'YOU' : 'TOI';
export const LINES = [
  // frame 0: her question, already there on both floors (she holds out her tablet)
  { id: 'm0', who: GMA, text: EN ? 'Will you show me?' : 'Tu me montres ?', a: 0, b: 3.2, y: 900, instant: true },
  { id: 'y1', who: YOU, text: EN ? 'Later, Grandma…' : 'Plus tard, mamie…', a: 4.5, b: 7.2, y: 900 },
  { id: 'm1', who: GMA, text: EN ? 'It won\'t work…' : 'Ça ne marche pas…', a: 9.4, b: 12.4, y: 900 },
  { id: 'v1', who: GMA, text: EN ? 'You\'re all here!' : 'Vous êtes tous là !', a: 13.9, b: 16.97, y: 900 },
];
export const COUNTER = EN ? [[T.capOut, 'Sunday 11:00 AM'], [T.hour, 'Christmas Eve']] : [[T.capOut, 'Dimanche, 11:00'], [T.hour, 'Le soir de Noël']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.slide, type: 'slide' },
  { t: T.taps[0], type: 'tap' }, { t: T.taps[1], type: 'tap' }, { t: T.taps[2], type: 'tap' }, { t: T.taps[2] + .1, type: 'ring1' },
  { t: T.mom, type: 'connect' }, { t: T.down, type: 'down' },
  { t: T.hour + .05, type: 'noel' }, { t: T.taps2[0], type: 'tap' }, { t: T.taps2[1], type: 'tap' }, { t: T.ring, type: 'ring' },
  { t: T.fail, type: 'fail' }, { t: T.grid, type: 'connect' }, { t: 11.1, type: 'pop' }, { t: 11.4, type: 'pop' }, { t: 11.7, type: 'pop' },
  { t: T.laugh, type: 'laugh' }, { t: T.down2, type: 'down' }, { t: T.verdict, type: 'verdict' }, { t: 14.2, type: 'bells' },
];
export const TXT1 = EN ? 'Same tablet.\nTwo Christmases.' : 'Même tablette.\nDeux Noëls.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'BYGz4ttihm8' };
// her tablet, per floor (single source of truth for the scene's screen glow and the overlay card): each step starts at
// `a` with a tap at screen position `tap` (u, v in 0..1) on the previous screen. Upstairs: three wrong taps (photos,
// settings, the screen goes black); on Christmas Eve the call fails. Downstairs: the call app, Mom's row, the camera
// button, Mom appears; on Christmas Eve, the family row and the whole family, one tile at a time.
export const TAB = {
  up: [{ a: 0, s: 'home' }, { a: T.taps[0], s: 'photos', tap: [.62, .3] }, { a: T.taps[1], s: 'settings', tap: [.8, .74] }, { a: T.taps[2], s: 'black', tap: [.9, .12] },
    { a: T.down, s: 'off' }, { a: T.pick, s: 'home' }, { a: T.taps2[0], s: 'contacts', tap: [.38, .3] }, { a: T.taps2[1], s: 'calling', tap: [.35, .8] }, { a: T.fail, s: 'fail' }, { a: T.down2, s: 'off' }],
  down: [{ a: 0, s: 'home' }, { a: T.taps[0], s: 'contacts', tap: [.38, .3] }, { a: T.taps[1], s: 'contact', tap: [.35, .5] }, { a: T.taps[2], s: 'calling', tap: [.5, .8] },
    { a: T.mom, s: 'mom' }, { a: T.hour, s: 'off' }, { a: T.pick, s: 'home' }, { a: T.taps2[0], s: 'contacts', tap: [.38, .3] }, { a: T.taps2[1], s: 'calling4', tap: [.35, .22] }, { a: T.grid, s: 'grid' }],
  cards: { up: [[T.tab, T.down + .1], [T.pick + .1, T.down2 + .1]], down: [[T.tab, T.hour - .1], [T.pick + .1, T.end]] },
  held: { up: [[0, T.down], [T.pick, T.down2]], down: [[0, T.hour], [T.pick, 99]] },
};
export const TILES = [T.grid, 11.1, 11.4, 11.7];   // the family tiles appear one at a time (Mom, Dad, his sister, him)
export function tabAt(t, up) {
  const L = TAB[up ? 'up' : 'down']; let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].a) i = k;
  const nx = L[i + 1], tap = nx && nx.tap && t >= nx.a - .18 ? { u: nx.tap[0], v: nx.tap[1], k: (t - (nx.a - .18)) / .18 } : (L[i].tap && t < L[i].a + .3 ? { u: L[i].tap[0], v: L[i].tap[1], k: 1 + (t - L[i].a) / .3 } : null);
  const held = TAB.held[up ? 'up' : 'down'].some(([a, b]) => t >= a && t < b), card = TAB.cards[up ? 'up' : 'down'].find(([a, b]) => t >= a && t < b);
  return { s: L[i].s, a: L[i].a, tap, held, card };
}
