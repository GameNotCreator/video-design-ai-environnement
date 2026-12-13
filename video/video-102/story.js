// video-102 « L'abeille » — format B (client, 12/12: alternate with more original videos that copy a reference reel).
// Reference: Instagram reel Dg3V7VHTgos, sent by the client on 13/12 (an ad for another study app; its brand is never
// shown or named here). The film runs on the reel's own soundtrack (its voice and its song), so every time below is where
// the reel says it (Whisper word times) or cuts (measured: 1.77, 5.13, 10.23, 10.83, 11.23, 12.9, 15.43, 15.83, 16.43,
// 18.1, 21.17, 22.17, 23.17, 23.8, 27.2, 28.4, 29.1, 32.23, 34.63, 37.2, 39.87).
export const EN = true;

// 0–5.13: the bee, captions in a blue box (the reel's)
export const BEE_CAPS = [[0, 'When a bumblebee'], [0.84, 'stings you'], [1.72, 'it’s not actually the stinger'], [3.12, 'that hurts you'], [4.1, 'What actually hurts']];
// 5.13–10.23: white words on black
export const BLACK = [[5.13, 'IS THAT'], [5.42, 'YOU KNOW'], [5.8, 'YOU’RE SUPPOSED TO'], [6.5, 'BE STUDYING'], [7.04, 'FOR YOUR FINALS,'], [8.14, 'BUT YOU’RE'], [8.48, 'OVER HERE'], [8.9, 'SCROLLING REELS.']];
// on the dark cards: white words, outlined (each holds until the next, or the end of its card)
export const CAPS = [
  [12.9, 'YOU BLAME'], [13.3, 'YOUR PROFESSOR'], [14.04, 'BECAUSE'], [14.42, 'THEY CAN’T TEACH.'],
  [18.34, 'YOU BLAME'], [18.66, 'YOUR SCHEDULE'], [19.26, 'BECAUSE YOU HAVE'], [20.02, 'TOO MANY CLASSES.'],
  [23.8, 'YOU BLAME'], [24.14, 'THE EXAM'], [24.74, 'BECAUSE NOBODY'], [25.52, 'GAVE YOU'], [26.04, 'PRACTICE QUESTIONS.'],
  [29.1, 'BUT YOUR PROFESSOR'], [29.68, 'ISN’T TAKING'], [30.3, 'THAT EXAM.'], [31.46, 'YOU ARE.'],
  [32.24, 'YOU’LL SPEND'], [32.62, '10 HOURS'], [33.26, 'REREADING'], [33.74, 'YOUR SLIDES,'],
  [34.64, 'BUT YOU WON’T'], [35.22, 'SPEND'], [35.42, '10 MINUTES'], [36.06, 'TESTING YOURSELF.'],
];

// the study cards, cut where the reel cuts: light ones carry the song's line in red, dark ones carry the words
export const CARDS = [
  { a: 10.23, dark: 0, unit: 'UNIT 4', title: 'Momentum', dot: 3, d: 'momentum', stamp: 'LOVE' },
  { a: 10.83, dark: 0, unit: 'UNIT 3', title: 'Cellular energetics', dot: 2, d: 'mito', stamp: 'LOVE' },
  { a: 11.23, dark: 0, unit: 'PAYOFF · UNIT 2', title: 'Exponentials & logs', dot: 7, d: 'expo', stamp: 'LOVE' },
  { a: 12.9, dark: 1, unit: 'UNIT 4', title: 'Rates in context', dot: 3, d: 'cone' },
  { a: 15.43, dark: 0, unit: 'UNIT 3', title: 'Chain rule', dot: 2, d: 'gears', stamp: 'LOVE' },
  { a: 15.83, dark: 0, unit: 'UNIT 5', title: 'Heredity', dot: 4, d: 'punnett', stamp: 'LOVE' },
  { a: 16.43, dark: 0, unit: 'UNIT 2', title: 'Bonding', dot: 1, d: 'bond', stamp: 'LOVE' },
  { a: 18.1, dark: 1, unit: 'UNIT 4', title: 'Momentum', dot: 3, d: 'momentum' },
  { a: 21.17, dark: 0, unit: 'UNIT 5', title: 'Participation', dot: 4, d: 'vote', stamp: 'LOVE' },
  { a: 22.17, dark: 0, unit: 'UNIT 5', title: 'Sampling distributions', dot: 4, d: 'hist', stamp: 'LOVE' },
  { a: 23.17, dark: 0, unit: 'UNIT 8', title: 'Fluids', dot: 4, d: 'fluids', stamp: 'LOVE' },
  { a: 23.8, dark: 1, unit: 'UNIT 4 · c. 1450–1750', title: 'Ocean routes', dot: 3, d: 'globe' },
  { a: 27.2, dark: 0, unit: 'UNIT 3', title: 'Liberties & rights', dot: 2, d: 'scroll', stamp: 'LOVE' },
  { a: 28.4, dark: 0, unit: 'UNIT 4', title: 'Cadence and phrase', dot: 3, d: 'piano', stamp: 'LOVE' },
  { a: 29.1, dark: 1, unit: 'REACTIVITY 2 / 3', title: 'How fast & how far', dot: 4, d: 'flask' },
  { a: 31.3, dark: 1, unit: 'REACTIVITY 3 / 3', title: 'Electron transfer', dot: 5, d: 'cell' },
  { a: 32.23, dark: 1, unit: 'UNIT 9', title: 'Review', dot: 6, d: 'slides' },
  { a: 34.63, dark: 1, unit: 'TIMER · 10 MIN', title: 'Lock in', dot: 7, d: 'phone' },
  { a: 37.2, dark: 0, unit: 'PRACTICE · Q1', title: 'Momentum', dot: 3, d: 'quiz', q: 0, stamp: 'TEST' },
  { a: 38.0, dark: 0, unit: 'PRACTICE · Q2', title: 'Heredity', dot: 4, d: 'quiz', q: 1, stamp: 'TEST' },
  { a: 38.8, dark: 0, unit: 'PRACTICE · Q3', title: 'Bonding', dot: 1, d: 'quiz', q: 2, stamp: 'TEST' },
];
export const SCENE = { bee: [0, 5.13], black: [5.13, 10.23], cards: [10.23, 39.87] };
export const BEE_CUT = 1.77;
// « 10 minutes »: the phone locks for ten minutes (WeLockIn: nothing turns it off before the timer ends)
export const LOCK = 35.74;

// the end card: the call to action (readcheck: 2.23 s), over the song's last bars
const card = 39.87;
export const T = { card, logo: card + .25, end: card + 3.0 };
export const DUR = +T.end.toFixed(2);

export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
