// video-121 « No time » — the reference reel's timing (Dg8ljpPhN-S, 57.72 s, an angry voice over music): a stick figure in a
// dark room drawn in white lines, red for what hurts; every phrase is a new picture (dissolves, no hard cuts) and a caption at
// the top, word by word, white and red. Ours: on « Set a timer » the timer is his phone, and it locks (red padlock); then the
// end card. Times are the reel's (its voice onsets, from Whisper).
export const LOCK = 47.68;
export const T = { card: 57.72 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
// the pictures: [name, start]; each dissolves into the next over XF seconds
export const XF = .25;
export const SCENES = [['question', 0], ['screentime', 1.35], ['nose', 3.6], ['desk', 5.2], ['lazy', 8.3], ['watching', 9.5],
  ['dayclock', 12.25], ['notime', 16.35], ['dunce', 19.5], ['hourglass', 20.6], ['door', 24.4], ['bed', 26.7], ['untouched', 30.1],
  ['battery', 32.25], ['choice', 33.65], ['angry', 35.25], ['freehour', 37.45], ['three', 39.9], ['years', 42.75], ['pull', 44.4],
  ['delete', 45.85], ['timer', 47.3], ['onehour', 48.25], ['week', 49.1], ['excuses', 50.25], ['youclock', 52.0], ['useit', 54.85],
  ['exit', 57.05]];
// the captions: [from, to, [[onset, words, red?], …]]; '\n' starts a second line; a quote is set in the serif italic
export const CAPS = [
  [0, 1.3, [[0, 'NO TIME?']]],
  [1.75, 3.55, [[1.84, '6 HOURS', 1], [2.68, '\nOF SCREEN TIME.']]],
  [3.6, 5.1, [[3.62, 'LYING PIECE'], [4.22, '\nOF SH*T.', 1]]],
  [5.3, 7.05, [[5.36, '“I’m so busy.”', 0, 'q']]],
  [7.2, 8.3, [[7.24, 'BUSY DOING'], [7.76, 'WHAT?', 1]]],
  [8.36, 9.45, [[8.4, 'YOU LAZY'], [8.58, 'F*CK.', 1]]],
  [9.52, 10.25, [[9.56, 'WATCHING']]],
  [10.28, 12.1, [[10.3, 'LIVE THE LIFE']]],
  [12.35, 13.45, [[12.4, 'YOUR DAY.']]],
  [13.5, 14.85, [[13.56, '2 HOURS'], [14.12, 'OF REELS.', 1]]],
  [14.88, 16.3, [[14.9, '1 HOUR'], [15.4, 'OF VIDEOS.', 1]]],
  [16.95, 17.95, [[17.0, 'THE F*CKING'], [17.38, 'BALLS', 1]]],
  [17.98, 19.45, [[18.0, '“NO TIME”?', 1]]],
  [19.55, 20.55, [[19.62, 'DUMBA*S.', 1]]],
  [20.65, 22.15, [[20.8, 'NOT'], [21.26, 'MORE', 1], [21.56, 'TIME.']]],
  [22.18, 24.4, [[22.58, 'STOP'], [22.78, 'WASTING IT.', 1]]],
  [24.7, 26.7, [[25.2, '“I’m tired after work.”', 0, 'q']]],
  [26.75, 28.65, [[27.34, 'NOT TOO TIRED'], [28.02, '\nTO SCROLL.', 1]]],
  [28.68, 30.2, [[28.7, '3 HOURS'], [29.28, 'IN BED.', 1]]],
  [30.9, 32.3, [[31.14, 'THE'], [31.38, 'HARD', 1], [31.68, 'THING.']]],
  [32.6, 33.65, [[32.64, 'NOT'], [32.78, 'TIREDNESS.', 1]]],
  [33.68, 35.2, [[33.96, 'A SH*TTY', 1], [34.32, 'CHOICE.']]],
  [35.3, 37.45, [[35.86, 'WHAT REALLY'], [36.34, '\nPISSES ME OFF', 1]]],
  [37.5, 38.85, [[37.54, 'YOU'], [37.78, 'KNOW.', 1]]],
  [38.9, 39.9, [[38.94, 'ONE'], [39.18, 'FREE', 1], [39.44, 'HOUR.']]],
  [39.95, 42.75, [[39.98, 'WHAT YOU’D DO WITH IT']]],
  [42.85, 44.4, [[42.9, 'YOU’VE KNOWN IT'], [43.4, '\nFOR YEARS.', 1]]],
  [44.5, 45.8, [[44.76, 'TAKE IT'], [45.18, 'BACK.', 1]]],
  [45.85, 47.3, [[45.88, 'DELETE'], [46.16, '\nTHE F*CKING APP.', 1]]],
  [47.33, 48.2, [[47.36, 'SET A'], [47.68, 'TIMER.', 1]]],
  [48.25, 49.05, [[48.28, 'ONE'], [48.54, 'HOUR.', 1]]],
  [49.1, 50.2, [[49.16, 'EVERY'], [49.44, 'SINGLE', 1], [49.72, 'DAY.']]],
  [50.28, 51.95, [[50.32, 'NO F*CKING', 1], [51.02, 'EXCUSES.']]],
  [52.05, 53.3, [[52.12, 'YOU’VE GOT'], [52.7, 'TIME.', 1]]],
  [53.33, 54.8, [[53.36, 'YOU ALWAYS'], [53.94, 'HAD IT.', 1]]],
  [54.88, 57.0, [[54.92, 'NOW'], [55.02, 'USE IT.', 1]]]];
export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
