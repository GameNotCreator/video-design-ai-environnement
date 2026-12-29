---
name: montage-ugc-ffmpeg
description: >
  Monte des rushs UGC ou face caméra en vidéo verticale prête à publier avec FFmpeg : coupe des silences et des reprises sur les
  mots, titre, sous-titres mot à mot, inserts d'appli, masquage de données privées, musique et effets, carte de fin. Sait aussi
  moduler la voix (ton, timbre, anonymisation) et changer l'apparence d'un personnage : couleur du pull ou des cheveux, barbe,
  lunettes. À utiliser dès qu'on envoie un rush, une prise, une vidéo selfie, un témoignage ou un clip d'avatar IA à monter,
  « coupe les blancs », « mets des sous-titres », « change sa voix », « mets-lui un pull vert / des lunettes ». UGC video editing,
  talking head, jump cuts, captions, voice change. Ne pas utiliser pour une vidéo entièrement animée, pour refaire la vidéo d'un
  autre compte, pour générer une voix off à partir d'un texte, ni pour échanger un visage.
---

# Monter des rushs UGC avec FFmpeg

## Objectif

Rendre une vidéo de 15 à 45 s où la personne reste **elle-même** : on enlève ce qui ralentit, on ajoute ce qui aide à
comprendre sans le son, on ne touche à la voix ou à l'apparence que si on le demande.

## Ce qu'il faut au départ

| Entrée | Si elle manque |
|---|---|
| Rushs (vidéo + son) | Indispensable |
| Le message et le produit à montrer | Les déduire de la transcription, le dire en une ligne |
| Personne **réelle** ou **générée par IA** | **Demander**, seulement si on doit changer sa voix ou son apparence |
| Capture de l'appli, carte de fin, musique | Monter sans, signaler l'endroit où elles iraient |

Outils : `ffmpeg` 6 ou plus, `python3` avec `numpy`. Transcription : `pip install faster-whisper`. Apparence :
`pip install mediapipe opencv-python-headless` (sous Linux sans écran : `apt-get install libegl1 libgles2`).

## Déroulé

1. **Regarder** chaque rush : une planche d'une image par seconde, et toute la transcription.
   Repérer ce qui est privé (voir plus bas) **avant** de monter.
2. **Transcrire** : `transcrire.py rush.mp4 mots.json --langue fr`. Corriger à la main les noms propres.
3. **Couper** : `couper.py proposer rush.mp4:mots.json coupes.json`, relire et corriger `coupes.json` (ordre, reprises, phrase
   d'accroche en premier), puis `couper.py monter coupes.json monte.mp4`.
4. **Réécouter la coupe** : `transcrire.py monte.mp4 verif.json` et comparer au texte voulu. Un mot mangé se répare en
   élargissant `de` ou `a` de 0,05 à 0,1 s. Remplacer `monte.mots.json` par `verif.json` si le recalage est meilleur.
5. **Voix et apparence**, seulement si demandé : [references/voix-et-apparence.md](references/voix-et-apparence.md).
6. **Habiller** : écrire `montage.json` (format en tête de `habiller.py`), lancer
   `habiller.py montage.json sortie/video_v1.mp4`. Choix du titre, des inserts et des sons :
   [references/montage.md](references/montage.md).
7. **Contrôler** puis livrer.

```bash
python3 scripts/transcrire.py rush.mp4 mots.json --langue fr
python3 scripts/couper.py proposer rush.mp4:mots.json coupes.json --pause 0.35
python3 scripts/couper.py monter coupes.json monte.mp4
python3 scripts/habiller.py montage.json sortie/video_v1.mp4 && python3 scripts/controle_video.py sortie/video_v1.mp4 --duree 12-50
```

## Règles de décision

- **Quelle phrase en premier ?** Celle qui crée la tension, même si elle vient du milieu du rush. Le titre dit la même idée en
  moins de mots, dès la première image.
- **Couper ou garder ce silence ?** Garder 0,3 à 0,5 s entre deux idées ; couper au-delà. Garder un silence plus long s'il est drôle ou ému.
- **Trop long ?** Enlever une idée entière. **Jamais accélérer la voix** : on l'entend tout de suite.
- **Deux prises de la même phrase ?** La dernière est souvent la bonne ; vérifier le regard et la fin de phrase.
- **Saut visible à la coupe ?** Alterner le cadrage (`zoom` 1.0 / 1.07) ou poser un insert dessus.
- **L'appli est nommée ?** La montrer à cet instant, au moins 1,2 s.
- **Rush en 24 images/s ?** `--fluide` pour un visage calme ; sinon laisser, les mains rapides laissent des traces.

## Contraintes

- **Vie privée** : nom d'un contact, notification, numéro, sélecteur d'applis, écran d'accueil, adresse, plaque, mineur à
  l'arrière-plan. Couper le plan, ou `masquer`. Le rush brut ne va jamais dans un dépôt public.
- **Personne réelle** : on ne change voix ou apparence qu'avec son **accord écrit pour ce changement**, adulte, non célèbre.
  Pull, cheveux, barbe et lunettes seulement ; ni visage, ni corps, ni âge, ni couleur de peau. Jamais pour lui faire dire autre
  chose, la ridiculiser ou la faire passer pour quelqu'un d'autre. Jamais les vêtements d'un mineur. Un faux avis client est interdit.
- **Personnage généré** : mêmes outils, sans accord, mais **étiquette « contenu IA »** au moment de publier.
- Les mots de la personne ne se réécrivent pas. Une affirmation fausse ou risquée est signalée en une ligne.

## Pannes fréquentes

| Symptôme | Cause et remède |
|---|---|
| Mot avalé ou syllabe coupée | Horodatage trop serré : élargir la coupe, réécouter |
| Bouche en avance ou en retard | Voix remplacée sans recalage : `moduler_voix.py` recale ; décalage de plus de 80 ms = gênant |
| Image terne ou trop contrastée après montage | Plage de couleurs mélangée : garder les réglages BT.709 des scripts |
| Le nouveau pull laisse du noir entre les doigts | Tissu très sombre à l'origine : choisir une couleur cible foncée |
| La couleur clignote | Changement appliqué par morceaux : traiter le clip monté d'un seul tenant |
| Lunettes ou barbe décalées de profil | Visage de profil ou caché : couper le plan ou poser un insert |
| Sous-titres sur la bouche | Les descendre (`y` 1180 à 1400) selon le cadrage |

## Contrôle qualité

- [ ] `controle_video.py` finit sur **PASS**.
- [ ] La voix finale a été transcrite et contient tous les mots voulus.
- [ ] Une planche (une image par plan) a été regardée : titre lisible, bouche libre, inserts au bon mot, rien de privé.
- [ ] Vue sans le son, on comprend le sujet en 3 secondes.
- [ ] Si la voix ou l'apparence a changé : accord noté ou personnage généré, étiquette signalée.

## Ce qu'on livre

`sortie/video_vK.mp4`, `coupes.json` et `montage.json` (pour refaire une version), une planche, et un message court : durée, ce qui
a été coupé, ce qui est masqué, droits de la musique, étiquette IA. Une modification demandée = version suivante, avec
**seulement** ce changement.

## Ressources

- [references/montage.md](references/montage.md) : structure, titres, inserts, sons, commandes FFmpeg utiles. **Étapes 3 et 6.**
- [references/voix-et-apparence.md](references/voix-et-apparence.md) : réglages, accord, limites. **Étape 5.**
- `scripts/mixer.py --effets` : sons intégrés. `assets/polices/` : Poppins (licence OFL).
