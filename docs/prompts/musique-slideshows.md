# Musique des slideshows TikTok : prompt pour ChatGPT

Demande du client du 25/12 (`docs/strategie.md` §0t), version 100 % automatique : l'agent choisit, le client ne valide aucune musique. À coller tel quel ; l'agent des slideshows peut aussi le lire ici.

## Le prompt

```text
Nouvelle règle pour les slideshows WeLockIn : sur TikTok, chaque slideshow part avec une musique. Tu fais tout, tout seul : la recherche, le choix, la pose et l'amélioration. Ne me demande jamais de choisir ou de valider une chanson.

1. LA RÈGLE QUI NE SAUTE JAMAIS
- Chaque slideshow TikTok programmé avec le connecteur Metricool a tiktokData.autoAddMusic = true. TikTok ajoute alors une musique lui-même. Les slideshows du 25/12 sont partis sans : c'est l'erreur à ne plus refaire.
- Après chaque programmation, relis le post avec getScheduledPosts et vérifie ce champ. S'il manque, corrige-le tout de suite.
- Comptes concernés : les TikTok de Welockin, Welockin2 et Welockin3. Sur Instagram et Facebook, publie sans musique : le connecteur ne peut pas en mettre sur un slideshow. N'y passe pas de temps.

2. TA PROPRE CHANSON, dès que tu as un navigateur
- Le connecteur ne permet pas de nommer une chanson. Le site de Metricool, oui, dans le Top 100 des tendances TikTok.
- Si tu as un navigateur où ma session Metricool est déjà ouverte : programme d'abord avec le connecteur, puis ouvre le lien du post (plannerUrl), va dans les réglages TikTok, coupe « Add random music », clique « Add music », prends ta chanson et enregistre. La publication automatique reste activée. Vérifie à l'écran que la chanson est bien là.
- Si ce n'est pas possible (pas de navigateur, session fermée, bouton absent) : garde autoAddMusic, continue sans me déranger et note « auto » dans le journal. Ne me demande jamais mon mot de passe.
- La première fois que tu poses une chanson, relis le post avec getScheduledPosts. Si un champ musique apparaît dans tiktokData, essaie-le avec le connecteur sur le slideshow suivant, puis relis. S'il marche, utilise-le à la place du navigateur.
- Une fois la chanson posée, ne modifie plus ce post avec le connecteur : elle pourrait sauter.

3. LA RECHERCHE, chaque lundi, seulement si tu peux poser ta propre chanson
- Relève la musique des posts étudiants de moins de 30 jours, d'abord les slideshows : #studytok, #studytips, #exams, #revision, #unilife, #lockin, surtout au Royaume-Uni et aux États-Unis. Vise 50 posts de 15 comptes.
- Une méthode qui marche : yt-dlp --flat-playlist --playlist-end 60 -J "https://www.tiktok.com/@compte" donne le titre, l'artiste et les vues. Comptes lisibles le 25/12 : medschoolbro, savemyexams, quizlet, cognitoedu, brainly, studdyai. Ajoutes-en d'autres, surtout des petits comptes qui font des slideshows.
- Note chaque chanson sur 100 :
  40 points, les vues : vues du post divisées par la médiane du compte. 2 fois plus, c'est bien. 5 fois plus, c'est fort. Les vues brutes trompent, un gros compte en fait toujours beaucoup.
  30 points, la niche : le nombre de comptes étudiants différents qui l'utilisent. Moins de 3, ce n'est pas encore une tendance étudiante.
  20 points, l'ambiance avec les images.
  10 points, la fraîcheur : elle monte cette semaine.
- Garde les 10 meilleures qui sont dans le Top 100 de Metricool. Si aucune n'est vraiment étudiante, prends dans ce Top 100 celle qui va le mieux avec les images.
- N'invente jamais un titre ni un chiffre. Une page qui ne s'ouvre pas, c'est « non vérifié ».

4. LE CHOIX, pour chaque slideshow
- Regarde les 3 images, le titre et la légende, puis décide de l'ambiance : calme pour une méthode, tension légère pour un examen demain, énergie pour « lock in ». On doit pouvoir lire les images en écoutant.
- Jamais la même chanson deux fois en 7 jours sur un compte, ni sur deux comptes le même jour.

5. TU T'AMÉLIORES SEUL
- Tiens un journal dans docs/stats/musiques-slideshows.csv, sur main : date, compte, slideshow, chanson, artiste, ambiance, mode (auto ou choisie), vues à 7 jours, médiane du compte, rapport entre les deux.
- En mode auto, lis après publication la chanson que TikTok a mise, avec la même commande yt-dlp sur notre compte. « original sound » sans artiste veut dire qu'il n'y a pas de musique : cherche pourquoi et corrige le suivant.
- Chaque lundi, relis-le avant de choisir. Une ambiance au-dessus de la médiane sur 3 posts : fais-en plus. En dessous 3 fois de suite : arrête-la. Garde 1 slideshow sur 5 pour tester autre chose.
- Compare « auto » et « choisie ». Si, après 10 posts de chaque, ta sélection ne fait pas mieux, reste en « auto » et arrête la recherche.
- Tu peux changer les points, les ambiances et la liste de comptes. Tu ne changes jamais seul ces limites : uniquement des chansons du Top 100 de Metricool, car on fait la promo d'une app et un son pris ailleurs peut être coupé ; pas de paroles vulgaires ; pas de chanson de Noël après le 26/12 ; un seul slideshow par compte et par jour, à 18:00 ; mon accord pour chaque version sur Instagram officiel uniquement. Depuis le 1er janvier 2027, TikTok et Facebook officiels sont automatiques.
- Chaque lundi, écris-moi 3 lignes : ce que tu as mis, ce qui a marché, ce que tu changes. Rien à valider de mon côté.

POUR COMMENCER
- Welockin, du 26 au 29/12 : déjà programmés avec la musique automatique (C021, C022, C002, C005). N'y touche pas et n'en ajoute pas.
- Welockin2 et Welockin3 : rien n'est programmé après le 25/12. Tes prochains slideshows partent avec musique.
```

