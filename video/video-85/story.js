// video-85 "L'oral d'éloquence" (FR, EN with ?lang=en), series "Deux trajectoires": timeline, single source of truth.
// The eve, his room at night: his friend Inès is in the final of the faculty eloquence contest tomorrow. "Tu m'écoutes
// une fois ?". Upstairs he keeps scrolling ("Ouais, c'était bien…" without looking up): she turns to the mirror and
// rehearses alone; the card says he listened 0 times. Downstairs he locks his phone and listens, shows her where to
// breathe ("Respire ici."), and she goes again: 1, 2, 3 times.
// The next day, the final, on stage: the lectern, the jury, him in the audience. Upstairs she freezes ("Euh…"), the jury
// stares, "Merci… Au suivant.", she turns away; he is still on his phone. Downstairs: "Mesdames, messieurs…", the jury
// takes notes, "Premier prix : Inès !", everybody applauds, he stands up and claps, she points at him in the audience.
export const DUR = 23.6;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
// the jump: the final, on the first big hit of the track (film 7.70 = track 24.5 s); the next bars (every 2.5 s) carry
// her second state (10.45), the verdict (12.95) and her pointing at him (15.45)
export const JUMPS = [7.7];
export const T = {
  capOut: 4.35, lock: .8, lockEnd: 3.15, down: 1.0, go: 1.3, rep: 4.4, repEnd: 7.1, breath: 5.0, turn: 5.3, again2: 5.6, again3: 6.7,
  next: 7.7, mic: 7.95, um: 8.3, umEnd: 11.15, notes: 8.9, stare: 9.0, beat2: 10.45,
  verdict: 12.95, verdictEnd: 16.2, clap: 13.35, sad: 13.45, point: 15.45, end: 16.4,
  txt: 16.6, txt2: 17.6, txtOut: 20.4, card: 20.4, logo: 20.45, line: 20.55, plat: 20.75,
};
// phase: 0 the eve (the rehearsal), 1 the final
export const phaseAt = t => { let p = 0; JUMPS.forEach((j, i) => { if (t >= j) p = i + 1; }); return p; };
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Speech final tomorrow.\nYou\'re her only listener.' : 'Finale d\'éloquence demain.\nSon seul public : toi.';
export const LINES = [
  // frame 0: she stands in front of him with her speech, already asking, on both floors
  { id: 's0', who: 'INÈS', text: EN ? 'Will you listen once?' : 'Tu m\'écoutes une fois ?', a: 0, b: T.capOut, y: 900, instant: true },
];
// his answer (upstairs still on his phone, downstairs phone locked); at the final: her first words, then the jury president
export const REPLY = {
  up: EN ? 'Yeah, it was good…' : 'Ouais, c\'était bien…', down: EN ? 'Breathe here.' : 'Respire ici.',
  um: EN ? 'Uhm…' : 'Euh…', res: EN ? 'Ladies and gentlemen…' : 'Mesdames, messieurs…',
  fail: EN ? 'Thank you… Next.' : 'Merci… Au suivant.', pass: EN ? 'First prize: Ines!' : 'Premier prix : Inès !',
};
// the card: how many times he listened to her speech (upstairs 0, downstairs 1, 2, 3)
export const HEARD = { name: EN ? 'He listened' : 'Il a écouté', n: k => EN ? `${k} time${k === 1 ? '' : 's'}` : `${k} fois` };
export const COUNTER = EN ? [[T.next, 'The final'], [T.verdict, 'The verdict']] : [[T.next, 'La finale'], [T.verdict, 'Le verdict']];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [
  { t: .05, type: 'room' }, { t: T.lock, type: 'lock' }, { t: T.down, type: 'pocket' }, { t: T.go, type: 'pages' },
  { t: T.breath, type: 'breath' }, { t: T.turn, type: 'steps' }, { t: T.again2, type: 'pages' }, { t: T.again3, type: 'pages' },
  { t: T.next, type: 'hit' }, { t: T.mic, type: 'mic' }, { t: T.notes, type: 'pen' }, { t: 11.3, type: 'pen' },
  { t: T.verdict, type: 'verdict' }, { t: T.clap, type: 'applause' }, { t: T.clap + .15, type: 'chair' },
];
export const TXT1 = EN ? 'One speech.\nTwo finals.' : 'Un discours.\nDeux finales.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: 'A9hzqHsocEA' };
