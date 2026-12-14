// video-114 « Le mur de diamants » — the reference reel's timing (Dfv6dZtIS7g, 16.0 s, a song, no words): a guy in a hoodie
// scrolls in a little mine gallery, his pickaxe against his leg, the phone light flickering red / blue / yellow; the camera
// pulls out: the whole mountain around his gallery is diamonds. Ours at the end: his phone locks, the music stops, he looks up.
export const SH = [['full', 0, 2.67], ['medium', 2.67, 4.13], ['wide', 4.13, 15.0], ['phone', 15.0, 15.8], ['look', 15.8, 17.0]];
export const FLICK = 2 / 15;   // the reel's light: off, red, blue, yellow, 4 frames each at 30 fps
export const LOCK = 15.22;
export const HOOK = ['He has no idea', "what's behind the wall"];
export const T = { card: 17.0 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: 15.8, type: 'look' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
