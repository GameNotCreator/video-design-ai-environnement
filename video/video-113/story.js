// video-113 « Le petit danseur » — the reference reel's timing (DeHPyfrTeWY, 8.48 s, one shot, no cut): a desk at lamp
// light, a slide on the tablet, a notebook, a pen; a little pink dancer won't leave the notebook, on the reel's song.
// Its beat (measured on its audio): a step every 0.72 s from 0.37 s.
export const BEAT = { t0: .37, p: .72 };
export const LOCK = 6.5;     // ours: the phone on the desk locks (red padlock), the dancer goes back into it
export const T = { card: 8.5 }; T.logo = T.card + .25;
export const DUR = T.card + 3.0;
export const HOOK = 'I want to study but…';   // the reel's own caption, in English
export const EVENTS = [{ t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
