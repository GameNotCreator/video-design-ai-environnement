// video-78 "La recette de maman" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// The night before he moves out to his student residence, his mother holds out the wooden spoon: "Tu regardes comment
// je fais ?". Upstairs he scrolls on his stool and she makes the gratin alone; downstairs he locks his phone, comes to
// her side, takes the spoon and writes the recipe down ("Le secret, c'est l'ail."). A month later, in his residence
// kitchen, his flatmate walks in: "Ça sent quoi ?". Upstairs: plain pasta and ketchup, the flatmate turns away and he
// eats alone. Downstairs: the gratin out of the oven, two flatmates at the table. Then a text from his mother: upstairs
// "Et le gratin ?" on his screen, alone; downstairs he sends her the photo of the table and she answers "Ma recette !".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [7.7, 14.0];
export const T = {
  capOut: 4.4, lock: .8, lockEnd: 3.0, stand: 1.4, go: 1.6, side: 2.6, spoon: 2.75, giveUp: 2.9,
  secret: 4.6, write: 5.0, writeEnd: 7.2,
  month: 7.7, carry: 8.5, put: 9.2, sit: 9.6, mate: 8.4, mateIn: 9.4, smell: 9.7, turn: 11.3, mateOut: 12.5,
  verdict: 14.0, photo: 14.3, reply: 14.55, end: 17.0, txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 the night before he leaves (his mother's kitchen), 1 a month later (his residence), 2 the text from his mother
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Mom\'s showing you her recipe.\nTonight only.' : 'Dernier soir.\nTa mère t\'apprend sa recette.';
const MOM = EN ? 'YOUR MOM' : 'TA MÈRE', MATE = EN ? 'FLATMATE' : 'TA COLOC';
export const LINES = [
  // frame 0: her line, already there on both floors (she holds out the wooden spoon)
  { id: 's0', who: MOM, text: EN ? 'Will you watch how I do it?' : 'Tu regardes comment je fais ?', a: 0, b: 4.4, y: 900, instant: true },
  { id: 'c1', who: MOM, text: EN ? 'The secret is garlic.' : 'Le secret, c\'est l\'ail.', a: T.secret, b: 7.55, y: 900 },
  { id: 'v1', who: MATE, text: EN ? 'What\'s that smell?' : 'Ça sent quoi ?', a: T.smell, b: 12.8, y: 900 },
];
export const COUNTER = EN ? [[T.capOut, 'Saturday, 7 PM'], [T.month, 'A month later'], [T.verdict, 'A text from Mom']]
  : [[T.capOut, 'Samedi, 19:00'], [T.month, 'Un mois après'], [T.verdict, 'Un SMS de maman']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: .3, type: 'knife' }, { t: T.lock, type: 'lock' }, { t: T.stand, type: 'stool' }, { t: T.go, type: 'steps' },
  { t: T.spoon, type: 'spoon' }, { t: 3.4, type: 'knife' }, { t: T.write + .15, type: 'pen' }, { t: 6.2, type: 'pen' },
  { t: T.month, type: 'oven' }, { t: T.mate, type: 'door' }, { t: T.mate + .2, type: 'steps' }, { t: T.carry, type: 'steps' }, { t: T.put, type: 'dish' },
  { t: 11.6, type: 'chair' }, { t: T.turn + .1, type: 'steps' }, { t: 12.3, type: 'plates' },
  { t: T.verdict, type: 'verdict' }, { t: T.photo, type: 'shutter' }, { t: T.reply, type: 'buzz' },
];
export const TXT1 = EN ? 'One evening.\nTwo dinners.' : 'Un soir.\nDeux dîners.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'kn5HyDC8q7c' };
// the recipe he writes down (lower floor, close up), and the phone cards for her text (both floors)
export const NOTE_IN = { a: 4.9, b: 7.55, pen: [5.2, 7.0] };
export const TEXT_IN = { a: T.photo - .05, b: T.end - .05 };
