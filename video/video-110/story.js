// video-110 « Dehors » — the reference reel's timing (DdgICxyhyU4, 20.93 s, a short film on a song, no voice, no text):
// shots from its cuts. A phone scrolls on a table while the person behind it changes outfits (time passing); then she
// squints at the daylight and finds the trees, the bark, the leaves. Recomposed for 9:16 (the reel is 16:9).
export const SH = [
  ['table', 0, 4.27], ['face', 4.27, 8.3], ['canopy', 8.3, 9.4], ['town', 9.4, 11.3], ['bark', 11.3, 12.73],
  ['awe', 12.73, 14.3], ['leaves', 14.3, 15.83], ['park', 15.83, 17.23], ['dome', 17.23, 18.53], ['sit', 18.53, 20.95],
];
export const LOCK = 3.6;     // ours: her phone on the table locks (red padlock) before she goes out
export const T = { card: 20.95 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
