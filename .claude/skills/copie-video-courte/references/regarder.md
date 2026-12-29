# Regarder une vidéo comme un monteur

## Trois passages
1. **Sans le son**, planches seulement : que comprend-on ? Écrire l'histoire en une phrase.
2. **Le son seul**, avec `mots.json` : où sont l'accroche, le retournement, l'appel à l'action ?
3. **Image par image** aux endroits qui font l'effet : les 2 premières secondes, chaque transition, la dernière seconde.

## Remplir `decoupage.md`
| Colonne | À écrire | Éviter → préférer |
|---|---|---|
| Cadre | large, moyen, gros ; où est le sujet ; zoom | « bien cadré » → « gros plan, visage à droite, zoom lent avant » |
| Action | état au début → état à la fin | « il parle » → « regarde ailleurs → fixe la caméra sur “trois heures” » |
| Texte à l'écran | mots exacts, taille, couleur, mot qui le déclenche | « un titre » → « 3 HOURS, rouge, sur “hours” » |
| Son | bruit, musique qui coupe, silence | (vide) → « la musique s'arrête 0,4 s avant la chute » |

Un plan qu'on ne sait pas décrire n'a pas été assez regardé : relancer `--images` dessus.

## Lire une transition (planche `--images`)
- Une image nette puis une autre : coupe franche. Durée 0.
- Deux images mêlées sur 6 à 12 vignettes : fondu.
- Traînée floue 3 ou 4 vignettes : balayage. Le bruit d'air commence 2 images avant.
- Même cadre qui grossit d'un coup : coupe « zoom » sur le même plan, le procédé le plus courant en face caméra.
- Un texte qui grandit de 80 à 100 % en 4 images : apparition douce, à refaire en 0,15 s.

## Ce qui fait marcher la vidéo
Noter trois choses **à garder à tout prix** (souvent : la première phrase, le rythme des textes, la chute) et ce qu'on peut changer.

## Quoi couper dans la voix
Couper : la marque d'un concurrent, « abonne-toi à… », un code promo, un nom propre, une date périmée.
Ne pas couper : une hésitation, un rire, un soupir. C'est ce qui prouve que la voix est vraie.
Après une coupe, réécouter 2 s avant et après : la phrase doit rester correcte **et dire la même chose**.
Le passage enlevé raccourcit les plans : `plans_projet.json` donne les nouvelles heures.

## Séparation des voix
- Écouter `fond.wav` : si on y entend des mots, la séparation a fui ; essayer un autre modèle d'`audio-separator`.
- Un léger effet « sous l'eau » disparaît sous une musique à −10 dB. Pas de musique ? Préférer le son d'origine.
- `personnes.json` attribue des **mots entiers** : relire les changements de personne, surtout les « oui » très courts.
