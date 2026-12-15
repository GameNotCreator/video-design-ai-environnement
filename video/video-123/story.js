// video-123 « One more scroll » — the timeline (seconds). The film's own story, cut to the library track (#6, 86 BPM):
// the music comes in at 2.0 (first ping), drops at 14.4 (second high), and hits low at 34.1 (the lock).
export const PING = [2.0, 12.8, 21.6, 30.9];              // the phone pings: badge 1, 2, 3, 4
export const HIGH = [                                      // [start, drain, end, colour 0..1, float px]
  [3.3, 7.6, 8.4, 1.0, 160],
  [14.4, 16.9, 17.5, .62, 90],
  [22.0, 23.0, 23.4, .3, 40]];
export const CRASH = 23.4, DARK = 24.4, REACH = 31.3, LOCK = 34.14, WARM = 34.5, RISE = 35.0;
export const HOOK = { lines: ['Watch what', '4 notifications', 'cost him'], from: 0, to: 3.7 };
export const LOCKTXT = { lines: ['Locked until', 'the timer ends.'], from: 34.6, to: 38.15 };
export const T = { card: 38.2 }; T.logo = T.card + .25;
export const DUR = T.card + 3.3;
export const EVENTS = [
  ...PING.map((t, i) => ({ t, type: 'ping', n: i + 1 })),
  ...HIGH.map(h => ({ t: h[0], type: 'high', k: h[3] })),
  { t: CRASH + .6, type: 'thud' }, { t: CRASH + .62, type: 'clack' },
  { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
