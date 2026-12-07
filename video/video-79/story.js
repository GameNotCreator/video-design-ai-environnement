// video-79 "Le don du sang" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// The campus blood drive, in a hall: a waiting bench, the donation chair, a nurse. His friend is scared of needles; she
// holds out the flyer: "Tu viens avec moi ?". Upstairs he scrolls on the bench: "La prochaine fois." and she leaves.
// Downstairs he locks his phone, stands up: "Je te tiens la main." Fifteen minutes later the nurse calls "Au suivant !":
// upstairs nobody gets up, the chair stays empty; downstairs she walks to the chair holding his hand, he sits next to her
// and she squeezes it (close up). Afterwards: upstairs her text, "Désolée, j'ai pas pu."; downstairs the two of them on
// the bench, a bandage on each arm, juice and biscuits, and the photo she takes: "On l'a fait !".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [7.7, 13.7];
export const T = {
  capOut: 3.9, lock: .8, lockEnd: 3.0, stand: 1.4, offer: 2.9,
  rep: 4.0, repEnd: 6.6, hold: 4.2, holdEnd: 6.9, leave: 6.1, gone: 7.6, sitDown: 7.0,
  next: 7.7, call: 7.9, getUp: 8.3, walk: 8.4, inChair: 9.4, follow: 8.6, onStool: 9.6, squeeze: 11.2,
  verdict: 13.7, photo: 14.0, reply: 14.25, end: 17.0, txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 she asks him (the hall of the blood drive), 1 fifteen minutes later (her turn), 2 afterwards
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Blood drive.\nYour friend can\'t do needles.' : 'Don du sang.\nTa pote flippe des aiguilles.';
const FRIEND = EN ? 'YOUR FRIEND' : 'TA POTE', NURSE = EN ? 'NURSE' : 'L\'INFIRMIER';
export const LINES = [
  // frame 0: her line, already there on both floors (she holds out the flyer)
  { id: 's0', who: FRIEND, text: EN ? 'Will you come with me?' : 'Tu viens avec moi ?', a: 0, b: T.capOut, y: 900, instant: true },
  { id: 'n1', who: NURSE, text: EN ? 'Next, please!' : 'Au suivant !', a: T.call, b: 10.3, y: 900 },
];
// his answer, one per floor (speech bubbles, extra.js)
export const REPLY = { up: EN ? 'Next time.' : 'La prochaine fois.', down: EN ? 'I\'ll hold your hand.' : 'Je te tiens la main.' };
export const COUNTER = EN ? [[T.next, '15 min later'], [T.verdict, 'Afterwards']] : [[T.next, '15 min après'], [T.verdict, 'Après le don']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: .3, type: 'paper' }, { t: T.lock, type: 'lock' }, { t: T.stand, type: 'bench' },
  { t: T.leave + .1, type: 'steps' }, { t: T.sitDown, type: 'bench' },
  { t: T.getUp, type: 'bench' }, { t: T.walk, type: 'steps' }, { t: T.inChair, type: 'vinyl' }, { t: T.onStool, type: 'stool' },
  { t: 10.4, type: 'glove' }, { t: T.squeeze, type: 'beat' },
  { t: T.verdict, type: 'verdict' }, { t: T.photo, type: 'shutter' }, { t: T.reply, type: 'buzz' }, { t: 15.3, type: 'crunch' },
];
export const TXT1 = EN ? 'One friend.\nTwo afternoons.' : 'Une pote.\nDeux après-midi.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'Q_rAdk72b-k' };
// the close up of her hand squeezing his (lower floor), and her messages afterwards (both floors)
export const HANDS_IN = { a: 10.3, b: 13.4 };
export const TEXT_IN = { a: T.verdict + .15, b: T.end - .05 };
