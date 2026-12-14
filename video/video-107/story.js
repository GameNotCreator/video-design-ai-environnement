// video-107 « Le décollage » — the reference reel's timing (Dgt4p__NnSe, 37.67 s): scenes from its frames, words from
// Whisper. White glowing line art on black, one red accent, as in the reel.
export const SC = {
  A: [0, 3.9], B: [3.9, 5.9], C: [5.9, 7.73], D: [7.73, 11.95], gym: [11.95, 14.85], bed: [14.85, 17.2], desk: [17.2, 20.45],
  F: [20.45, 22.45], G: [22.45, 28.35], H: [28.35, 31.05], I: [31.05, 37.7],
};
// titles: [y, kind (S small / M medium / B big), red, [[t, word]…], from, to, struck at]
export const TXT = [
  [290, 'S', 0, [[0, 'why'], [.34, 'does'], [.52, 'a'], [.64, 'rocket'], [.84, 'burn']], 0, 3.9],
  [390, 'B', 1, [[1.4, '80%'], [2.0, 'OF'], [2.14, 'ITS'], [2.28, 'FUEL']], 0, 3.9],
  [490, 'M', 0, [[2.52, 'IN'], [2.88, 'THE'], [3.02, 'FIRST'], [3.22, '3'], [3.5, 'MINUTES?']], 0, 3.9],
  [300, 'B', 0, [[4.48, 'THE'], [4.64, 'MOON']], 3.9, 5.9],
  [385, 'S', 0, [[4.82, 'isn’t'], [5.16, 'the'], [5.28, 'hard'], [5.46, 'part…']], 3.9, 5.9],
  [380, 'M', 1, [[5.92, 'LEAVING'], [6.16, 'THE'], [6.42, 'GROUND']], 5.9, 7.73],
  [480, 'B', 0, [[6.68, 'IS.']], 5.9, 7.73],
  [310, 'B', 0, [[12.82, 'GYM.']], 11.95, 14.85, 14.16],
  [385, 'S', 0, [[13.38, 'day'], [13.5, '3…']], 11.95, 14.16],
  [410, 'B', 1, [[14.16, 'SKIP.']], 11.95, 14.85],
  [310, 'B', 0, [[15.3, '6 AM.']], 14.85, 17.2, 16.54],
  [410, 'B', 1, [[16.54, 'SNOOZE.']], 14.85, 17.2],
  [310, 'B', 0, [[17.45, 'BUSINESS.']], 17.2, 20.45, 19.38],
  [385, 'S', 0, [[18.5, 'no sales…']], 17.2, 19.38],
  [410, 'B', 1, [[19.38, 'QUIT.']], 17.2, 20.45],
  [310, 'M', 0, [[20.62, 'EVERY'], [20.88, 'RESTART']], 20.45, 22.45],
  [385, 'S', 0, [[21.3, 'pays'], [21.56, 'for'], [21.76, 'the launch…']], 20.45, 22.45],
  [480, 'B', 1, [[22.02, 'AGAIN.']], 20.45, 22.45],
  [300, 'M', 0, [[23.14, 'RESEARCHERS'], [23.4, 'AT UCL']], 22.95, 24.75],
  [390, 'B', 1, [[23.94, 'TIMED IT.']], 22.95, 24.75],
  [300, 'M', 0, [[24.88, 'A NEW HABIT'], [25.44, 'TOOK']], 24.75, 28.35],
  [395, 'B', 1, [[25.84, '66'], [26.24, 'DAYS']], 24.75, 28.35],
  [480, 'S', 0, [[26.64, 'to run on'], [27.1, 'autopilot…']], 24.75, 28.35],
  [300, 'M', 0, [[28.41, 'AND THE'], [28.76, 'FIRST'], [29.08, 'DAYS']], 28.35, 31.05],
  [380, 'S', 0, [[29.44, 'did the…']], 28.35, 31.05],
  [465, 'B', 1, [[29.88, 'HEAVIEST'], [30.22, 'LIFTING.']], 28.35, 31.05],
  [300, 'M', 0, [[31.24, 'SO'], [31.3, 'IF IT'], [31.66, 'FEELS'], [31.88, 'HEAVY']], 31.05, 33.6],
  [380, 'S', 0, [[32.14, 'right now…']], 31.05, 33.6],
  [470, 'B', 1, [[32.94, 'GOOD.']], 31.05, 33.6],
  [290, 'S', 0, [[33.64, 'it only'], [33.92, 'feels this'], [34.4, 'heavy…']], 33.6, 37.7],
  [380, 'B', 0, [[34.64, 'BECAUSE'], [34.92, 'YOU’RE']], 33.6, 37.7],
  [475, 'B', 1, [[35.1, 'LEAVING'], [35.3, 'THE']], 33.6, 37.7],
  [570, 'B', 1, [[35.48, 'GROUND.']], 33.6, 37.7],
];
// the black interlude: a paragraph that types itself word by word (red from « during »)
export const PARA = [
  [[7.88, 'You'], [8.36, 'don’t'], [8.62, 'fail']],
  [[8.78, 'because'], [9.14, 'your']],
  [[9.32, 'goal'], [9.52, 'is'], [9.68, 'too'], [9.86, 'far.']],
  [[10.42, 'You'], [10.52, 'quit'], [10.8, 'during', 1]],
  [[11.24, 'the', 1], [11.44, 'launch.', 1]],
];
export const LOCK = 32.94;   // ours: the phone on the floor locks (red padlock) on « GOOD. »
export const LIFT = 35.4;    // he leaves the ground; the phone stays down, locked
export const T = { card: 37.7 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
