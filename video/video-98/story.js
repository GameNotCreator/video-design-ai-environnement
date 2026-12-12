// video-98 « Qui frappe ? » — format B (client, 12/12: alternate with a more original format, copying a reference reel's
// structure): one voice line per caption, a side-view room in glowing line art, a pirate captain at the door at 6:00.
// The single source of truth: every time below is derived from the measured voice clips (voice/dur.json).
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';

// measured lengths of voice/frNN.wav and voice/enNN.wav (seconds)
const DFR = [2.294, 2.212, 1.036, 0.892, 1.064, 1.027, 1.04, 1.044, 1.453, 1.383, 1.597, 1.017, 1.213, 1.206, 1.297, 0.721, 0.971];
const DEN = [1.951, 1.602, 1.146, 1.21, 1.092, 0.908, 1.064, 1.033, 1.83, 1.721, 1.501, 1.254, 1.172, 1.464, 1.364, 0.877, 0.958];
// the pause after each line (the reference breathes after the question, after « ten more minutes » and after the sail)
const GAP = [.05, .05, .35, .15, .3, .1, .15, .3, .4, .05, .45, .3, .05, .25, .65, .5, .9];   // the last three lines hold long enough to read

// on-screen captions: a small pill (the start of the sentence) above the big line, as in the reference
const CAPS_FR = [
  ['SI UN CAPITAINE PIRATE', 'FRAPPAIT À TA PORTE'], ['ET TE PROPOSAIT', 'DE REJOINDRE SON ÉQUIPAGE,'], [null, 'TU DIRAIS OUI, HEIN ?'],
  [null, 'IL PASSE DEMAIN.'], [null, 'SIX HEURES DU MATIN.'], [null, 'IL FAIT GLACIAL.'], [null, "T'AS À PEINE DORMI."],
  [null, "TU L'ENTENDS FRAPPER."], ['TU LUI DIS :', 'JUSTE DIX MINUTES.'], ["LE TEMPS QUE T'OUVRES", 'LA PORTE,'],
  ['TOUT CE QUE TU VOIS,', "C'EST SA VOILE."], [null, 'CE SENTIMENT-LÀ ?'], [null, 'RAPPELLE-TOI ÇA DEMAIN'],
  ['RAPPELLE-TOI ÇA DEMAIN', 'QUAND TON RÉVEIL SONNE.'], [null, "C'EST TON RÊVE QUI FRAPPE."], [null, 'SORS DU LIT.'], [null, 'OUVRE LA PORTE.'],
];
const CAPS_EN = [
  ['IF A PIRATE CAPTAIN', 'KNOCKED ON YOUR DOOR'], ['AND ASKED YOU', 'TO JOIN HIS CREW,'], [null, "YOU'D SAY YES, RIGHT?"],
  [null, "HE'S COMING TOMORROW."], [null, 'SIX IN THE MORNING.'], [null, "IT'S FREEZING."], [null, 'YOU BARELY SLEPT.'],
  [null, 'YOU HEAR HIM KNOCK.'], ['YOU TELL HIM,', 'JUST TEN MORE MINUTES.'], ['BY THE TIME YOU', 'OPEN THAT DOOR,'],
  ['ALL YOU CAN SEE', 'IS HIS SAIL.'], [null, 'THAT FEELING RIGHT THERE?'], [null, 'REMEMBER IT TOMORROW'],
  ['REMEMBER IT TOMORROW', 'WHEN YOUR ALARM GOES OFF.'], [null, "THAT'S YOUR DREAM KNOCKING."], [null, 'GET OUT OF BED.'], [null, 'OPEN THE DOOR.'],
];
const D = EN ? DEN : DFR, CAPS = EN ? CAPS_EN : CAPS_FR, P = EN ? 'en' : 'fr';

// clip k (0-based) plays from A[k] to B[k]; its caption holds until the next clip starts
export const A = [], B = [];
{ let t = .12; D.forEach((d, k) => { A.push(t); B.push(t + d); t += d + GAP[k]; }); }
export const CLIPS = D.map((d, k) => ({ id: P + String(k + 1).padStart(2, '0'), a: A[k], b: B[k], pill: CAPS[k][0], big: CAPS[k][1], accent: k === 16 }));
export const capEnd = k => k < 16 ? A[k + 1] : B[16] + GAP[16] - .3;

