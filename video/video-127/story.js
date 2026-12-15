// video-127 « Due today » — the reference reel's timing (Dg8m0vPoo8G, 18.3 s, music only, square 720x720): two students at
// their desks while a tear-off calendar runs from 30 DAYS LEFT to DUE TODAY. The left one scrolls on his phone under a cloud
// that grows; the right one works, finishes early and leans back. At 1 DAY LEFT (red) the left one panics and crams all night
// under the rain; both get an A+ (the right one: « ? »). White flash, then the Patrick Jane shots (kept, client 15/12).
// Ours: when he panics, his phone goes down on the desk and locks (red padlock) for the all-nighter; a caption on top; the end card.
export const Y0 = 430, K = 1.5;   // the reel's 720 square, drawn 1.5x from y = 430
export const T = { red: 4.75, drop: 4.78, lock: 5.0, bolt: 5.22, write: 5.45, boxGone: 6.55, due: 6.6, stamp: 7.2, aplus: 7.45,
  q: 7.62, raise: 7.72, flash1: 8.28, jane: 8.40, flash2: 17.40, card: 17.5 };
T.logo = T.card + .25;
export const DUR = T.card + 3.0;
// the calendar: [time the page shows, label]; 30 -> 16 in 2.75 s, 16 -> 2 in 1.5 s (the reel speeds up), then the red pages
const D = [[0, '30']];
for (let d = 29; d >= 16; d--) D.push([.25 + (30 - d) * (2.75 / 14), String(d)]);
for (let d = 15; d >= 2; d--) D.push([3.0 + (16 - d) * (1.5 / 14), String(d)]);
D.push([T.red, '1'], [T.due, 'DUE']);
export const DAYS = D;
// the window, as the reel shows it (day and night flicker by as the pages fly): [time, state]
export const SKY = [[0, 'night'], [.4, 'day'], [.7, 'night'], [.95, 'day'], [1.45, 'night'], [1.95, 'day'], [2.2, 'night'],
  [2.7, 'day'], [2.95, 'night'], [3.2, 'lav'], [3.45, 'pink'], [3.7, 'dawn'], [4.2, 'lav'], [4.45, 'pink'], [4.7, 'day'],
  [4.85, 'night'], [6.45, 'dawn'], [7.45, 'lav'], [7.7, 'day']];
// poses: [from, pose]
export const LEFT = [[0, 'phone'], [1.9, 'selfie'], [2.15, 'phone'], [T.red, 'panic'], [5.05, 'hunch'], [T.write, 'write'],
  [T.aplus, 'hold'], [T.raise, 'raise']];
export const RIGHT = [[0, 'study'], [2.55, 'stretch'], [3.7, 'relax'], [6.55, 'lean'], [T.aplus, 'hold']];
export const CAPTION = ['POV: 29 days scrolling,', '1 night locked in'];
export const EVENTS = [{ t: T.lock, type: 'lock' }, { t: T.stamp + .1, type: 'stamp' }, { t: T.flash1, type: 'flash' },
  { t: T.flash2, type: 'flash' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
