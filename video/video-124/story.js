// video-124 « Show it » — the reference reel's own timing (DebCuXGsUe-, 24 fps, 20.46 s): its cuts, its words where it
// shows them. Ours: on its closing drift, a phone in the middle locks (red padlock); then the end card.
export const CUT = { words: 0, line: .6, type: 1.3, eye: 2.0, flash: 3.62, head: 3.83, cube: 6.3, moto: 8.33, fly1: 9.17,
  book: 9.92, fly2: 10.54, vinyl: 11.04, cube2: 11.88, through: 13.79, hands: 13.96, love: 15.92, drift: 17.25 };
export const HEAD_WORDS = [[3.83, 'you', 'L'], [3.83, "don't.", 'R'], [5.33, 'you just', 'L'], [6.0, 'show it.', 'R']];
export const LINE = [[.36, 'communicate'], [.88, 'that'], [1.14, "you're"], [1.32, 'going'], [1.58, 'through']];
export const LOVE = [15.92, 16.25, 16.58, 16.92];   // L, O, V, E: each cube turns into its letter
export const PHONE = 17.3, LOCK = 18.0;
export const T = { card: 20.46 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
