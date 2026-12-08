// video-89 "La lettre au Père Noël" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// December, the family living room in the evening (the tree lit on the left, the sofa on the right, a coffee table): his
// little sister Lou, six, holds out a sheet and a pencil: "Tu m'aides ? Je sais pas écrire trottinette.". Upstairs he keeps
// scrolling ("Attends, deux secondes…"): she sits at the end of the sofa and writes alone; the card says 0 words spelled
// right. Downstairs he locks his phone, she sits beside him and he spells it with her ("Tro-tti-nette !"): 4, 9, 14 words.
// Christmas morning, the same room in daylight, presents under the tree. Upstairs the letter is still on the coffee table,
// never sent: "Il a pas répondu ?", then "Il a pas eu ma lettre…" and she sits alone by the tree while he scrolls.
// Downstairs an envelope hangs on the tree: "Une lettre pour moi !", she reads it, "Il m'a répondu !", runs to him; he
// wrote it himself (a wink).
export const DUR = 24.4;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the jump: Christmas morning, on the first big hit of the track (film 7.70 = track 24.5 s); its next hits, one bar apart,
// on her reading (10.45), the answer (12.95) and his wink (15.45)
export const JUMPS = [7.7];
export const T = {
  capOut: 4.35, lock: .8, lockEnd: 3.15, down: 1.0, sit: 1.3, write: 1.9, rep: 4.4, repEnd: 7.4, turn: 5.3, again2: 5.6, again3: 6.7,
  next: 7.7, um: 8.3, umEnd: 11.15, take: 9.0, open: 9.6, read: 10.45, look: 11.3,
  verdict: 12.95, verdictEnd: 16.9, run: 13.35, wink: 15.45, spin: 16.0, end: 17.1,
  txt: 17.3, txt2: 18.3, txtOut: 21.1, card: 21.1, logo: 21.15, line: 21.25, plat: 21.45,
};
// phase: 0 the evening in December (the letter), 1 Christmas morning
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'She\'s six.\nHer letter to Santa.' : 'Elle a 6 ans.\nSa lettre au Père Noël.';
export const LINES = [
  // frame 0: she stands in front of him with the sheet and the pencil, already asking, on both floors
  { id: 's0', who: 'LOU', text: EN ? 'Help me? I can\'t spell scooter.' : 'Tu m\'aides ? Je sais pas écrire trottinette.', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer (upstairs still on his phone, downstairs spelling with her); Christmas morning: her, then her again
export const REPLY = {
  up: EN ? 'Hang on, two secs…' : 'Attends, deux secondes…', down: EN ? 'Scoo-ter!' : 'Tro-tti-nette !',
  um: EN ? 'Did he write back?' : 'Il a pas répondu ?', res: EN ? 'A letter for me!' : 'Une lettre pour moi !',
  fail: EN ? 'He never got my letter…' : 'Il a pas eu ma lettre…', pass: EN ? 'He wrote back!' : 'Il m\'a répondu !',
};
// the card: how many words of her letter are spelled right (upstairs 0, downstairs 4, 9, 14)
export const WORDS = { name: EN ? 'Words spelled right' : 'Mots bien écrits', n: k => `${k}` };
export const COUNTER = EN ? [[T.next, 'Christmas morning'], [T.verdict, 'The answer']] : [[T.next, 'Le matin de Noël'], [T.verdict, 'La réponse']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.down, type: 'pocket' }, { t: T.sit, type: 'sofa' },
  { t: T.write, type: 'pencil' }, { t: T.turn, type: 'steps' }, { t: T.again2, type: 'pencil' }, { t: T.again3, type: 'pencil' },
  { t: T.next, type: 'hit' }, { t: T.um, type: 'steps' }, { t: T.take, type: 'paper' }, { t: T.open, type: 'paper' },
  { t: T.verdict, type: 'verdict' }, { t: T.run, type: 'steps' }, { t: T.wink, type: 'chime' }, { t: T.spin, type: 'laugh' },
];
export const TXT1 = EN ? 'One letter.\nTwo Christmases.' : 'Une lettre.\nDeux Noëls.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'A9hzqHsocEA' };
