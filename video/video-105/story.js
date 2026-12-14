// video-105 « Pas au même endroit » — the reference reel's timing (Dg2YEvqIX-q, 15.16 s): words from Whisper, cuts
// from ffmpeg's scene score (the montage cuts on the music, about every 0.2 s).
export const EN = true;
export const SHOT = { throw: [0, 1.0], fly: [1.0, 2.3], stuck: [2.3, 3.9], sky: [3.9, 5.05], words: [5.05, 7.183] };
export const FY = 656, FH = 608;   // the 16:9 band of the opening (the reel's own framing)
export const CAPS = [[0, 'If you throw'], [.5, 'an axe at'], [1.22, 'a wooden target,'], [2.36, 'it might get stuck.'], [3.7, 'where you don’t'], [4.2, 'want to get stuck']];
// the big words on black, screen by screen: [t, text, line]
export const BIG = [
  { a: 5.05, b: 5.70, w: [[5.05, 'is', 0], [5.22, 'in the', 0], [5.46, 'same', 1]] },
  { a: 5.70, b: 6.46, w: [[5.70, 'place', 0], [6.02, 'you', 1], [6.26, 'were', 2]] },
  { a: 6.46, b: 7.183, w: [[6.46, 'last', 0], [6.80, 'year', 1]] },
];
export const CUTS = [7.183, 7.383, 7.6, 7.8, 8.017, 8.233, 8.483, 8.7, 8.95, 9.15, 9.367, 9.583, 9.783, 10.017, 10.217, 10.417, 10.667, 10.9,
  11.133, 11.383, 11.617, 11.867, 12.083, 12.283, 12.483, 12.7, 12.9, 13.1, 13.3, 13.533, 13.733, 13.933, 14.133, 14.333, 14.533, 14.733, 14.933];
// a student's year, one photo per cut: [kind, variant, small (a landscape photo on black)]
export const ORDER = [
  ['sunrise', 0], ['booth', 0], ['plane', 0], ['concert', 0], ['desk', 0], ['sunsea', 0], ['river', 0], ['mountain', 0], ['library', 0],
  ['grade', 0], ['fireworks', 0], ['cafe', 0], ['run', 0], ['lockscreen', 0], ['flowers', 0, 1], ['train', 0], ['calendar', 0], ['gym', 0],
  ['grad', 0], ['sunrise', 1], ['booth', 1], ['desk', 1], ['plane', 1], ['concert', 1], ['mountain', 1, 1], ['cafe', 1], ['fireworks', 1],
  ['lockscreen', 1], ['library', 1], ['river', 1], ['sunsea', 1], ['keys', 0], ['calendar', 1], ['grade', 1], ['flowers', 1], ['run', 1], ['desk', 2],
];
export const LOCK = CUTS[4] + .06;   // the first locked phone of the montage: its padlock closes
export const T = { card: 15.2 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
