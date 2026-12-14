// video-103 « Break the pattern » — the reference reel's timing (DckTBPMhzwy, 15.58 s), measured: cuts from ffmpeg's
// scene score, words from where they appear on screen in the reel (Whisper for the sung words).
export const EN = true;
// shots (s): a 16:9 frame inside the 9:16 one until the desk, which fills the screen
export const SHOT = {
  eye: [0, .433], flip: [.433, 3.133], tabs: [3.133, 3.483], phone: [3.483, 5.133], pen: [5.133, 5.65],
  phone2: [5.65, 6.167], bldA: [6.167, 6.433], bldB: [6.433, 6.717], wall: [6.717, 9.083], desk: [9.083, 15.6],
};
export const BEAT = 1 / 3;            // a page turns, a finger taps: every third of a second from 0.433
export const LIGHT = 7.0;             // the hand flips the switch: the room warms
export const LOCK = 8.55;             // the hand reaches the phone: it locks (red padlock)
export const SHELF = [12.9, 14.6];    // at the desk he reaches for a binder, then writes on
// the words on screen, by shot: [t, text, style, x, y, align] in the 16:9 frame's own pixels (1080 × 608);
// x '+' = right after the previous word
export const GROUPS = [
  { a: .433, b: 3.133, w: [
    [.50, 'Break', 'mid', 60, 578], [.56, 'the', 'small', '+', 578],
    [.75, 'PATTERN', 'big', 48, 500],
    [1.00, 'Today', 'small', 640, 388, 'right'],
    [1.45, 'or the', 'small', 590, 84],
    [1.75, 'LOOP', 'big', 575, 200],
    [2.00, 'will', 'small', 590, 266], [2.25, 'REPEAT', 'caps', '+', 266],
    [2.50, 'tomorrow', 'ital', 600, 330],
  ] },
  { a: 3.483, b: 6.167, w: [
    [3.50, 'BREAK', 'thin', 60, 96], [3.72, 'the', 'small', '+', 96],
    [3.80, 'PATTERN', 'big', 48, 214],
    [4.00, 'Today', 'small', 640, 278, 'right'],
    [4.60, 'or the', 'small', 560, 372],
    [4.95, 'LOOP', 'big', 545, 484],
    [5.20, 'will', 'small', 555, 548], [5.42, 'REPEAT', 'caps', '+', 548],
    [5.70, 'tomorrow', 'ital', 930, 600, 'right'],
  ] },
  { a: 6.717, b: 9.083, w: [
    [6.75, 'You', 'mid', 60, 590],
    [6.86, 'must', 'ital', 70, 522],
    [7.10, 'Break', 'mid', 150, 460], [7.25, 'the', 'small', '+', 460],
    [7.50, 'PATTERN', 'big', 48, 392], [7.80, 'today', 'ital', '+', 392],
    [8.20, 'or the', 'small', 600, 84],
    [8.68, 'LOOP', 'big', 585, 200],
    [8.90, 'will', 'small', 600, 266],
  ] },
];
export const T = { card: 15.6 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
