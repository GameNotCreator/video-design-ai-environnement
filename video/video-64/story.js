// video-64 "Le nouveau de la résidence" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// A new student has just moved into the hall of residence, his suitcase still in the shared kitchen; he can't light the
// hob: "How do I turn this on?". Upstairs he scrolls at the table ("No idea…") and the new guy gives up. Downstairs he
// locks his phone, shows him, the blue flame, the pasta. A month later at the same table: upstairs the new guy plays
// patience alone ("Want to play?" / "Later…"); downstairs they play cards, "Your turn!".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 8.6, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, go: 2.0, ask: 3.25, knob: 6.5, flame: 6.7, pasta: 7.4, quit: 7.4,
  month: 8.6, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 Sunday 6 p.m. (the hob), 1 the flame, 2 a month later (the cards), 3 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'A new guy moves in.' : 'Un nouveau à la résidence.';
export const LINES = [
  { id: 'n1', who: EN ? 'THE NEW GUY' : 'LE NOUVEAU', text: EN ? 'How do I turn this on?' : 'Ça s\'allume comment ?', a: 3.25, b: 6.25, y: 900 },
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'No idea…' : 'Aucune idée…', a: 6.3, b: 8.56, y: 900 },
  { id: 'n2', who: EN ? 'THE NEW GUY' : 'LE NOUVEAU', text: EN ? 'Want to play?' : 'Tu joues ?', a: 8.8, b: 11.4, y: 900 },
  { id: 'y2', who: EN ? 'YOU' : 'TOI', text: EN ? 'Later…' : 'Plus tard…', a: 11.5, b: 14.0, y: 900 },
  { id: 'n3', who: EN ? 'THE NEW GUY' : 'LE NOUVEAU', text: EN ? 'Your turn!' : 'À toi de jouer !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], 'Sunday, 6 PM'], [JUMPS[1], 'A month later']] : [[JUMPS[0], 'Dimanche, 18:00'], [JUMPS[1], 'Un mois après']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .15, type: 'wheels' }, { t: T.lock, type: 'lock' }, { t: T.flame, type: 'gas' }, { t: T.pasta, type: 'pasta' },
  { t: T.month, type: 'shuffle' }, { t: 14.3, type: 'slap' }, { t: T.verdict, type: 'verdict' },
];
export const TXT1 = EN ? 'Same dorm.\nTwo neighbors.' : 'Même résidence.\nDeux voisins.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'kn5HyDC8q7c' };
