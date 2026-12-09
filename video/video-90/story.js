// video-90 "Le meilleur ami de papi" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Papi's living room in the evening (the sofa on the right under the window, a coffee table with his laptop, his armchair,
// the bookshelf, the wall clock): Papi holds out an old class photo: "Tu m'aides à le retrouver ?". Upstairs his grandson
// keeps scrolling ("Plus tard, papi."): Papi leaves the photo on the table and sits alone in his armchair; the card says
// 0 leads. Downstairs he locks his phone, opens the laptop, Papi sits beside him and they search together: 1, 2, 3 leads,
// "J'ai son numéro !". One week later. Upstairs the same living room by day: Papi in his armchair with the photo, "Il m'a
// oublié…", then "Je le reverrai jamais…" while the grandson scrolls. Downstairs the station platform: the train comes in,
// his friend Michel steps out holding the same photo, "Toujours le même, toi !", the two old friends hug; Papi winks.
export const DUR = 24.4;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the jump: one week later, on the first hit of the track (film 7.70 = track 19.0 s); its rise (track 25.0 s) on the hug
export const JUMPS = [7.7];
export const T = {
  capOut: 4.35, lock: .8, lockEnd: 3.15, open: 1.0, sit: 1.3, type: 1.9, again2: 3.8, again3: 4.4, rep: 4.4, repEnd: 7.4,
  turn: 5.3, walk: 5.6, chair: 6.1,
  next: 7.7, arrive: 9.0, um: 8.3, umEnd: 11.15, door: 9.6, out: 9.8, read: 10.45,
  verdict: 12.95, verdictEnd: 16.9, meet: 13.0, hug: 13.7, wink: 15.45, spin: 16.0, end: 17.1,
  txt: 17.3, txt2: 18.3, txtOut: 21.1, card: 21.1, logo: 21.15, line: 21.25, plat: 21.45,
};
// phase: 0 the evening (the photo, the search), 1 one week later
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'My grandpa lost his best friend.\nIn 1965.' : 'Papi cherche son meilleur ami.\nDepuis 1965.';
export const LINES = [
  // frame 0: Papi stands in front of him with the old class photo, already asking, on both floors
  { id: 's0', who: 'PAPI', text: EN ? 'Will you help me find him?' : 'Tu m\'aides à le retrouver ?', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer (upstairs still on his phone, downstairs at the laptop); one week later: Papi alone, then the platform
export const REPLY = {
  up: EN ? 'Later, Grandpa.' : 'Plus tard, papi.', down: EN ? 'Got his number!' : 'J\'ai son numéro !',
  um: EN ? 'He forgot me…' : 'Il m\'a oublié…', res: EN ? 'That\'s his train!' : 'C\'est son train !',
  fail: EN ? 'I\'ll never see him again…' : 'Je le reverrai jamais…', pass: EN ? 'You haven\'t changed!' : 'Toujours le même, toi !',
};
// the card: how many leads they found (upstairs 0, downstairs 1, 2, 3)
export const WORDS = { name: EN ? 'Leads' : 'Pistes', n: k => `${k}` };
export const COUNTER = EN ? [[T.next, 'One week later']] : [[T.next, 'Une semaine après']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.open, type: 'laptop' }, { t: T.sit, type: 'sofa' },
  { t: T.type, type: 'keys' }, { t: 2.7, type: 'keys' }, { t: T.again2, type: 'ding' }, { t: T.again3, type: 'found' },
  { t: T.turn, type: 'photo' }, { t: T.walk, type: 'steps' }, { t: T.chair, type: 'sofa' },
  { t: T.next, type: 'hit' }, { t: T.next, type: 'train' }, { t: T.door, type: 'doors' }, { t: T.out, type: 'steps' },
  { t: T.read, type: 'paper' }, { t: T.verdict, type: 'verdict' }, { t: T.meet, type: 'steps' }, { t: T.hug, type: 'hug' },
  { t: T.wink, type: 'chime' }, { t: T.spin, type: 'laugh' },
];
export const TXT1 = EN ? 'One class photo.\nTwo endings.' : 'Une photo de classe.\nDeux fins.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '4JZ-o3iAJv4' };
