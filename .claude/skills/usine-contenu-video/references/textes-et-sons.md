# Hooks, descriptions, diaporamas, sons

## Hook
Huit mots au plus, trois secondes, écrit dès la première image. Une situation que la personne reconnaît, pas un sujet.

| Éviter | Préférer |
|---|---|
| « Comment mieux s'organiser ? » | « J'ai rendu mon mémoire à 23 h 58. » |
| « 5 astuces pour mieux travailler » | « Tu relis le même paragraphe depuis 20 minutes ? » |
| « Notre appli est enfin là » | « Il a juré : une seule vidéo. » |

Formes qui tiennent : l'aveu, la question fermée (« A ou B ? »), le délai, l'objet qui attend, « envoie ça à l'ami qui… ».
Un sujet se publie à **son heure** : la nuit blanche le soir, le réveil le matin.

## Description
1. Première ligne = une raison de lire, visible avant « … plus » (environ 125 caractères). Elle ne répète pas le hook.
2. Une à trois lignes. Une seule mention du site ou du produit.
3. Trois à cinq hashtags : un large, deux de niche, un précis. Pas de `#fyp` ni `#viral`.
4. Les mots que le public tape dans la recherche, dans une phrase normale.
5. Langue de la vidéo. Pas de tiret long ni de vocabulaire de brochure.

**Éviter** : « Découvrez comment booster votre productivité avec notre solution innovante ! 🚀 #viral »
**Préférer** : « Il s'était dit "je commence à 20 h". On connaît tous la suite. #revision #partiels #etudiant »

Réponse à prévoir sous le post : la vraie question que la vidéo va provoquer.

## Diaporama
Trois images suffisent : **couverture** (3 ou 4 lignes courtes, une photo lisible), **trois gestes** (un titre, une phrase chacun),
**fin** (une phrase à garder, une action). Un diaporama se lit : un geste doit être faisable ce soir, sans acheter quoi que ce soit.

- Texte dans la photo : dégradé sombre dessous, jamais directement sur un visage ou une zone claire.
- Marge droite de 140 px : les boutons de TikTok s'y posent.
- Couverture, titre et légende différents d'un diaporama à l'autre, même quand le thème revient.
- `diaporama.cjs` refuse un texte qui déborde : raccourcir la phrase, ne pas réduire la police.
- Photos : les siennes, une banque libre, ou une image générée. Une image trouvée sur Pinterest sert d'inspiration, pas de fond.

## Son
Tenir un catalogue (`musiques.csv`) : durée, BPM, moments forts, humeur, droits, déjà utilisé dans.

1. `musique.py analyser dossier/` mesure tout le dossier.
2. `musique.py choisir --revelation 10 --duree 24 --humeur tendu` propose trois morceaux dont le moment fort peut tomber sur la
   bascule de la vidéo, en commençant par les moins utilisés. **Écouter** avant de décider : la mesure ne juge pas le goût.
3. Couper à l'intérieur du morceau, sur un premier temps. Pas deux fois de suite le même son.
4. Noter l'usage (`musique.py utilisee`) et la source.

| Droits | Organique | Pub |
|---|---|---|
| Libre, ou licence achetée | oui | oui, si la licence le dit |
| Son de la bibliothèque de la plateforme | oui, sur cette plateforme | non |
| Musique commerciale copiée | risque de vidéo muette : le dire | non |

Mixage : −14 LUFS, crête sous −1 dBTP, musique 8 à 10 dB sous la voix.

Pour savoir si un son aide : le relever à J+7 et comparer à la médiane du compte, avec au moins trois posts par son.
