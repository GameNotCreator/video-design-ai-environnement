// video-118 « One last dance » — the reference reel's timing (Dg0TzqBTSP2, 15.68 s, one continuous shot): the grade card
// (0–3.2), the title (2.0–5.5), the night as a timelapse with its double exposures (3.2–11.6), then the clean timelapse.
export const CARD = [[0.0, 'EXAM 1', '89.6 / 100.0'], [0.5, 'EXAM 2', '76.0 / 100.0'], [1.5, 'Exam 3', '45.0 / 110.0']];
export const ROOM = 3.2;        // the blurred card gives way to the room
export const CLEAN = 11.6;      // the double exposures stop
export const LOCK = 11.85;      // ours: his phone on the desk locks (red padlock)
// the desk clock, minutes after 22:00, as the reel's clock reads it
export const CLOCK = [[3.4, 34], [7.0, 75], [8.0, 201], [9.5, 339], [10.5, 432], [11.0, 579], [11.5, 602], [15.0, 764], [15.7, 796]];
// the commentary (Whisper), one line per phrase
export const SUBS = [[1.8, 3.3, 'Texas at Ohio State,'], [3.3, 5.6, 'rematch of the college football playoff semi-final.'],
  [5.7, 8.0, 'Sarkisian’s gonna take his team up to the Shoe'], [8.0, 10.1, 'and face the defending national champions,'],
  [10.1, 11.7, 'the Ohio State Buckeyes.'], [11.8, 13.55, 'Oh, I cannot wait for this game.'], [13.6, 15.6, 'This game is gonna be absolutely epic.']];
export const T = { card: 15.7 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
