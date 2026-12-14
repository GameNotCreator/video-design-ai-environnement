// video-108 « Pause-le » — the reference reel's timing (Dg5Su51u8gz, 37.64 s): scenes from its frames, words from Whisper.
// Cream line icons on a warm dark ground, one orange accent, as in the reel. The reel advertised another product
// (22.9–26.8 s): that line is muted in the voice, and the scene shows WeLockIn instead (the phone locks, the apps go quiet).
export const SC = {
  ring: [0, 3.45], flip: [3.45, 5.5], pull: [5.5, 8.1], study: [8.1, 11.45], bars: [11.45, 15.45], brain: [15.45, 20.45],
  hide: [20.45, 21.62], pause: [21.62, 22.82], lock: [22.82, 26.85], check: [26.85, 30.15], you: [30.15, 31.95], stay: [31.95, 34.0],
};
// titles: [y, kind (S small caps / B big caps / O big orange), [[t, words]…], from, to, struck at]
export const TXT = [
  [520, 'S', [[.5, 'YOUR PHONE'], [.88, 'DOESN’T'], [1.24, 'HAVE TO']], 0, 3.45],
  [630, 'B', [[1.58, 'RING']], 0, 3.45, 1.95],
  [1290, 'S', [[1.86, 'TO'], [2.08, 'STEAL YOUR']], 0, 3.45],
  [1385, 'O', [[2.5, 'FOCUS']], 0, 3.45],
  [600, 'B', [[3.45, 'FACE'], [3.92, 'DOWN.']], 3.45, 4.95],
  [600, 'B', [[4.95, 'ON SILENT.']], 4.95, 5.5],
  [540, 'S', [[5.56, 'IT’S STILL']], 5.5, 8.1],
  [610, 'B', [[6.4, 'PULLING'], [6.9, 'AT YOU.']], 5.5, 8.1],
  [690, 'S', [[8.44, 'ONE STUDY']], 8.1, 11.45],
  [1010, 'S', [[9.8, 'PEOPLE']], 8.1, 11.45],
  [560, 'S', [[15.74, 'PART OF YOUR BRAIN']], 15.45, 17.86],
  [545, 'S', [[17.86, 'THAT’S FOCUS']], 17.86, 20.45],
  [640, 'B', [[18.78, 'YOU NEVER'], [19.26, 'GET BACK.']], 17.86, 20.45],
  [600, 'B', [[20.6, 'DON’T JUST'], [21.18, 'HIDE IT.']], 20.45, 21.62],
  [600, 'B', [[21.74, 'PAUSE IT.']], 21.62, 22.82],
  [450, 'S', [[22.9, 'LOCK YOUR PHONE WITH']], 22.82, 26.85],
  [540, 'B', [[23.5, 'WELOCKIN']], 22.82, 26.85],
  [1300, 'S', [[24.9, 'AND THE APPS THAT PULL AT YOU']], 22.82, 26.85],
  [1395, 'O', [[25.9, 'GO QUIET.']], 22.82, 26.85],
  [560, 'S', [[26.86, 'NOTHING TO']], 26.85, 30.15],
  [640, 'B', [[27.96, 'CHECK.']], 26.85, 30.15, 28.26],
  [815, 'S', [[28.26, 'NOTHING TO']], 26.85, 30.15],
  [900, 'B', [[29.18, 'RESIST.']], 26.85, 30.15, 29.62],
  [1240, 'B', [[30.38, 'JUST'], [30.84, 'YOU']], 30.15, 31.95],
  [1320, 'S', [[31.32, 'AND THE WORK.']], 30.15, 31.95],
];
export const LOCK = 24.28;   // where the reel said the other product's name: our padlock closes on the phone
export const QUIET = 26.0;   // the apps' notification dots go out
export const T = { card: 34.0 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
