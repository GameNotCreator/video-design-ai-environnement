// video-75 "Le spectacle de Noël" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Thursday 6 p.m., the family living room: his little sister (8), in her gold star costume, holds out her script:
// "Will you test me?". Upstairs he answers "Later…" without looking up; she rehearses alone, stumbles three times and
// lowers the sheet. Downstairs he locks his phone, takes the sheet, she recites her line three times (three ticks, a
// gold star) and spins in her costume. Friday, the school show: the curtains open on her, in the spotlight. Upstairs she
// says "I am the star… um…", freezes and looks for him in the audience: he is on his phone. Downstairs she says her line
// in one go, waves at him in the front row, the hall applauds, and she points at him: "That's my brother!".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [8.0, 14.0];
export const T = {
  capOut: 4.9, lock: .8, lockEnd: 3.0, give: 1.5, walk: 1.9, walkEnd: 2.6, turn: 3.6, taps: [4.9, 5.7, 6.5], gold: 6.85,
  spin: 7.0, spinEnd: 7.5, down: 7.3,
  show: 8.0, curtain: 8.4, curtainEnd: 9.0, say: 9.2, freeze: 10.1, said: 10.4, wave: 10.6, clapEnd: 12.6, down2: 12.6, bubOut: 13.7,
  verdict: 14.0, end: 17.0, txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
T.sheet = 3.8;   // the script card (rehearsal); T.card is the end card
// phase: 0 Thursday evening (the rehearsal), 1 Friday (the show), 2 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Your sister, 8, plays\nthe star on Friday.' : 'Ta sœur, 8 ans,\njoue l\'étoile.';
const SIS = EN ? 'SISTER' : 'SŒUR', YOU = EN ? 'YOU' : 'TOI';
export const LINES = [
  // frame 0: her question, already there on both floors (she holds out her script)
  { id: 's0', who: SIS, text: EN ? 'Will you test me?' : 'Tu me fais réciter ?', a: 0, b: 3.2, y: 900, instant: true },
  { id: 'y1', who: YOU, text: EN ? 'Later…' : 'Plus tard…', a: 4.5, b: 7.2, y: 900 },
  { id: 'v1', who: SIS, text: EN ? 'That\'s my brother!' : 'C\'est mon frère !', a: 13.9, b: 16.97, y: 900 },
];
// her line in the play (the script card, then the bubbles on stage)
export const ROLE = EN ? 'I am the star.\nFollow me!' : 'Je suis l\'étoile.\nSuivez-moi !';
export const SAY_OK = EN ? 'I am the star. Follow me!' : 'Je suis l\'étoile. Suivez-moi !';
export const SAY_BASE = EN ? 'I am the star' : 'Je suis l\'étoile', SAY_A = EN ? 'I am the star…' : 'Je suis l\'étoile…', SAY_NO = EN ? 'I am the star… um…' : 'Je suis l\'étoile… euh…';
export const COUNTER = EN ? [[T.capOut, 'Thursday 6:00 PM'], [T.show, 'Friday 7:00 PM']] : [[T.capOut, 'Jeudi, 18:00'], [T.show, 'Vendredi, 19:00']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.give, type: 'paper' }, { t: T.walk, type: 'steps' },
  { t: T.taps[0], type: 'mark' }, { t: T.taps[1], type: 'mark' }, { t: T.taps[2], type: 'mark' }, { t: T.gold, type: 'gold' },
  { t: T.spin, type: 'spin' }, { t: T.down, type: 'down' },
  { t: T.show + .02, type: 'hall' }, { t: T.curtain, type: 'curtain' }, { t: T.curtainEnd - .1, type: 'spot' }, { t: T.say, type: 'say' },
  { t: T.freeze + .3, type: 'cough' }, { t: T.wave, type: 'applause' }, { t: T.down2, type: 'down' },
  { t: T.verdict, type: 'verdict' }, { t: 14.2, type: 'bells' },
];
export const TXT1 = EN ? 'Same star.\nTwo shows.' : 'Même étoile.\nDeux spectacles.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '4JZ-o3iAJv4' };
// the script card (rehearsal) per floor: shown [a, b]; marks at T.taps (downstairs ticks, upstairs crosses)
export const SHEET = { up: [T.sheet + .1, T.down + .2], down: [T.sheet, T.spinEnd] };
// the speech bubbles on stage, per floor
export const BUB = { a: T.say, b: T.bubOut };
