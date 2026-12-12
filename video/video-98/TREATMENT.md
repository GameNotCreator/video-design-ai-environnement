# video-98 « Qui frappe ? » — traitement (format B)

- **Format** : la copie de structure demandée par le client (référence The Second Frame) : une ligne de voix off par
  sous-titre, gros sous-titres en capitales en haut (une pastille pour le début de phrase), une chambre vue de côté en
  dessin au trait lumineux sur fond noir, des personnages blancs sans visage. Trois temps (le chapitre du créateur :
  Ask / Change / Land) : la question (tu dirais oui ?), le choix (dix minutes), le résultat (la voile qui s'en va), puis
  le retournement (demain, c'est ton rêve qui frappe) et l'ordre final.
- **Style** : pas le pixel art hd-2d cette fois : le client demande de copier la vidéo « exactement ». Une seule couleur
  saturée, le rouge du chapeau du capitaine (et du cadenas du téléphone) ; le dernier sous-titre en jaune pâle comme la
  référence.
- **Hook** : « Si un capitaine pirate frappait à ta porte » à l'écran dès la première image et dit en 2,5 s
  (≤ 3 s, 7 mots). hookscore EN 37,8 (< 50) : c'est la phrase de la référence, gardée à la demande du client.
- **Beats** (v2, FR 30,0 s ; chaque ligne commence quand la référence la dit, sinon dès que la précédente est lisible) :
  0,1 question à la porte (5:59) · 2,5 plan large, le bateau · 6,1 la nuit d'avant · 7,1 6:00 · 10,7 on frappe · 12,0
  « dix minutes » : le téléphone, 6:02, 6:10, le capitaine repart · 14,3 la porte : la musique s'arrête, la voile au
  loin, puis plus rien · 21,3 « quand ton réveil sonne » : l'alarme de la référence, le capitaine revient · 22,7 il
  frappe · 24,4 il se lève, le téléphone se verrouille · 25,3 la porte s'ouvre · 26,4 la musique revient · 26,6 écran de fin.
- **Sous-titres** : ce sont la barre de sous-titres (chaque sous-titre = une ligne dite) ; readcheck.mjs ne les
  chronomètre pas (règle de la bibliothèque) ; v2 : chaque sous-titre reste au moins le temps de le lire à 16 caractères
  par seconde (règle dans story.js). Zone sûre : texte centré en x = 500, largeur ≤ 880 px, y 280–460.
- **Son** (v2, demande du client du 12/12 : « teste la voix » et « utilise le même son que lui ») :
  - musique : celle de la référence, « meaningful love (instrumental) » de Silo & Steven Cranberry (INLOVE, ScarScheme
    Records, 2026 ; reconnue par Shazam, le reel la prend à 1:51,5 du morceau). YouTube refuse le téléchargement depuis
    le cloud, donc elle est sortie du son du reel lui-même, voix retirée (MDX-Net Inst HQ 3, onnxruntime ; Whisper
    n'y entend plus que « Music »), avec les coupes du créateur : posée 1:1 sur le film, elle s'arrête sur la porte,
    son réveil sonne sur « réveil » et elle revient après « Ouvre la porte » ; après 27,3 s elle continue sur la mesure
    qui correspond (5,37 s) et s'éteint sous l'écran de fin. Niveau comme la référence : ~4 dB sous la voix ;
  - voix : testée contre celle de la référence (hauteur médiane 201 Hz, formants aigus). ff_siwis (FR, 208 Hz) est dans
    le même registre et reste ; am_michael (EN, 119 Hz) était trop grave : remplacée par af_heart (198 Hz, la voix la
    mieux notée de Kokoro ; af_sarah est un peu plus proche mais de moindre qualité) ; asr_check EN : 0 erreur ;
  - bruitages gardés : la mer, trois coups frappés (trois fois), l'horloge, le téléphone, la porte, le cadenas ; l'alarme
    synthétisée est retirée (celle de la référence est dans la musique).
- **Produit** : rien d'inventé : le téléphone qu'il regarde au lit, puis verrouillé quand il se lève ; la légende dit
  ce que fait WeLockIn (facts.md).
- **v3** (12/12) : une seule version, en anglais, sur la bande-son d'origine du reel (voix + musique + alarme) ; chaque
  ligne commence au mot près où la voix du reel la dit ; « OPEN THE DOOR! » tient 1 s avant l'écran de fin (29,5 s).
  Rythme des sous-titres : celui de la voix du reel ; « REMEMBER IT TOMORROW » (21 car./s seul) reste ensuite dans la
  pastille au-dessus de la ligne suivante (2,7 s à l'écran en tout) ; « THAT FEELING RIGHT THERE? » 17,1 car./s.
