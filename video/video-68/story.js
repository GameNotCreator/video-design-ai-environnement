// video-68 "La sœur qui déménage" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Saturday 10 a.m., his big sister's bedroom in the family house: she moves out, twelve boxes stacked by the door.
// Upstairs he scrolls on her bed ("Coming…") and she carries the boxes one by one, alone, until she sits down,
// worn out, with half the pile still there. Downstairs he locks his phone and they carry the boxes together: the room is
// empty by 11:30, high five. A year later, her housewarming in her new flat: upstairs her friend takes the photo of her
// alone on the sofa ("My brother? Always on his phone."); downstairs he is in the photo, and she puts a pillow on the
// sofa for him: "You're sleeping over tonight!".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 6.2, 8.6, 14.0];
export const T = {
  capOut: 3.2, tape: .35, lock: .8, stand: 1.6, go: 2.0, lockEnd: 3.0, ask: 3.25, lift: 4.0, exit1: 5.0, h30: 6.2, exit2: 7.0,
  party: 8.6, pop: 8.9, flash: 11.8, verdict: 14.0, pillow: 14.5, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 10:00 (she tapes the last box), 1 10:05 (the first trips), 2 11:30, 3 a year later (her housewarming), 4 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Your sister has 12 boxes.\nHelp her?' : 'Ta sœur a 12 cartons.\nTu l\'aides ?';
const SIS = EN ? 'YOUR SISTER' : 'TA SŒUR', YOU = EN ? 'YOU' : 'TOI';
export const LINES = [
  { id: 's1', who: SIS, text: EN ? 'Can you help me?' : 'Tu m\'aides ?', a: T.ask, b: 6.32, y: 900 },
  { id: 'y1', who: YOU, text: EN ? 'Coming…' : 'J\'arrive…', a: 6.36, b: 8.56, y: 900 },
  { id: 's2', who: SIS, text: EN ? 'My brother? Always on his phone.' : 'Mon frère ? Toujours sur son tel.', a: 8.8, b: 11.6, y: 900 },
  { id: 's3', who: SIS, text: EN ? 'You\'re sleeping over tonight!' : 'Tu dors ici ce soir !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], 'Saturday 10:05 AM'], [JUMPS[1], '11:30 AM'], [JUMPS[2], 'A year later']]
  : [[JUMPS[0], 'Samedi, 10:05'], [JUMPS[1], '11:30'], [JUMPS[2], 'Un an après']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: T.tape, type: 'tape' }, { t: T.lock, type: 'lock' }, { t: T.lift, type: 'lift' }, { t: T.exit1, type: 'steps' },
  { t: T.exit2, type: 'steps' }, { t: 8.0, type: 'slap' }, { t: T.pop, type: 'pop' }, { t: T.flash, type: 'flash' },
  { t: T.verdict, type: 'verdict' }, { t: T.pillow, type: 'pillow' },
];
export const TXT1 = EN ? 'Same sister.\nTwo housewarmings.' : 'Même sœur.\nDeux crémaillères.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'BYGz4ttihm8' };
