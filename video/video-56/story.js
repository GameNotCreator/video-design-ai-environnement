// video-56 "La lettre de motivation" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// The master's application is due on Friday, twice, one floor above the other. Downstairs he locks his phone and writes
// his cover letter all week (notes pile up on the wall), sends it on Friday. Upstairs he scrolls on his bed and types a
// rushed letter on Friday night. Three weeks later his mother comes in: "So, that master's?". Upstairs: "Rejected…", she
// leaves him alone. Downstairs: "I got the interview!".
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 4.6, 6.2, 7.8, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, work: 2.0, sent: 6.7, mum: 7.8, reply: 11.1, leave: 14.6, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 Tuesday, 1 Wednesday, 2 Thursday, 3 Friday (sent), 4 three weeks later (the reply), 5 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Application due Friday.' : 'Master : dossier vendredi.';
export const LINES = [
  { id: 'm1', who: EN ? 'MOM' : 'MAMAN', text: EN ? 'So, that master\'s?' : 'Alors, ce master ?', a: 8.2, b: 11.0, y: 900 },
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'Rejected…' : 'Refusé…', a: 11.1, b: 13.9, y: 900 },
  { id: 'y2', who: EN ? 'YOU' : 'TOI', text: EN ? 'I got the interview!' : 'J\'ai l\'entretien !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], 'Wednesday'], [JUMPS[1], 'Thursday'], [JUMPS[2], 'Friday'], [JUMPS[3], '3 weeks later']]
  : [[JUMPS[0], 'Mercredi'], [JUMPS[1], 'Jeudi'], [JUMPS[2], 'Vendredi'], [JUMPS[3], '3 semaines après']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: T.work, type: 'keys' }, { t: JUMPS[0], type: 'keys' }, { t: JUMPS[2], type: 'keysfast' }, { t: T.sent, type: 'sent' },
  { t: T.mum, type: 'door' }, { t: T.reply, type: 'paper' }, { t: T.verdict, type: 'verdict' }, { t: T.leave, type: 'door' },
];
export const TXT1 = EN ? 'Same application.\nTwo answers.' : 'Même dossier.\nDeux réponses.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'Q_rAdk72b-k' };
