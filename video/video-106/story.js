// video-106 « Tout ce que tu crois » — the reference reel's timing (DfA7T5kIQWc, 14.93 s, one selfie shot at night):
// words from Whisper, poses from the reel's frames. The swear words stay in the voice and are starred on screen.
export const EN = true;
export const CAPS = [
  [0, 'F*CK YOU'], [1.45, 'I’M GONNA BECOME'], [2.1, 'EVERY.'], [2.7, 'SINGLE.'], [3.3, 'THING.'], [4.4, 'THAT U THINK'],
  [5.35, 'I WOULD NEVER BECOME'], [6.9, ''], [7.27, 'and then you’re gonna have to', 1], [8.55, 'EAT THAT SH*T'], [9.6, 'your entire', 1],
  [10.45, 'F*CKING'], [11.1, 'LIVES'], [11.75, ''],
];   // [t, text, small]
export const NODS = [2.14, 2.72, 3.34, 5.96, 8.6, 9.12, 10.48, 11.12];   // the head drops on the stressed words
// close-up poses: [from, to, lean (camera closeness), right hand pose]
export const POSE = [
  [0, 1.4, 1.14, 'point'], [1.4, 3.9, 1.0, 'chop'], [3.9, 5.3, 1.1, 'temple'], [5.3, 6.9, 1.02, 'wave'],
  [6.9, 8.5, .98, 'down'], [8.5, 9.6, 1.22, 'palm'], [9.6, 11.7, 1.08, 'point'],
];
export const BACK = [11.7, 12.4];      // she steps back from the phone on its stand: the whole of her comes into frame
export const SHADES = [12.4, 12.85];   // sunglasses on
export const LOCK = 13.05;             // her phone: tapped, it locks (red padlock)
export const ARMS = 13.3;              // both arms up, the phone glowing in her right hand
export const T = { card: 14.95 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
