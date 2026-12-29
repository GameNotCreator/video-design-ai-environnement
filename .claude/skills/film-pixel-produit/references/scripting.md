# Écrire un film pixel qui vend

## Sommaire
1. De la demande à l'idée · 2. Structures · 3. Hook · 4. Beats · 5. Texte et voix · 6. Fin · 7. Exemple complet

## 1. De la demande à l'idée

Remplir ces quatre lignes avant tout. Si l'une est vague, le film le sera.

- **Qui, à quel moment ?** Une personne et une heure, pas une cible : « une infirmière, 6 h, fin de garde », pas « les soignants ».
- **Qu'est-ce qui coince, en un objet ?** Une pile, un compteur, une porte, une file. Cet objet sera l'état que le spectateur suit.
- **Quel geste unique fait le produit ?** Un verbe : verrouille, trie, rappelle, livre.
- **Qu'est-ce qui a changé dans la pièce ?** Visible en une image arrêtée.

Une idée par film. Un deuxième argument = un deuxième film.

Ce qui accroche le mieux : un **être vivant** qui attend ou qui peut perdre quelque chose (un ami, un parent, un animal), une
émotion simple ou une image légèrement irréelle. Ce qui accroche le moins : un objet ou un système tout seul, une blague sans
enjeu, une démonstration d'interface.

## 2. Structures (en proposer trois, en garder une)

| Structure | Convient quand | Piège |
|---|---|---|
| **Avant, geste, après** | Le produit change un état visible | L'après doit réutiliser le cadre de l'avant, sinon on ne voit pas la différence |
| **Deux vies en parallèle** (écran coupé, même personne, un seul choix différent) | Le bénéfice met du temps à venir | Garder les deux moitiés identiques sauf le choix |
| **« Est-ce qu'on peut tricher ? »** : le héros essaie de contourner le produit, échoue | Produit fondé sur une contrainte ou une garantie | Trois tentatives au plus, de plus en plus drôles |
| **Trois étapes** | Un mode d'emploi court | Une action par étape, 5 s chacune |
| **L'objet qui parle** (le téléphone, la pile, le chat) | Le problème est banal | Il lui faut un vrai désir, pas un discours |
| **Boucle** : la dernière image rejoint la première | On vise la relecture | La carte de fin casse la boucle : la mettre dans le décor |

## 3. Hook (0 à 3 s)

8 mots au plus, écrits **dès la première image** et dits si le film a une voix. Il nomme une situation, pas un produit.

| Éviter | Préférer | Pourquoi |
|---|---|---|
| « Découvrez notre nouvelle application » | « Il est 23 h. Rien n'est fait. » | Une situation, une heure, une tension |
| « Êtes-vous fatigué de procrastiner ? » | « Il a juré : une seule vidéo. » | La question ouverte se zappe ; la promesse intenable donne envie de voir la chute |
| « 5 conseils pour… » | « Le chat attend depuis 14 h. » | On veut savoir ce qui arrive au chat |

Écrire dix hooks, garder celui dont l'**image** est la plus claire. Vérifier que l'image seule, sans le texte, pose déjà la question.

## 4. Beats

Un beat = un instant et **ce qui change à l'image**. Huit au plus pour 20 à 25 s.

| Temps (film de 24 s) | Rôle |
|---|---|
| 0 | Situation, hook, objet du problème dans le cadre |
| 1–5 | Premier changement visible : ça empire |
| 5–8 | L'excuse, la tentation, la mauvaise habitude |
| 8–10 | Le geste avec le produit |
| 10–13 | La bascule : lumière, son et décor changent ensemble. Le moment fort de la musique tombe ici |
| 13–17 | La conséquence, dans le même cadre qu'au début |
| 17–20 | La chute : un détail drôle ou tendre |
| 20–24 | Carte de fin tenue 2 s ou plus |

Entre deux beats, 2 s est confortable, 3 s est la limite avant la bascule. La révélation **se voit** : si elle a besoin d'une
phrase pour être comprise, revoir l'image.

Un détail qui donne envie de regarder à nouveau (un chat qui change de place, une horloge, une affiche) coûte peu et rapporte.

## 5. Texte et voix

- Temps à l'écran : nombre de lettres ÷ 15, plus une seconde. `verifier_script.py` le calcule.
- Un seul texte à la fois. Une boîte de dialogue pour ce que dit un personnage, une légende pour le narrateur.
- Phrases de bouche : courtes, verbes simples, une idée. Lire à voix haute ; ce qui accroche la langue se réécrit.
- À bannir : « révolutionnaire », « boostez », « libérez votre potentiel », les tirets longs, les triplets d'adjectifs.
- Voix à vitesse naturelle, 0,3 à 0,5 s de silence entre les phrases. Une image forte peut se passer de voix.
- Produit avec une offre payante : « gratuit à télécharger », pas « gratuit ».

## 6. Fin

Logo officiel, une promesse de quatre à six mots, une action. Bouton de magasin officiel non modifié s'il s'agit d'une appli.
Pas de liste de fonctions, pas de « abonnez-vous ».

## 7. Exemple complet (produit imaginaire : un arrosoir connecté)

**Phrase-résumé** : une plante presque morte est sauvée pendant que son propriétaire est en voyage.

| t | Image | Texte | Son |
|---|---|---|---|
| 0 | Appartement vide, plante penchée, une feuille au sol, valise à la porte | « Parti dix jours. Et elle ? » | porte |
| 2,6 | Le soleil traverse la pièce, une deuxième feuille tombe | | tic, feuille |
| 5 | L'ombre avance, la terre se craquelle | plante : « Il a dit : à demain. » | craquement |
| 7,6 | L'arrosoir s'allume, lumière bleue | | bip doux |
| 9 | L'eau coule, la tige se redresse d'un coup de pose | | eau, moment fort de la musique |
| 11,6 | Jour, nuit, jour : une fleur s'ouvre | « Jour 10. » | carillon |
| 14 | La porte s'ouvre, il regarde la plante, plus grande que lui | lui : « … Elle a grandi, non ? » | |
| 17 | Carte de fin | nom, « Elle boit sans toi. », action | note grave |

Pourquoi ça marche : un être vivant peut mourir, l'objet du problème est la plante elle-même, le produit fait un seul geste, et
la chute (elle est plus grande que lui) se voit sans le son. « 10 jours » est un fait du scénario ; « économise 30 % d'eau »
aurait demandé une source.
