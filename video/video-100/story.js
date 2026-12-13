// video-100 « Une photo de ta vie » — format B (client, 12/12: alternate with more original videos that copy a reference
// reel). Reference: Instagram reel DgrQXhsAZT5 by « The Second Frame » (the same creator as video-98's). The film runs on
// the reel's own soundtrack (its voice and music, as the client chose for video-98 v3), so every time below is where the
// reel says it (Whisper word times) or cuts (measured: 1.13 flash, 5.73, 7.27, 9.0, 13.37, 23.57, 26.6).
export const EN = true;

// captions: a small pill (the start of the sentence) above the big line, as in the reel; each starts on its first word
export const CLIPS = [
  [0, 'IF I TOOK A PICTURE', 'OF YOUR LIFE RIGHT NOW...'],
  [3.3, 'WOULD YOU BE PROUD', 'OF WHAT YOU SAW?'],
  [5.62, null, "MAYBE YOU'RE BROKE."],
  [7.2, "MAYBE YOU'RE", 'OUT OF SHAPE.'],
  [8.98, "MAYBE YOU'VE SPENT YEARS", 'TELLING YOURSELF'],
  [10.98, 'THAT SOMEDAY,', 'THINGS WILL CHANGE.'],
  [13.4, "AND MAYBE YOU'RE ASHAMED", 'OF THAT PICTURE.'],
  [15.64, "BUT HERE'S THE BEAUTIFUL THING", 'ABOUT A PICTURE.'],
  [18.32, 'IT ONLY CAPTURES', 'ONE MOMENT.'],
  [20.6, null, 'YOU CAN GET UP.'],
  [21.78, 'YOU CAN', 'CHANGE DIRECTION.'],
  [23.46, null, 'YOU CAN BECOME SOMEBODY'],
  [24.58, 'YOU NEVER THOUGHT', 'YOU COULD BE.'],
  [26.5, "YOU CAN'T CHANGE WHAT HAPPENED", 'IN THE FIRST FRAME.'],
  [28.68, 'BUT YOU GET TO DECIDE', 'WHAT HAPPENS'],
  [30.82, 'WHAT HAPPENS', 'IN THE SECOND!'],
].map(([a, pill, big], k) => ({ a, pill, big, accent: k === 15 }));

// the end card: « IN THE SECOND! » stays 1.4 s after it is said (31.44), then the call to action (readcheck: 2.23 s)
const card = 32.2;
export const T = { card, logo: card + .25, end: card + 2.8 };
export const DUR = +T.end.toFixed(2);
export const capEnd = k => k < CLIPS.length - 1 ? CLIPS[k + 1].a : card - .3;

// the shots, cut where the reel cuts
export const SHOTS = [
  { id: 'snap', a: 0, b: 1.13 },        // the viewfinder on him: hunched on a box, on his phone
  { id: 'photo', a: 1.13, b: 5.73 },    // flash; the photo, tilted
  { id: 'broke', a: 5.73, b: 7.27 },    // an empty wallet, a coin falls
  { id: 'shape', a: 7.27, b: 9.0 },     // a bar on his shoulders, knees shaking
  { id: 'someday', a: 9.0, b: 13.37 },  // on the box, on his phone; the calendar's pages fall
  { id: 'held', a: 13.37, b: 20.6 },    // the photo, held in two hands
  { id: 'getup', a: 20.6, b: 23.57 },   // « get up »: his phone locks, he stands, walks out of the picture
  { id: 'climb', a: 23.57, b: 26.6 },   // frames, each taller: he walks through them and grows
  { id: 'door', a: 26.6, b: 99 },       // the second frame, in depth: he walks through it
];
export const shotAt = t => SHOTS.find(S => t < S.b);
export const LOCK = 20.62, STAND = [20.8, 21.4], WALK_OUT = [21.85, 23.4];

// sounds (read by mix.py through events.json): the reel's soundtrack is laid as is; we add the padlock and the end chime
export const EVENTS = [
  { t: LOCK, type: 'lock' },
  { t: T.card, type: 'card' }, { t: T.logo, type: 'end' },
];
