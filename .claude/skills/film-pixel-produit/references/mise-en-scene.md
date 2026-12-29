# Mise en scène pixel : ce qui sépare un vrai film d'une démo

## Lumière (le vrai sujet du style)
- Deux températures : froid pour le problème, chaud pour la solution. La bascule du film est un changement de lumière.
- Chaque lumière a une source visible (lampe, fenêtre, écran). Un même niveau pilote la matière, la source et le halo.
- Toujours une lumière douce à 2 m **devant** le héros : la face avant d'un sprite ne reçoit rien d'une lumière de dos.
- Remonter les tons moyens des scènes de nuit. Vérifier la planche sur un écran peu lumineux : le héros et l'objet doivent se lire.
- L'encre la plus sombre est colorée, jamais noire pure.

## Couleur
- Une seule couleur saturée, portée par le héros, absente des décors. Le petit personnage se retrouve ainsi dans un plan large.
- Un accent de marque peut être cette couleur. Deux accents se battent.

## Personnages
- Grilles de 20 à 30 pixels de haut. Une pose = un nouveau dessin échangé d'un coup ; jamais d'étirement ni de fondu entre deux poses.
- Marche à 6–10 images/s, repos à deux images par seconde, clignement toutes les 3 s. Tout le reste (caméra, lumière) glisse à chaque image.
- L'expression tient en trois pixels : bouche, sourcils, yeux fermés. Exagérer la posture plutôt que le visage.
- Quatre personnages ou plus dans le même décor : échelle d'environ 0,8, sinon ils se masquent.
- Le héros fait au moins un quart de la hauteur dans les moments clés, un huitième dans un plan large.

## Caméra
- Toujours en plongée, comme au-dessus d'une maquette. Trois à six clés, courbe monotone, pas de dépassement.
- Avancer pour l'intime, reculer pour la conséquence, revenir au premier cadre pour montrer ce qui a changé.
- Bande nette sur le héros, haut et bas flous : c'est elle qui donne l'effet maquette. Le modèle le fait en CSS, presque gratuitement.
- Aucun objet de premier plan ne passe devant le héros, le produit ou l'objet du problème.

## Mouvement
- Une seule chose bouge au premier plan. Accélérations douces, aucun rebond.
- Un secousse d'écran seulement pour un vrai choc.

## Texte
- Hook à 90 px ou plus, dialogue et légende à 58 px ou plus (pour 1080 de large).
- Texte dans le tiers haut ou dans la bande y 1130–1400, jamais sur le visage.
- Dans une autre langue, relancer la vérification : l'allemand et l'espagnol débordent là où l'anglais tient.

## Son
- Chaque effet est posé sur l'image exacte de son événement : la liste `EV` de `contenu.js` est lue par le mixeur.
- Le moment fort du morceau tombe sur la bascule : régler `drop` (seconde du morceau) et `revelation` (seconde du film). Avant,
  la musique est étouffée ; 0,16 s de silence juste avant rend le choc deux fois plus fort.
- Couper le morceau de l'intérieur, sur un premier temps, plutôt que de baisser le volume.
- Voix 8 à 10 dB au-dessus de la musique. −14 LUFS au total, crête sous −1 dBTP.
- Un film sans musique mais avec des sons justes vaut mieux qu'une boucle de stock.

## Grille de note (sur 10, par plan)
| Critère | 9–10 | 7 ou moins : refaire |
|---|---|---|
| Lisible | On comprend l'image en une demi-seconde, téléphone à bout de bras | Il faut chercher le héros ou l'objet |
| Rythme | Un état nouveau dans les 2 s | On attend |
| Continuité | Même décor, même héros, même lumière logique | Un objet saute, une ombre change de côté |
| Hook | L'image pose la question sans le texte | Le texte fait tout le travail |
| Marque | Un accent, les vrais mots, le vrai logo | Générique : on pourrait changer le nom du produit sans rien voir |
