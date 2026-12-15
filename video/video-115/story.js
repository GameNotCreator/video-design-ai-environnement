// video-115 « La balle qui revient » — the reference reel's timing (DgiExUjqPw8, 18.3 s, a voice over music): a man fires a
// bullet into a ring-shaped tube; seen from above, the bullet goes all the way round and comes back at him; cut to black
// before it lands; the sentence word by word on black; then push-ups and pull-ups at night.
// Ours: under « and still doing the opposite » his phone glows, and on « opposite » it locks (red padlock); then the end card.
export const CUT = { chase: .45, back: 3.1, ring: 4.0, side: 7.2, black: 7.67, push: 11.9, pull: 14.43 };
export const FIRE = .12, ENTER = 1.55;
export const CAPS = [[0, 1.04, 'When you fire a bullet'], [1.04, 2.54, 'Into a round tube'], [2.54, 3.6, 'It comes back'],
  [3.6, 5.34, "But it's not actually the bullet"], [5.34, 6.36, 'THAT HURTS YOU'], [6.36, 7.67, 'What actually hurts']];
// the words on black, each from (its voice onset - .08 s) to the next one
export const WORDS = [[7.67, 'is'], [7.72, 'knowing'], [8.0, 'exactly'], [8.54, 'what'], [9.0, 'to'], [9.22, 'do'], [9.74, 'and'],
  [10.26, 'still'], [10.56, 'doing'], [10.98, 'the'], [11.18, 'opposite.']];
export const PHONE = 9.74, LOCK = 11.4;
export const T = { card: 17.0 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const EVENTS = [{ t: FIRE, type: 'fire' }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
