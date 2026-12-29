// CONTENU : la source unique de vérité du film. Tout ce qui change d'un film à l'autre est ici.
// Les textes d'exemple décrivent un produit imaginaire : remplace-les tous.
export const DUR = 19;
export const PRODUIT = { nom: 'Produit', promesse: 'Une promesse courte', cta: 'Download now', logo: 'assets/logo.png' };

// Une couleur saturée, portée par le héros seulement. Deux températures : froid = problème, chaud = solution.
export const PALETTE = { heros: '#2f9e6b', froid: '#5b7fb8', chaud: '#ffb35c', encre: '#17131c', papier: '#f4ecdc', sol: '#6d5443', mur: '#4d566e' };

// Textes à l'écran : [début, fin, type, texte, qui parle]. Types : hook | dialogue | legende | fin
export const TEXTES = [
  [0.0, 2.9, 'hook', 'Il est 23 h.\nRien n’est fait.'],
  [3.1, 6.9, 'dialogue', 'Encore une vidéo et je m’y mets.', 'Sam'],
  [7.6, 11.0, 'dialogue', 'Bon. Cette fois, je le lance.', 'Sam'],
  [11.6, 15.6, 'legende', 'Une heure plus tard, c’est fini.'],
];

// Beats : [temps, id, ce qui change À L'IMAGE]. scripts/verifier_script.py lit ce tableau.
export const BEATS = [
  [0.0, 'hook', 'le héros est affalé, son téléphone l’éclaire en bleu, la pile de travail attend'],
  [3.0, 'excuse', 'la boîte de dialogue s’ouvre, la pile grandit'],
  [5.2, 'pile', 'la pile grandit encore'],
  [7.4, 'decision', 'le héros se lève, le téléphone disparaît'],
  [9.4, 'bascule', 'la lampe s’allume, la pièce passe du froid au chaud'],
  [11.4, 'travail', 'la pile descend feuille par feuille'],
  [13.6, 'victoire', 'le bureau est vide, le héros lève les bras'],
  [15.8, 'fin', 'carte de fin : logo, promesse, appel à l’action'],
];
export const T = Object.fromEntries(BEATS.map(b => [b[1], b[0]]));

// Sons : posés sur la frame exacte de leur événement (mix.py les lit par events.mjs)
export const EV = [
  { t: 0.05, type: 'notif', gain: .7 }, { t: T.excuse, type: 'dialogue' }, { t: T.excuse + .5, type: 'papier' }, { t: T.pile, type: 'papier' },
  { t: T.decision, type: 'pas' }, { t: T.decision + .2, type: 'dialogue' }, { t: T.bascule, type: 'interrupteur' }, { t: T.bascule + .05, type: 'eclat' },
  ...[0, .35, .7, 1.05, 1.4, 1.75].map(d => ({ t: T.travail + d, type: 'papier', gain: .6 })), { t: T.victoire, type: 'victoire' }, { t: T.fin, type: 'grave' },
];
