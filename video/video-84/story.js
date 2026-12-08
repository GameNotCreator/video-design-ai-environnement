// video-84 "Le mémoire" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// March, his room at night: his thesis is on page 1, the defence is in June. His mother at the door: "Je serai au
// premier rang !". Upstairs he keeps scrolling ("Ouais ouais…"), the document stays on page 1 and the laptop goes to
// sleep. Downstairs he locks his phone, puts it face down and writes ("Tu vas être fière !"): the pages pile up.
// June, the defence: the jury behind its table, his mother in the front row. Upstairs the slide is blank ("Euh…"), the
// jury stares, the president: "On se revoit en septembre…", his mother looks away. Downstairs the slide is full ("Voici
// mes résultats."), the jury takes notes: "Félicitations du jury !", the jury applauds, his mother stands up and claps.
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the jump: June, on the first hit of the track (film 7.70 = track 19.0 s); its rise (track 25.0 s) on the verdict
export const JUMPS = [7.7];
export const T = {
  capOut: 4.35, lock: .8, lockEnd: 3.15, down: 1.0, type: 1.3, rep: 4.4, repEnd: 7.1, momGo: 5.7, momOut: 6.75, sleep: 6.2, pages: 7.5,
  next: 7.7, um: 8.4, umEnd: 11.25, point: 9.3, pointEnd: 10.9, stare: 9.4, notes: 9.0, slide2: 11.5, sad: 12.4,
  verdict: 13.7, verdictEnd: 16.8, clap: 14.1, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35,
};
// phase: 0 March (the writing months), 1 June (the defence)
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Page 1 of your thesis.\nDefense in 3 months.' : 'Mémoire : page 1.\nSoutenance en juin.';
export const LINES = [
  // frame 0: his mother at the door, already there on both floors
  { id: 's0', who: EN ? 'MOM' : 'MAMAN', text: EN ? 'I\'ll be in the front row!' : 'Je serai au premier rang !', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer (upstairs still on his phone, downstairs phone locked); in June: his first words, then the jury president
export const REPLY = {
  up: EN ? 'Yeah, yeah…' : 'Ouais ouais…', down: EN ? 'You\'ll be proud!' : 'Tu vas être fière !',
  um: EN ? 'Uhm…' : 'Euh…', res: EN ? 'Here are my results.' : 'Voici mes résultats.',
  fail: EN ? 'Let\'s stop there…' : 'On se revoit en septembre…', pass: EN ? 'Congratulations!' : 'Félicitations du jury !',
};
// the document on his laptop: the page he is on (upstairs page 1 all spring, downstairs up to 64)
export const DOC = { name: EN ? 'Thesis' : 'Mémoire', page: EN ? 'Page' : 'Page', max: 64 };
export const COUNTER = EN ? [[T.next, 'June, the defense'], [T.verdict, 'The verdict']] : [[T.next, 'Juin, la soutenance'], [T.verdict, 'Le verdict']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.down, type: 'tap' }, { t: T.type, type: 'keys' },
  { t: T.momGo, type: 'steps' }, { t: T.momOut, type: 'door' }, { t: T.sleep, type: 'sleep' },
  { t: T.next, type: 'hit' }, { t: 8.1, type: 'remote' }, { t: T.notes, type: 'pen' }, { t: T.slide2, type: 'remote' }, { t: 12.2, type: 'pen' },
  { t: T.verdict, type: 'verdict' }, { t: T.clap, type: 'applause' }, { t: T.clap + .1, type: 'chair' },
];
export const TXT1 = EN ? 'One thesis.\nTwo defenses.' : 'Un mémoire.\nDeux soutenances.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '4JZ-o3iAJv4' };
