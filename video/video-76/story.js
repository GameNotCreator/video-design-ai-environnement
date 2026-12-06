// video-76 "Le télescope" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Christmas holidays, Monday 9 p.m., the family living room: his little cousin (9) got a telescope for Christmas; it
// stands by the window and he asks "Can we look at the Moon?". Upstairs he answers "Later…" without looking up; the
// cousin waits, then falls asleep on the sofa, the cap still on the telescope. Downstairs he locks his phone, they
// switch the lamp off and carry the telescope out. 10:30 p.m.: upstairs the living room in the dark, the cousin asleep;
// downstairs the snowy garden under the Moon: the Moon in the eyepiece, then Saturn and its rings. Christmas Eve: the
// cousin shows the family his holiday drawing: upstairs a blank page; downstairs Saturn: "I saw Saturn!".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [8.0, 14.0];
export const T = {
  capOut: 4.9, lock: .8, lockEnd: 3.0, stand: 1.5, walk: 1.7, walkEnd: 2.5, cap: 3.2, dark: 3.9, out: 5.4, outEnd: 6.9,
  wait: 5.6, sit: 6.3, sleep: 7.0,
  show: 8.0, look: 8.5, moon: 9.0, swing: 10.5, saturn: 11.0, wow: 11.15, bubOut: 13.95, insetOut: 13.95, treeOff: 12.4,
  verdict: 14.0, end: 17.0, txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
T.draw = 14.15;   // the holiday drawing (T.card is the end card)
// phase: 0 Monday evening, 1 the same night (the garden), 2 Christmas Eve (the verdict)
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Your cousin, 9,\ngot a telescope.' : 'Ton cousin, 9 ans,\na un télescope.';
const KID = 'COUSIN', YOU = EN ? 'YOU' : 'TOI';
export const LINES = [
  // frame 0: his question, already there on both floors (the telescope beside him)
  { id: 's0', who: KID, text: EN ? 'Can we look at the Moon?' : 'On regarde la Lune ?', a: 0, b: 3.2, y: 900, instant: true },
  { id: 'y1', who: YOU, text: EN ? 'Later…' : 'Plus tard…', a: 4.5, b: 7.2, y: 900 },
  { id: 'v1', who: KID, text: EN ? 'I saw Saturn!' : 'J\'ai vu Saturne !', a: 13.9, b: 16.97, y: 900 },
];
export const WOW = EN ? 'It has rings!' : 'Elle a des anneaux !';
export const DRAW_T = EN ? 'MY HOLIDAYS' : 'MES VACANCES', SATURN_T = EN ? 'Saturn' : 'Saturne';
export const COUNTER = EN ? [[T.capOut, 'Monday 9:00 PM'], [T.show, 'Monday 10:30 PM'], [T.verdict, 'Christmas Eve']]
  : [[T.capOut, 'Lundi, 21:00'], [T.show, 'Lundi, 22:30'], [T.verdict, 'Réveillon']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.walk, type: 'steps' }, { t: T.cap, type: 'cap' }, { t: T.dark, type: 'switch' },
  { t: T.out, type: 'steps' }, { t: T.out + .7, type: 'steps' }, { t: T.sleep, type: 'sleep' },
  { t: T.show + .02, type: 'garden' }, { t: T.look, type: 'snow' }, { t: T.moon, type: 'focus' }, { t: T.swing, type: 'swing' }, { t: T.saturn, type: 'saturn' },
  { t: T.treeOff, type: 'switch' }, { t: T.verdict, type: 'verdict' }, { t: T.draw, type: 'paper' }, { t: 14.4, type: 'applause' }, { t: 14.2, type: 'bells' },
];
export const TXT1 = EN ? 'Same telescope.\nTwo skies.' : 'Même télescope.\nDeux ciels.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'A9hzqHsocEA' };
// the eyepiece view (lower floor): the Moon, then Saturn
export const INSET = { a: T.moon, b: T.insetOut };
// the holiday drawing, per floor (upstairs a blank page, downstairs Saturn)
export const DRAW = [T.draw, T.end - .05];
