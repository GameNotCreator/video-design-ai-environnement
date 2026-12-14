// video-111 « Le filon » — the reference reel's timing (DgGnpEtxTrc, 15.03 s, on a song): a stick figure scrolls in a
// mine, his pickaxe against the wall; the camera pulls out and a vein of diamonds was right behind the wall; the
// things he is missing appear in it one by one. Ours at the end: his phone locks, he picks up the pickaxe and hits the wall.
export const SH = [
  ['mine', 0, 4.0], ['closer', 4.0, 4.45], ['face', 4.45, 6.0], ['reveal', 6.0, 13.5], ['lock', 13.5, 14.2], ['swing', 14.2, 15.05],
];
// words in the vein: [text, x, y (world = the final wide frame), time it appears]
export const WORDS = [
  ['DISCIPLINE', 372, 392, 7.3], ['HEALTH', 780, 900, 7.8], ['FINANCIAL FREEDOM', 540, 300, 8.3], ['RELATIONSHIPS', 440, 566, 9.3],
  ['FOCUS', 790, 410, 9.8], ['MINDSET', 770, 1074, 9.85], ['PURPOSE', 290, 482, 10.3], ['FAMILY', 840, 722, 10.35],
  ['CONFIDENCE', 790, 492, 10.8], ['COURAGE', 690, 1164, 10.85], ['SUCCESS', 270, 656, 11.3], ['GROWTH', 690, 980, 11.35],
  ['PEACE', 850, 566, 11.8], ['WEALTH', 830, 1254, 11.85], ['HAPPINESS', 800, 650, 12.3], ['RESPECT', 760, 806, 12.35],
  ['STRENGTH', 380, 734, 12.8], ['DREAM LIFE', 750, 1350, 12.85],
];
export const LOCK = 13.6, HIT = 14.62;
export const T = { card: 15.05 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: HIT, type: 'hit' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
