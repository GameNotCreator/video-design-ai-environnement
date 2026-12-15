// video-116 « La poêle chaude » — the reference reel's timing (DgkUFAdKRPk, 17.8 s, a voice over music): a finger comes down on
// a hot pan over a gas flame; the sentence word by word on black; then a man cycling, running, training at the gym.
// Ours: under « not trying to get out of your comfort zone » his phone glows, and on « zone » it locks (red padlock); the
// locked phone rides on his handlebar; then the end card.
export const CUT = { black: 4.63, bike: 9.83, run: 12.75, back: 14.2, gym: 15.77 };
export const TOUCH = 2.0;
export const CAPS = [[0, .54, 'when you touch'], [.54, 1.8, 'a hot pan'], [1.8, 2.64, "it's not actually"], [2.64, 3.16, 'the touch'], [3.16, 4.63, 'that hurts you']];
// the words on black, each from (its voice onset - .06 s) to the next one
export const WORDS = [[4.63, 'What'], [4.7, 'hurts'], [4.96, 'you'], [5.28, 'is'], [5.6, 'staying'], [5.98, 'where'], [6.22, 'you'], [6.38, 'are'],
  [6.66, 'in'], [6.8, 'life'], [7.06, 'and'], [7.54, 'not'], [7.78, 'trying'], [8.08, 'to'], [8.24, 'get'], [8.36, 'out'], [8.64, 'of'],
  [8.78, 'your'], [8.9, 'comfort'], [9.2, 'zone.']];
export const PHONE = 7.54, LOCK = 9.36;
export const T = { card: 17.8 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const EVENTS = [{ t: TOUCH, type: 'touch' }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
