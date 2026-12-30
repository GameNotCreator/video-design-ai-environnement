// video-196 "4 sentences": the promo of the skill No-Camera Pixel Ads. Single source of truth for the picture and the mix.
export const DUR = 25.5;
export const T = { panel: 3.5, s3: 5.6, s4: 8.9, dip: 10.4, girl: 11.1, s5: 12.45, blue: 14.5, chars: 16.02, light: 16.8, sound: 17.5, wall: 18.5, end: 21.5 };
// where each voice line starts (voice/<id>.wav); word times inside the line: voice/words.json
export const VO = { v1: .12, v2: 3.65, v3: 5.75, v4: 8.95, v5: 12.65, v6: 14.53, v7: 18.6, v8: 21.75 };
export const HOOK = ['No camera. No actor.', 'Just 4 sentences.'];
// captions typed on the panel, word by word with the voice; {…} = in blue
export const CAPS = [
  { id: 'v2', a: 3.5, b: 5.62, n: 1, lines: ['He scrolls in front', 'of his mirror.'] },
  { id: 'v3', a: 5.62, b: 8.88, n: 2, lines: ['His reflection puts the', 'phone down and', 'walks out.'] },
  { id: 'v4', a: 8.88, b: 12.45, n: 3, lines: ['It comes back with', 'a {medal,} a {diploma,}', 'a {girlfriend.}'] },
  { id: 'v5', a: 12.45, b: 14.45, n: 4, lines: ['He never moved.'] },
  { id: 'v6', a: 14.45, b: 18.5, lines: ['The skill builds {the room,}', '{the characters,} {the light,}', 'and {the sound.}'] },
  { id: 'v7', a: 18.5, b: 21.35, lines: ['Change the sentences,', 'get another film.'] },
];
export const NAME = ['No-Camera', 'Pixel Ads'], SUB = 'An agent skill for Claude', CTA = 'Link in bio';
// film time of video-26 for each moment of this video (its own shots, cut on the words)
export function mirrorAt(t) {
  if (t < T.panel) return t + 3.3;
  if (t < T.s3) return t - T.panel + .1;
  if (t < 7.3) return t - 4.05;
  if (t < 8.0) return 3.25 + (t - 7.3) * (.95 / .7);
  if (t < T.s4) return 4.2 + t - 8.0;
  if (t < T.dip) return t - 3.6;
  if (t < T.girl) return t - 2.2;
  if (t < T.s5) return t - .5;
  if (t < T.blue) return t - .05;
  if (t < T.wall) return 10.9 + (t - T.blue) * .35;
  if (t < T.end) return 12.3 + t - T.wall;
  return 10.7 + (t - T.end) * .4;
}
