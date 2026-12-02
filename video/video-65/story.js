// video-65 "La fête surprise" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Friday 7:30 p.m., a student flat set for a surprise party: bunting, balloons, the table laid, the cake stand empty.
// He is the one bringing the cake. His friend: "Can you go get the cake?". Upstairs he scrolls on the sofa ("On my
// way…") and doesn't move. Downstairs he locks his phone, goes out and comes back with the cake box. 8 p.m., lights
// off, Julie opens the door: upstairs the lights come on over an empty table ("Where's the cake?!" / "Uh…");
// downstairs the candles are lit, she blows them out, "I love you guys!".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 8.6, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, go: 2.4, ask: 3.25, out: 3.9, exit: 4.9, back: 6.4, box: 7.4, quit: 7.6,
  party: 8.6, door: 10.0, surprise: 10.6, verdict: 14.0, blow: 14.05, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 Friday 7:30 p.m. (the cake to fetch), 1 he goes (or not), 2 8 p.m. (she comes in), 3 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'You\'re bringing the cake.' : 'Toi, tu apportes le gâteau.';
export const LINES = [
  { id: 'p1', who: EN ? 'YOUR FRIEND' : 'TON POTE', text: EN ? 'Can you go get the cake?' : 'Tu vas chercher le gâteau ?', a: 3.25, b: 6.32, y: 900 },
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'On my way…' : 'J\'y vais…', a: 6.36, b: 8.56, y: 900 },
  { id: 'p2', who: EN ? 'YOUR FRIEND' : 'TON POTE', text: EN ? 'Where\'s the cake?!' : 'Et le gâteau ?!', a: 8.8, b: 11.4, y: 900 },
  { id: 'y2', who: EN ? 'YOU' : 'TOI', text: EN ? 'Uh…' : 'Euh…', a: 11.5, b: 14.0, y: 900 },
  { id: 'j3', who: 'JULIE', text: EN ? 'I love you guys!' : 'Je vous adore !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], 'Friday, 7:30 PM'], [JUMPS[1], '8 PM']] : [[JUMPS[0], 'Vendredi, 19:30'], [JUMPS[1], '20:00']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: T.exit, type: 'door' }, { t: T.back, type: 'door' }, { t: T.box, type: 'box' },
  { t: T.party, type: 'switch' }, { t: T.door, type: 'door' }, { t: T.surprise, type: 'surprise' },
  { t: T.verdict, type: 'verdict' }, { t: T.blow, type: 'blow' },
];
export const TXT1 = EN ? 'Same party.\nTwo surprises.' : 'Même fête.\nDeux surprises.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'Q_rAdk72b-k' };
