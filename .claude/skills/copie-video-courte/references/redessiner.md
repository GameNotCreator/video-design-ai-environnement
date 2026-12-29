# Redessiner les plans

Le modèle est en dessin 2D (canvas) : rapide sans carte graphique, environ une minute de calcul pour 30 s de film.
Règle de base : chaque image est une **fonction pure du temps**, `render(t)`. Pas d'horloge, pas d'aléatoire non fixé, pas d'animation CSS.

## `decoupage.js`
```js
{ de: 2.53, a: 3.40, scene: 'parle', qui: 'B', cadre: 'gros', vers: 'moyen', sur: 'three hours', titre: [['CE SAMEDI', 74], ['3 HEURES', 128, 'alerte']] }
```
| Scène | Pour refaire |
|---|---|
| `parle` | face caméra, podcast ; la bouche suit les mots |
| `duo` | conversation ; seule la bouche de la bonne personne bouge |
| `bureau` | quelqu'un qui travaille, le soir |
| `telephone` | défilement ; `vitesse` monte = perte de contrôle |
| `objet` | `plante`, `horloge`, `cadenas`, avec `etat: [début, fin]` de 0 à 1 |
| `mots` | texte plein écran |

`A` et `B` règlent peau, cheveux, haut, coupe, lunettes, barbe. Ne **pas** reproduire la tenue et la coiffure exactes de la personne filmée.
Une scène manque ? L'ajouter dans `OBJETS` ou `scene()` : un objet simple, deux états, une seule chose qui bouge.

## Fidélité
- Reprendre `de` et `a` tels quels depuis `plans_projet.json`.
- Un titre tombe sur le mot (`sur`), jamais « à peu près ».
- Même taille relative du sujet, même côté de l'écran, même sens du regard.
- Traduire les textes si la cible parle une autre langue, mais garder la voix et ses sous-titres.
- Changer la palette (`STYLE`) : un fond, un accent, une couleur d'alerte. Ne pas reprendre les couleurs de l'original si elles font sa marque.

## Son (`son.json`)
```json
{ "dur": 31.2, "voix": "voix_projet.wav", "evenements": "events.json", "fin": 28.6,
  "musique": {"fichier": "instrumental.mp3", "drop": 41.0, "revelation": 17.8, "gain_db": -2} }
```
`dur` = `FIN.de + FIN.duree` ; `fin` = `FIN.de`. Voix 8 à 10 dB au-dessus de la musique. 4 à 8 effets, jamais sur un mot.

## Juger la comparaison
Pour chaque colonne de `comparaison.jpg`, noter sur 10 : même idée, même cadre, lisible sur un téléphone, propre.
Refaire tout ce qui est à 7 ou moins, laisser les 9. Deux ou trois tours suffisent.

## Dessins qui ratent souvent
| Problème | Remède |
|---|---|
| Personnage coupé en bas | prolonger le corps sous le cadre |
| Bouche qui bouge dans les silences | `mots_projet.json` décalé : retranscrire la voix coupée |
| Tout bouge en même temps | la caméra **ou** le personnage **ou** le texte |
| Vide au milieu de l'écran | `cadre: 'gros'`, ou un objet |
| Texte sous les boutons de l'application | rester dans x 60–940, y 210–1480 |

Licence : le code de Lemo-Opuscar est libre (MIT), ses textes et certains styles ont leurs propres conditions ; les lire avant un usage commercial.
