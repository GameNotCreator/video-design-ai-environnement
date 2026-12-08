// video-86 "Le chat de la coloc" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Their flat, the living room, one evening: his flatmate Chloé leaves for three days at her parents' and asks him to
// look after her cat, Moka: "Tu joues un peu avec Moka ?". Upstairs he keeps scrolling ("Ouais, t'inquiète…"); downstairs
// he locks his phone ("Promis !"). She leaves. Day 1: upstairs Moka waits by him, he scrolls; downstairs he plays with
// it, a feather on a stick. Day 2: upstairs the bowl is empty, Moka meows; downstairs he fills the bowl and Moka eats.
// Day 3: upstairs Moka sleeps alone in its basket, its back to him; downstairs Moka sleeps on his lap.
// She comes back with a cake: upstairs "Sa gamelle est vide ?!"; downstairs "Ma mère t'a fait un gâteau !".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the days are cut every 2 s; her return falls on the track's drop (film 13.0 = track 17.0 s)
export const JUMPS = [7.0, 9.0, 11.0, 13.0];
export const T = {
  capOut: 4.15, lock: .8, lockEnd: 3.15, down: 1.0, rep: 4.2, repEnd: 6.9, wave: 5.2, leave: 5.6, gone: 6.3, shut: 6.45,
  next: 7.0, day2: 9.0, fill: 9.4, meow: 9.15, meowEnd: 11.35, day3: 11.0, away: 11.4,
  ret: 13.0, open: 12.85, inside: 13.55, closed: 13.75, say: 13.6, sayEnd: 16.9, give: 14.95, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 the evening she leaves, 1 day 1, 2 day 2, 3 day 3, 4 her return
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'She\'s gone 3 days.\nYou\'re watching her cat.' : 'Elle part 3 jours.\nTu gardes son chat.';
export const LINES = [
  // frame 0: she stands by the door with her bag, the cat at her feet, already asking, on both floors
  { id: 's0', who: 'CHLOÉ', text: EN ? 'Will you play with Moka a bit?' : 'Tu joues un peu avec Moka ?', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer (upstairs still on his phone, downstairs phone locked); the cat on day 2 upstairs; her, back home
export const REPLY = {
  up: EN ? 'Yeah, don\'t worry…' : 'Ouais, t\'inquiète…', down: EN ? 'Promise!' : 'Promis !',
  meow: EN ? 'Meow…' : 'Miaou…',
  fail: EN ? 'His bowl is empty?!' : 'Sa gamelle est vide ?!', pass: EN ? 'My mom made you a cake!' : 'Ma mère t\'a fait un gâteau !',
};
// the card: the cat's bowl (full on day 1; day 2 empty upstairs, refilled downstairs)
export const BOWL = { name: EN ? 'Bowl' : 'Gamelle', full: EN ? 'Full' : 'Pleine', empty: EN ? 'Empty' : 'Vide' };
export const COUNTER = EN ? [[T.next, 'Day 1'], [T.day2, 'Day 2'], [T.day3, 'Day 3'], [T.ret, 'She\'s back']] : [[T.next, 'Jour 1'], [T.day2, 'Jour 2'], [T.day3, 'Jour 3'], [T.ret, 'Le retour']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.down, type: 'tap' }, { t: T.leave, type: 'steps' }, { t: T.shut, type: 'door' },
  { t: T.next, type: 'day' }, { t: 7.5, type: 'feather' }, { t: T.day2, type: 'day' }, { t: T.fill, type: 'kibble' }, { t: T.meow, type: 'meow' },
  { t: T.day3, type: 'day' }, { t: 11.6, type: 'purr' }, { t: T.open, type: 'open' }, { t: T.ret, type: 'hit' }, { t: T.closed, type: 'door' },
  { t: T.give, type: 'box' },
];
export const TXT1 = EN ? 'One cat.\nTwo homecomings.' : 'Un chat.\nDeux retours.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'kn5HyDC8q7c' };
