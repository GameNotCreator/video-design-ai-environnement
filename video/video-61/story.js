// video-61 "La rando avec papa" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// Tomorrow: hiking with Dad, twice, one floor above the other. Saturday night downstairs he locks his phone and goes to
// sleep; upstairs he scrolls. Sunday 7 a.m. his father comes in with his backpack: "Ready to go?". Upstairs: "Go without
// me…", his father leaves alone. Downstairs they leave together. At the summit: upstairs his father alone takes a photo
// of the view ("He would've loved it…"); downstairs they take a selfie together ("Say cheese!").
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 8.8, 14.0];
export const T = {
  capOut: 3.2, lock: .8, lockEnd: 3.0, down: 1.6, bed: 2.2, dadIn: 3.0, up: 3.6, pack: 5.0, out: 6.6, dadOut: 7.2,
  summit: 8.8, photo: 10.6, selfie: 13.4, verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 Saturday night, 1 Sunday 7 a.m. (his father at the door), 2 the summit, 3 the verdict
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Tomorrow: hiking with Dad.' : 'Demain : rando avec papa.';
export const LINES = [
  { id: 'd1', who: EN ? 'DAD' : 'PAPA', text: EN ? 'Ready to go?' : 'On y va ?', a: 3.3, b: 5.9, y: 900 },
  { id: 'y1', who: EN ? 'YOU' : 'TOI', text: EN ? 'Go without me…' : 'Vas-y sans moi…', a: 6.0, b: 8.6, y: 900 },
  { id: 'd2', who: EN ? 'DAD' : 'PAPA', text: EN ? 'He would\'ve loved it…' : 'Il aurait adoré…', a: 9.2, b: 12.0, y: 900 },
  { id: 'd3', who: EN ? 'DAD' : 'PAPA', text: EN ? 'Say cheese!' : 'Souris !', a: 14.2, b: 16.9, y: 900 },
];
export const COUNTER = EN ? [[JUMPS[0], 'Sunday, 7 AM'], [JUMPS[1], 'At the summit']] : [[JUMPS[0], 'Dimanche, 7:00'], [JUMPS[1], 'Au sommet']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: T.lock, type: 'lock' }, { t: T.dadIn, type: 'door' }, { t: T.out, type: 'door' }, { t: T.summit, type: 'wind' },
  { t: T.photo, type: 'shutter' }, { t: T.verdict, type: 'verdict' }, { t: T.verdict, type: 'shutter' },
];
export const TXT1 = EN ? 'Same hike.\nTwo photos.' : 'Même rando.\nDeux photos.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'BYGz4ttihm8' };
