// video-101 « Assez fort » — format B (client, 12/12: alternate with more original videos that copy a reference reel).
// Reference: Instagram reel DgLfAAUBb3b by « The Second Frame » (the same creator as video-98 and video-100), sent by the
// client on 13/12. The film runs on the reel's own soundtrack (its voice and music, as for video-98 v3), so every time
// below is where the reel says it (Whisper word times) or cuts (measured: 2.53, 8.13, 13.57, 17.93, 20.23, 24.97, 26.0; ours holds the padlock
// to 26.46, « again », so it is seen).
export const EN = true;

// captions: the reel's two lines, a light one, then a bold one that appears on its first word.
// `big` is a list of [t, text]: the bold line can grow (« EVERYTHING » → « EVERYTHING again. »)
export const CLIPS = [
  [0, '“If you want it bad enough,', [[1.52, 'you’ll get it.”']]],
  [2.9, 'You ever hear', [[3.36, 'somebody say that?']]],
  [4.56, 'You can want something', [[5.58, 'so bad']]],
  [6.38, 'it keeps you up', [[7.32, 'at night.']]],
  [8.08, 'You know who', [[8.72, 'you’re calling first']]],
  [9.4, null, [[9.4, 'when it happens.']]],
  [10.56, 'You’ve probably had', [[11.4, 'that whole conversation']]],
  [12.26, null, [[12.26, 'in your head.']]],
  [13.52, null, [[13.52, 'Then the sun comes up']]],
  [14.9, 'and the work is', [[15.82, 'right where you left it.']]],
  [17.36, 'So get up and give it', [[18.52, 'everything you’ve got today.']]],
  [20.3, null, [[20.3, 'And tomorrow morning,']]],
  [21.14, 'when you’ve put in', [[21.78, 'a whole day’s work']]],
  [22.72, 'and you still don’t have', [[23.74, 'that news to share?']]],
  [25.04, 'Get up and give it', [[25.94, 'EVERYTHING'], [26.46, 'EVERYTHING again.']]],
  [26.92, 'That’s what it means', [[28.2, 'to want it bad enough.']]],
].map(([a, small, big]) => ({ a, small, big }));

// the end card: the last line stays 1.3 s after it is said (29.28), then the call to action (readcheck: 2.23 s)
const card = 30.6;
export const T = { card, logo: card + .25, end: card + 2.8 };
export const DUR = +T.end.toFixed(2);
export const capEnd = k => k < CLIPS.length - 1 ? CLIPS[k + 1].a : card - .3;

// the shots, cut where the reel cuts
export const SHOTS = [
  { id: 'money', a: 0, b: 2.53 },      // at his desk at night, banknotes swirling around him
  { id: 'desk', a: 2.53, b: 8.13 },    // the same desk, typing; the window appears (night); hand to his chin
  { id: 'call', a: 8.13, b: 13.57 },   // standing, phone to his ear; « when it happens » his mother appears, a dotted line
  { id: 'dawn', a: 13.57, b: 17.93 },  // back at the desk, hand at his chin; the sun comes up in the window
  { id: 'rack', a: 17.93, b: 20.23 },  // standing by the coat rack: he takes his hoodie
  { id: 'day', a: 20.23, b: 24.97 },   // the next night: the desk, a mug, his phone on its stand, locked (red)
  { id: 'rack2', a: 24.97, b: 26.46 }, // by the rack, phone in hand: « EVERYTHING » — it locks (held to « again »)
  { id: 'last', a: 26.46, b: 99 },      // typing; a banknote flies in by the window; the session over, he calls his mother
];
export const shotAt = t => SHOTS.find(S => t < S.b);
export const LOCK = 25.94, BILL = [27.95, 28.45], PICK = [28.5, 28.88], MOM = 29.0;

// sounds (read by mix.py through events.json): the reel's soundtrack is laid as is; we add the padlock, the phone picked
// up, and the end chime
export const EVENTS = [
  { t: LOCK, type: 'lock' }, { t: PICK[0], type: 'unlock' },
  { t: T.card, type: 'card' }, { t: T.logo, type: 'end' },
];
