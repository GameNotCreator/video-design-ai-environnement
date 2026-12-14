// video-104 « Locked in » — the reference reel's timing (DeZyi7nK4IZ, 13.49 s, music only), measured with ffmpeg's
// scene score; the words are the ones its cards show.
export const EN = true;
export const SHOT = {
  dim: [0, 1.45],          // the desk from above, in the dark, « i'm not lucky »
  c1: [1.45, 2.6], c2: [2.6, 3.683], c3: [3.683, 5.15], c4: [5.15, 6.3], c5: [6.3, 7.717],   // the cards
  top: [7.717, 10.467],    // the desk from above: typing, the phone, the notebook
  room: [10.467, 10.75],   // the room, wide
  keys: [10.75, 11.3],     // the keyboard, low and close
  side: [11.3, 12.35],     // him, in profile
  keys2: [12.35, 12.6],
  screen: [12.6, 12.95],   // his notes on the monitor
  e1: [12.95, 13.2], e2: [13.2, 13.5],   // « locked in! », white then black
};
export const CARDS = {
  dim: ["i'm not lucky", 0], c1: ["i'm not lucky", 0], c2: ["i'm not talented", 1], c3: ["it's never the|perfect time.", 0],
  c4: ["i'm", 1], c5: ["i'm just", 0], e1: ['locked in!', 1], e2: ['locked in!', 0],
};   // [text ('|' = new line), white card?]
// the hands, from above (7.717–10.467): type; the right hand takes the phone; both hold it; it locks; it goes to the
// top left of the mat, padlock up; the notebook comes in, open; he writes
export const PICK = [8.3, 8.62], HOLD = [8.85, 9.3], LOCK = 8.98, PUT = [9.3, 9.68], BOOK = [9.68, 9.95];
export const T = { card: 13.5 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
