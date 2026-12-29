# Changer la voix ou l'apparence

## D'abord : a-t-on le droit ?
| Personne | Voix | Pull, cheveux, barbe, lunettes | Visage, corps, peau, âge |
|---|---|---|---|
| Générée par IA | oui, étiquette IA | oui, étiquette IA | hors de ce skill |
| Réelle, adulte, accord écrit pour ce changement | oui | oui | non |
| Réelle, sans accord, ou célèbre | non (sauf l'anonymiser à sa demande) | non | non |
| Mineure | non | non, jamais les vêtements | non |

Écrire l'accord dans le dossier du projet : qui, quoi, pour quel usage, date. `apparence.py` le demande (`--accord`).
Refuser aussi, même avec accord : faire passer la personne pour quelqu'un d'autre, inventer un avis client, la dégrader.

## Voix
| Besoin | Commande |
|---|---|
| Nettoyer, donner de la présence | `moduler_voix.py e.mp4 v.wav --reglage clair` |
| Plus posée, plus grave, crédible | `--ton -2 --reglage chaleureux` |
| Quelqu'un d'autre (personnage) | `--ton -3.5 --timbre -2.5`, ou vers le haut `--ton 3 --timbre 2` |
| Effet téléphone, radio | `--reglage telephone` ou `radio` |
| Protéger un témoin | `--anonyme`, puis retirer noms et lieux du texte. Un simple décalage se défait : pour un risque réel, refaire la phrase avec une autre voix |

Le **ton** seul donne un effet de dessin animé ; ton et timbre ensemble donnent une autre personne. Au-delà de ±5, on entend
l'effet. Faire écouter deux réglages plutôt qu'en défendre un.

Pour un changement plus fort sur un **personnage généré** : un modèle de conversion libre (par exemple Chatterbox VC) garde le jeu
et le rythme. Donner comme voix cible une voix **de synthèse**, jamais l'enregistrement d'une vraie personne. Il faut plusieurs
Go de téléchargement et une minute de calcul par clip ; vérifier la durée, puis réécouter avec `transcrire.py`.

La voix remplacée doit garder sa durée et tomber sur les lèvres. Dans la vie, les lèvres bougent une trentaine de millisecondes
avant le son : une voix en avance de 100 ms se voit.

## Apparence
1. Régler sur **une image** : `apparence.py monte.mp4 essai.jpg --image 2.0 --personne generee --pull "#1f5f4a" --lunettes rondes`.
   Essayer sur trois instants : de face, tête tournée, main devant le visage.
2. Lancer sur le clip **monté** (pas sur les rushs) : on ne calcule que ce qu'on garde. Environ 1 s de calcul par image.
3. Regarder une planche à 2 images par seconde, puis la vidéo en entier.

| Option | Marche bien | Limite |
|---|---|---|
| `--pull` | Tissu uni, clair ou moyen | Noir vers couleur vive : reste sombre entre les doigts. Un logo imprimé reste visible |
| `--cheveux` | Rester à deux tons près | Brun foncé vers blond : peu crédible |
| `--barbe courte` | Visage de face, menton visible | De profil elle s'arrête net ; `pleine` convainc rarement en gros plan |
| `--lunettes` | De face à trois quarts | De profil les branches flottent |

Changer une ou deux choses, pas quatre : c'est l'accumulation qui se remarque. Même personnage dans plusieurs vidéos : noter ses réglages exacts.

Un vêtement différent (col, manches, capuche) n'est pas une couleur : il faut un générateur vidéo, hors de ce skill.
