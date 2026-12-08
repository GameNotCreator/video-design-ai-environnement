// video-87 "Le gala" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// The eve, his room in the residence at night: his friend Lucie is his partner at the school gala on Saturday and cannot
// waltz. She has put on her gala dress and holds out her hand: "On répète ce soir ?". Upstairs he keeps scrolling ("Ouais,
// ça ira samedi…"): she turns to the mirror and practises alone; the card says they practised 0 times. Downstairs he
// locks his phone, stands up and takes her hand ("Un, deux, trois…"), and they practise: 1, 2, 3 times.
// Saturday, the gala: the ballroom, a chandelier, the parquet, a table of guests. Upstairs they stumble, he steps on her
// foot ("Aïe !"), she lets go, the guests stare, "Je vais m'asseoir…", she sits down alone and he takes out his phone.
// Downstairs they waltz, "Tu vois ? On valse !", the guests applaud, "Merci d'avoir répété !".
export const DUR = 24.3;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the jump: the gala, on the first hit of the track (film 7.70 = track 19.0 s); its rise (track 25.0 s) on the last waltz
// (film 13.70)
export const JUMPS = [7.7];
export const T = {
  capOut: 4.35, lock: .8, lockEnd: 3.15, down: 1.0, rise: 1.3, go: 1.7, rep: 4.4, repEnd: 7.1, turn: 5.3, again2: 5.6, again3: 6.7,
  next: 7.7, um: 8.3, umEnd: 11.15, stare: 9.0, beat2: 10.45, phone: 11.3,
  verdict: 13.7, verdictEnd: 16.9, clap: 14.1, sit: 14.3, spin: 16.0, end: 17.1,
  txt: 17.3, txt2: 18.3, txtOut: 21.1, card: 21.1, logo: 21.15, line: 21.25, plat: 21.45,
};
// phase: 0 the eve (the practice), 1 the gala
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Gala on Saturday.\nYour date can\'t waltz.' : 'Gala samedi.\nTa cavalière ne valse pas.';
export const LINES = [
  // frame 0: she stands in front of him in her gala dress, holding out her hand, already asking, on both floors
  { id: 's0', who: 'LUCIE', text: EN ? 'Can we practise tonight?' : 'On répète ce soir ?', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer (upstairs still on his phone, downstairs counting the steps); at the gala: her, then her again at the verdict
export const REPLY = {
  up: EN ? 'Yeah, we\'ll be fine…' : 'Ouais, ça ira samedi…', down: EN ? 'One, two, three…' : 'Un, deux, trois…',
  um: EN ? 'Ouch!' : 'Aïe !', res: EN ? 'See? We\'re waltzing!' : 'Tu vois ? On valse !',
  fail: EN ? 'I\'ll go sit down…' : 'Je vais m\'asseoir…', pass: EN ? 'Thanks for practising!' : 'Merci d\'avoir répété !',
};
// the card: how many times they practised the waltz (upstairs 0, downstairs 1, 2, 3)
export const PRACT = { name: EN ? 'They practised' : 'Ils ont répété', n: k => EN ? `${k} time${k === 1 ? '' : 's'}` : `${k} fois` };
export const COUNTER = EN ? [[T.next, 'The gala'], [T.verdict, 'The last waltz']] : [[T.next, 'Le gala'], [T.verdict, 'La dernière valse']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.down, type: 'pocket' }, { t: T.rise, type: 'chair' },
  { t: T.go, type: 'steps' }, { t: T.turn, type: 'steps' }, { t: T.again2, type: 'count' }, { t: T.again3, type: 'count' },
  { t: T.next, type: 'hit' }, { t: T.um, type: 'stomp' }, { t: T.beat2, type: 'murmur' },
  { t: T.verdict, type: 'verdict' }, { t: T.clap, type: 'applause' }, { t: T.sit, type: 'chair' },
];
export const TXT1 = EN ? 'One waltz.\nTwo galas.' : 'Une valse.\nDeux galas.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '4JZ-o3iAJv4' };
