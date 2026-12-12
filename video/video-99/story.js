// video-99 « Le peintre au milieu » — format B (client, 12/12: alternate with more original videos that copy a reference
// reel). Reference: Instagram reel DgsqsdkzCQX (court painters). The film runs on the reel's own soundtrack (its voice
// and its music, as the client chose for video-98 v3), so every time below is where the reel says it (Whisper word times).
export const EN = true;

// the reel's words, start and end (seconds), measured on its audio
const W = [[0, .26, 'why'], [.26, .4, 'do'], [.4, .72, 'court'], [.72, 1.12, 'painters'], [1.12, 1.56, 'never'], [1.56, 1.8, 'get'],
  [1.8, 2.06, 'trapped'], [2.06, 2.34, 'in the'], [2.34, 2.6, 'middle?'], [2.84, 3.1, 'watching'], [3.1, 3.38, 'them,'],
  [3.62, 3.8, 'it'], [3.8, 3.98, 'looks'], [3.98, 4.58, 'impossible.'], [4.8, 4.88, 'they'], [4.88, 5.22, 'stand'],
  [5.22, 5.44, 'in'], [5.44, 5.68, 'one'], [5.68, 6.06, 'spot,'],
  [6.2, 6.42, 'JUST'], [6.42, 6.64, 'LIKE'], [6.64, 6.88, 'YOU.'],
  [14.86, 15.36, 'REMEMBER,'], [16.0, 16.32, "IT'S"], [16.32, 16.46, 'NOT'], [16.46, 17.0, 'A RISK'], [17.0, 17.26, 'IF'],
  [17.26, 17.42, "YOU'RE"], [17.42, 17.68, 'RISKING'], [17.68, 18.16, 'THE LIFE'], [18.16, 18.36, 'YOU'],
  [18.36, 19.24, "DIDN'T WANT."], [19.62, 20.16, 'NOW MOVE.']];
// « Scared to take the risk, so you stay on the same spot »: lines that stack on black, as in the reel
export const STACK = [[7.12, 'SCARED TO'], [7.64, 'TAKE THE RISK,'], [8.66, 'SO YOU STAY'], [9.28, 'ON THE'], [9.7, 'SAME SPOT.']];
export const STACK_OUT = [12.2, 12.5];

// the shots, cut where the reel cuts (measured: 2.80, 4.57, 5.87, the desk fades in at 10.2–10.55 and out at 21.0–21.3)
export const SHOTS = [
  { id: 'red', a: 0, b: 2.8 },        // a painter on a shrinking green island, red paint all around
  { id: 'teal', a: 2.8, b: 4.57 },    // teal paint everywhere, a bare island, a long pole
  { id: 'yellow', a: 4.57, b: 5.87 }, // yellow paint, he stands on a board
  { id: 'black', a: 5.87, b: 10.2 },  // black: « just like you », then the lines stack
  { id: 'desk', a: 10.2, b: 21.3 },   // overhead, night: you at your desk, on your phone; « now move »: the phone locks
  { id: 'hold', a: 21.3, b: 99 },     // black, « NOW MOVE » held
];
export const shotAt = t => SHOTS.find(S => t < S.b);
export const NOW = 19.62, MOVE = 19.8;

// the end card holds until its call to action can be read (readcheck: 2.23 s for « Download now »)
const card = 22.2;
export const T = { card, logo: card + .25, end: card + 2.8 };
export const DUR = +T.end.toFixed(2);

// one word (or two) at a time, as in the reel; each holds until the next one, or .6 s past its end in a pause
export const WORDS = W.map(([a, b, w], k) => {
  const next = k + 1 < W.length ? W[k + 1][0] : 99;
  let end = Math.min(next, b + .6);
  if (w === 'YOU.') end = STACK[0][0];        // « you. » until the stack starts
  if (w === 'NOW MOVE.') end = card - .3;     // held through the black, as in the reel
  return { a, b, end, w, centre: a >= 5.87 && a < 7.12 };
});

// sounds (read by mix.py through events.json): the reel's soundtrack is laid as is; we add the padlock and the end chime
export const EVENTS = [
  { t: NOW + .04, type: 'lock' }, { t: MOVE + .35, type: 'set' }, { t: 20.55, type: 'type' },
  { t: T.card, type: 'card' }, { t: T.logo, type: 'end' },
];
