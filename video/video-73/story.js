// video-73 "La patinoire" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Sunday 3 p.m., the Christmas ice rink: his little brother (7) sits next to him on the bench, skates on, waiting for
// the skating lesson he was promised: "Will you teach me?". Upstairs he answers "Two minutes…" without looking up from
// his phone; his brother goes onto the ice alone and falls; an hour later he takes his skates off: "Can we go home?".
// Downstairs he locks his phone, takes his brother's hands and skates backwards in front of him; an hour later his
// brother skates a lap on his own and waves: "Look, all by myself!".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [8.6, 14.0];
export const T = {
  capOut: 4.1, lock: .8, lockEnd: 3.0, stand: 1.4, hands: 1.7, ice: 2.2, alone: 5.2, fall: 6.7,
  hour: 8.6, lap: 9.0, clap: 12.2, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 Sunday 3 p.m., 1 an hour later, 2 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Your little brother, 7, waits.\nYou promised.' : 'Ton petit frère, 7 ans, t\'attend.\nTu lui as promis.';
const BRO = EN ? 'YOUR LITTLE BROTHER' : 'TON PETIT FRÈRE', YOU = EN ? 'YOU' : 'TOI';
export const LINES = [
  // frame 0: his question, already there on both floors (he sits on the bench in his skates)
  { id: 'b0', who: BRO, text: EN ? 'Will you teach me?' : 'Tu m\'apprends ?', a: 0, b: 3.2, y: 900, instant: true },
  { id: 'y1', who: YOU, text: EN ? 'Two minutes…' : 'Deux minutes…', a: 4.3, b: 7.0, y: 900 },
  { id: 'b1', who: BRO, text: EN ? 'Can we go home?' : 'On peut rentrer ?', a: 9.4, b: 12.4, y: 900 },
  { id: 'v1', who: BRO, text: EN ? 'Look, all by myself!' : 'Regarde, tout seul !', a: 13.9, b: 16.97, y: 900 },
];
export const COUNTER = EN ? [[T.capOut, 'Sunday 3:00 PM'], [T.hour, 'An hour later']] : [[T.capOut, 'Dimanche, 15:00'], [T.hour, 'Une heure après']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'rink' }, { t: T.lock, type: 'lock' }, { t: T.hands, type: 'steps' }, { t: 2.6, type: 'skate' }, { t: 3.9, type: 'skate' },
  { t: 5.3, type: 'skate' }, { t: 6.0, type: 'skate' }, { t: T.fall, type: 'fall' }, { t: 7.4, type: 'skate' },
  { t: T.hour + .05, type: 'hour' }, { t: 9.3, type: 'skate' }, { t: 10.4, type: 'skate' }, { t: 11.5, type: 'skate' },
  { t: T.clap, type: 'clap' }, { t: 13.2, type: 'skate' }, { t: T.verdict, type: 'verdict' }, { t: 14.4, type: 'cheer' },
];
export const TXT1 = EN ? 'Same rink.\nTwo Sundays.' : 'Même patinoire.\nDeux dimanches.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '01qStKYB7ts' };