## Ce qui a été vérifié le 25/12

- **Les slideshows TikTok du 25/12** (Welockin2 et Welockin3) ont été programmés sans `autoAddMusic` ; TikTok affiche « original sound » sans artiste sur celui de Welockin3. Ceux de Welockin du 26 au 29/12 l'ont.
- **Le navigateur d'un agent dans une tâche planifiée** : non confirmé, les sources se contredisent. D'où le repli automatique.
- **Connecteur Metricool** : `tiktokData.autoAddMusic` (oui ou non), aucun champ pour nommer une chanson. `instagramData.audioConfiguration` : Reels seulement.
- **Aide de Metricool, lue par la recherche web** (site bloqué depuis le cloud) : Top 100 par pays et genre, ouvert aux comptes personnels depuis décembre 2026.
  D'anciennes pages disent encore « Business seulement ». Musique et musique au hasard ne se cumulent pas.
- **Type de compte TikTok**, déduit des enregistrements que Metricool ne reçoit que des comptes Business : Welockin et Welockin2 Business, Welockin3 personnel.
- **Mesure sur 10 comptes liés aux études, 465 posts depuis le 01/10** (yt-dlp) : 85 % n'ont pas de chanson (leur propre son, ou rien), les 22 posts photo compris. Aucune chanson
  n'est commune à deux comptes. Les gros écarts avec musique (piano, jazz calme, pop légère) sont des posts isolés : ils ne prouvent rien sur la musique.
- **Nos comptes** : 0 % des vues TikTok viennent du son (Welockin en décembre, Welockin2 depuis le 15/12). La musique est un plus, pas le levier principal.
