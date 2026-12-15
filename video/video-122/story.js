// video-122 « Break the pattern » — the reference reel's timing (DgOsR6zBnQF, 17.0 s at 25 fps, 16:9, re-framed here for 9:16):
// MRI slices of a head flash under « break the PATTERN Today / or the loop will repeat Tomorrow »; a macro eye with « or will
// repeat the » curved over it and « LOOP » turning round the iris; a man on a cliff over a stormy sea, « You BREAK Must PATTERN
// TODAY »; the words turned on black; smoke; then a life in short shots (a beach, a camera lens, a book, a rear-view mirror, a
// red fishing boat); black. Ours: on the black, his phone's feed loops, then it locks (red padlock); then the end card.
export const CUT = { white: .2, mri: .36, eye: 3.44, cliff: 6.84, spin: 8.76, smoke: 9.44, beach: 11.16, lens: 11.64, book: 12.1,
  mirror: 12.84, boat: 13.96, black: 15.52 };
// the MRI slice shown, from its start: [t, variant] (0 = the full head, 1 = a smaller slice, 2 = a ghost at the edge, 3 = deeper)
export const SLICES = [[.36, 0], [.6, 3], [.82, 0], [1.2, 2], [1.36, 0], [1.6, 3], [1.82, 0], [2.0, 3], [2.2, 2], [2.36, 0], [2.6, 3],
  [3.0, 2], [3.2, 1]];
// the words over the MRI: [on, off, text, style, x, y] (styles: s = white sans, R = red caps, r = red italic, q = white script)
export const MRI_WORDS = [[.8, 1.8, 'break', 's', 210, 520], [1.0, 1.8, 'the', 's', 870, 520], [1.2, 1.8, 'PATTERN', 'R', 540, 905],
  [1.4, 1.8, 'Today', 'q', 560, 1040],
  [2.0, 3.44, 'or the', 's', 230, 520], [2.2, 3.44, 'loop', 's', 860, 520], [2.6, 3.44, 'will repeat', 'r', 540, 905],
  [3.0, 3.44, 'Tomorrow', 'q', 560, 1040]];
export const EYE_ARC = 5.0, LOOP_ON = 5.2;
export const CLIFF_WORDS = [[6.84, 'You', 's', 290, 430], [7.2, 'Must', 's', 800, 430], [7.6, 'BREAK', 'b', 545, 430],
  [8.0, 'PATTERN', 'R', 540, 590], [8.4, 'TODAY', 'R', 540, 750]];
export const LOOP_SPIN = 9.0;
export const FLASHES = [9.84, 10.44, 11.04];   // single light frames in the smoke, as the reel cuts them (≤ 3 a second)
export const PHONE = 15.6, LOCK = 16.1;
export const T = { card: 17.0 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
