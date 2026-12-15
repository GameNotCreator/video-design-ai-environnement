// video-119 « Love me » — the reference reel's timing (DguiaTuz6Ze, used 0–38.05 s of its 56.2 s: the rest is the creator's
// pitch for its own website, cut). The bullet in the round tube; the sentence on black; four « LOVE ME » flash montages
// between « you blame your professor / your schedule / the exam »; then « you are »; 10 hours on slides, not 10 minutes
// testing yourself. Ours: his phone locks (red padlock), then the end card.
// the opening reuses video-115's bullet shots, drawn on video-115's clock (INTRO), remapped to this reel's cuts (REMAP)
export const CUT = { chase: .45, back: 3.1, ring: 4.0, side: 7.2, black: 7.67 };
export const FIRE = .12, ENTER = 1.55;
export const REMAP = [[0, 0], [0.5, .45], [2.6, 3.1], [3.2, 4.0], [5.2, 7.2], [5.97, 7.67]];
export const CAPS = [[0, 1.05, 'When you fire a bullet'], [1.05, 2.05, 'Into a round tube'], [2.05, 2.85, 'It comes back'],
  [2.85, 4.05, "But it's not actually the bullet"], [4.05, 4.85, 'THAT HURTS YOU'], [4.85, 5.97, 'What actually hurts']];
// sections at the reel's cuts
export const SEC = [['black', 5.97, 11.07], ['love', 11.07, 13.73], ['lecture', 13.73, 16.27], ['love', 16.27, 18.93],
  ['books', 18.93, 22.0], ['love', 22.0, 24.63], ['classroom', 24.63, 28.03], ['love', 28.03, 29.93], ['student', 29.93, 33.07],
  ['writing', 33.07, 35.47], ['eyes', 35.47, 38.05], ['lockShot', 38.05, 39.8]];
// the reel's word chunks (white, bold), from its own captions
export const WORDS = [[5.97, 'IS THAT'], [6.55, "YOU'RE SUPPOSED TO"], [7.25, 'BE STUDYING'], [7.85, 'FOR YOUR FINALS'], [8.85, "BUT YOU'RE"],
  [9.25, 'OVER HERE'], [9.65, 'SCROLLING REELS'], [11.07, null],
  [13.73, 'YOU BLAME'], [14.4, 'YOUR PROFESSOR'], [15.25, "THEY CAN'T TEACH"], [16.27, null],
  [18.93, 'YOU BLAME'], [19.45, 'YOUR SCHEDULE'], [20.1, 'BECAUSE YOU HAVE'], [20.85, 'TOO MANY CLASSES'], [22.0, null],
  [24.63, 'YOU BLAME'], [25.2, 'THE EXAM'], [25.95, 'BECAUSE NOBODY'], [26.65, 'PRACTICE QUESTIONS'], [28.03, null],
  [29.93, 'BUT YOUR PROFESSOR'], [30.45, "ISN'T TAKING"], [31.05, 'THAT EXAM'], [32.15, 'YOU ARE'],
  [33.07, '10 HOURS'], [34.05, 'REREADING'], [34.55, 'YOUR SLIDES'],
  [35.47, "BUT YOU WON'T"], [35.95, 'SPEND'], [36.15, '10 MINUTES'], [36.85, 'TESTING YOURSELF'], [38.05, null]];
export const FEED = 9.65;      // our phone scrolling under « SCROLLING REELS »
export const LOCK = 38.6;      // ours: his phone on the desk locks
export const T = { card: 39.8 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
