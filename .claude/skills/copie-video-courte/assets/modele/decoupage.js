// LE SEUL FICHIER À ÉCRIRE EN PREMIER : un plan par ligne de decoupage.md, aux heures de plans_projet.json.
// scene : parle | duo | bureau | telephone | objet | mots      cadre : large | moyen | gros      vers : cadre à la fin du plan (zoom lent)
// titre : lignes [texte, taille, couleur]. sur : mots DITS qui font apparaître le titre (sinon, au début du plan).
export const FIN = { de: 11.7, duree: 2.6, nom: 'Mon carnet', phrase: 'Une note par semaine.', bouton: 'Télécharger', image: null };   // image : 'assets/icone.png' (vrai logo)
export const STYLE = { fond: '#101418', lueur: '#24343a', encre: '#f4f1ea', accent: '#ffb84d', alerte: '#ff6b4a', bien: '#6fcf97', sous: '#aab4b8' };
export const A = { peau: '#c98f68', cheveux: '#2b2024', haut: '#3f6f8f', coupe: 'court' };
export const B = { peau: '#e8b796', cheveux: '#6b3a22', haut: '#a8553f', coupe: 'long', lunettes: true };
export const PLANS = [
  { de: 0, a: 2.6, scene: 'duo', qui: 'A', cadre: 'moyen', titre: [['COMBIEN DE', 74], ['PLANTES ?', 128, 'accent']] },
  { de: 2.6, a: 5.8, scene: 'parle', qui: 'B', cadre: 'gros', vers: 'moyen', sur: 'died in', titre: [['morte en', 74], ['UNE SEMAINE', 118, 'alerte']] },
  { de: 5.8, a: 7.8, scene: 'duo', qui: 'A', cadre: 'large' },
  { de: 7.8, a: 9.6, scene: 'objet', objet: 'plante', etat: [1, .1], titre: [['arrosée', 74], ['CHAQUE JOUR', 118, 'accent']] },
  { de: 9.6, a: 11.7, scene: 'parle', qui: 'B', cadre: 'moyen', vers: 'gros', sur: 'love', titre: [["c'était", 74], ["DE L'AMOUR", 118, 'bien']] },
];
export const EV = [{ t: 2.6, type: 'whoosh', gain: .5 }, { t: 7.8, type: 'papier', gain: .6 }, { t: 11.7, type: 'eclat', gain: .7 }];
