// video-120 « Déjà vu » — the reference reel's timing (DgoDwsvKP8n, 23.48 s, a voice over music): a hand reaches for a
// mailbox and a butterfly lands on it; the same picture again, in a cloud, as he looks up; the sentence word by word on black
// (« Last December, you said, next year is my year. Was it? It's December again. »); then « Lock in. »: cycling, running, the gym.
// Ours: under « It's December again » his phone glows, and on « again » it locks (red padlock); the locked phone rides on his
// handlebar; then the end card.
export const CUT = { cloud: 2.0, black: 5.07, bike: 14.4, run: 17.5, back: 21.47, gym: 21.47 };
export const LAND = .8;    // the butterfly lands on the mailbox
export const CAPS = [[0, .48, 'If you get'], [.48, 1.7, 'Déjà vu'], [1.74, 2.18, 'you feel'], [2.18, 2.58, "like you're"], [2.58, 3.22, 'experiencing'],
  [3.22, 3.74, 'something'], [3.74, 4.4, "you've already"], [4.4, 5.07, 'lived through.']];
// the words on black, each from (its voice onset - .06 s) to the next one
export const WORDS = [[5.07, ''], [5.82, 'Maybe'], [6.06, 'you'], [6.24, 'have.'], [7.48, 'Last'], [7.74, 'December,'], [8.38, 'you'], [8.48, 'said,'],
  [9.22, 'next'], [9.56, 'year'], [9.88, 'is'], [10.14, 'my'], [10.54, 'year.'], [11.72, 'Was'], [11.8, 'it?'], [12.56, "It's"], [12.8, 'December'],
  [13.16, 'again.']];
export const LOCKIN = 14.38;   // « Lock. In. » — the reel's serif caption until the end
export const PHONE = 12.56, LOCK = 13.3;
export const T = { card: 23.48 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