const card = B[16] + GAP[16];
export const T = { card, logo: card + .25, end: card + (EN ? 2.7 : 3.4) };   // the end card holds until its call to action can be read
export const DUR = +T.end.toFixed(2);

// the shots, each starting on a line (s = first clip, e = clip after the last)
// set: 'side' (the room seen from the side, the dock outside) or 'front' (the open doorway from inside)
const at = k => k === 0 ? 0 : A[k] - .06;
export const SHOTS = [
  { id: 'knock', s: 0, e: 1, set: 'side', cam: [40, -150, 1.6, 1.7] },      // the clock at 5:59, the captain at the door
  { id: 'ask', s: 1, e: 3, set: 'side', cam: [0, -170, .95, .99] },            // wide: the hero, the captain, his ship outside
  { id: 'night', s: 3, e: 4, set: 'side', cam: [-200, -150, 1.12, 1.18] },     // tomorrow: asleep, door shut
  { id: 'six', s: 4, e: 5, set: 'side', cam: [-280, -110, 1.85, 2.0] },        // the clock turns 6:00
  { id: 'cold', s: 5, e: 7, set: 'side', cam: [-200, -150, 1.12, 1.16] },      // freezing, barely slept
  { id: 'hear', s: 7, e: 8, set: 'side', cam: [0, -170, .95, 1.0] },           // the knock
  { id: 'snooze', s: 8, e: 9, set: 'side', cam: [-20, -170, 1.0, 1.04] },         // the phone, 6:02 → 6:10, the captain leaves
  { id: 'door', s: 9, e: 12, set: 'front', cam: [0, -200, 1.45, 1.55] },       // the open door: only his sail, far away
  { id: 'remember', s: 12, e: 14, set: 'side', cam: [-150, -130, 1.45, 1.55] },// tomorrow, the alarm
  { id: 'dream', s: 14, e: 15, set: 'side', cam: [0, -170, .95, .99] },        // the captain knocks again
  { id: 'up', s: 15, e: 16, set: 'side', cam: [-20, -160, 1.05, 1.1] },          // out of bed, the phone locks
  { id: 'open', s: 16, e: 17, set: 'front', cam: [0, -200, 1.3, 1.36] },       // the door opens: the handshake
].map(S => ({ ...S, a: at(S.s), b: S.e < 17 ? at(S.e) : T.card }));
export const shotAt = t => SHOTS.find(S => t < S.b) || SHOTS[SHOTS.length - 1];

// the clock on the nightstand (diegetic time)
export function clock(t) {
  if (t < A[4] + .35) return '5:59';
  if (t < A[8] + .5) return '6:00';
  if (t < A[8] + 1.1) return '6:02';
  if (t < A[12]) return '6:10';
  if (t < A[13] + .2) return '5:59';
  return '6:00';
}
export const RING = t => (t >= A[13] + .2 && t < A[15] + .4);          // the alarm rings from « when your alarm goes off »

// sounds (read by mix.py through events.json)
export const EVENTS = [
  ...CLIPS.map(c => ({ t: c.a, type: 'vo', id: c.id })),
  { t: .35, type: 'knock' }, { t: A[7] + .1, type: 'knock' }, { t: A[14] + .1, type: 'knock' },
  { t: A[4] + .35, type: 'flip' }, { t: A[8] + .5, type: 'flip' }, { t: A[8] + 1.1, type: 'flip' }, { t: A[12], type: 'flip' }, { t: A[13] + .2, type: 'alarm' },
  { t: A[8] + .3, type: 'phone' }, { t: A[9], type: 'door' }, { t: A[15] + .45, type: 'lock' }, { t: A[15] + .1, type: 'rise' },
  { t: A[16], type: 'door' }, { t: A[14], type: 'hit' },
  { t: T.card, type: 'card' }, { t: T.logo, type: 'end' },
];
