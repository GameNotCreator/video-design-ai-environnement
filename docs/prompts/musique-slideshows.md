# Musique des slideshows TikTok : prompt pour ChatGPT

Demande du client du 25/12 (`docs/strategie.md` §0t). À coller tel quel ; l'agent des slideshows peut aussi le lire ici.

## Le prompt

```text
Nouvelle règle pour les slideshows WeLockIn : chaque slideshow TikTok a une musique choisie exprès, en tendance chez les étudiants. Plus de musique au hasard.

CE QUI EST POSSIBLE (vérifié le 25/12)
- TikTok : sur le site de Metricool, on choisit une chanson dans le Top 100 des tendances TikTok, avec des filtres par pays et par genre. Le connecteur Metricool, lui, ne sait mettre qu'une musique au hasard (autoAddMusic).
- Instagram : pas de musique possible sur un slideshow programmé, seulement sur les Reels. Publie-les sans musique. Le connecteur n'a rien non plus pour Facebook.
- On fait la promo d'une app : prends uniquement des chansons de ce Top 100 ou de la bibliothèque commerciale de TikTok. Un tube pris ailleurs peut être coupé, même s'il est viral.
- Comptes concernés : les TikTok de Welockin, Welockin2 et Welockin3. Welockin4 n'a pas de TikTok.

1. LA RECHERCHE, chaque lundi
- Cherche sur TikTok les posts étudiants de moins de 30 jours, d'abord les slideshows, avec #studytok, #studytips, #exams, #revision, #unilife et #lockin. Vise 50 posts de 15 comptes différents, surtout au Royaume-Uni et aux États-Unis.
- Pour chaque post, note : lien, compte, vues, vues habituelles du compte (la médiane de ses 10 derniers posts), titre et artiste de la musique.
- Regarde aussi les chansons en tendance dans le TikTok Creative Center (Royaume-Uni, 7 et 30 derniers jours), avec le filtre des musiques autorisées aux entreprises s'il existe.
- N'invente aucun chiffre ni aucun titre. Si une page ne s'ouvre pas, dis-le et écris « non vérifié ».

2. LE CLASSEMENT, note sur 100
- 40 points, les vues : vues du post divisées par les vues habituelles du compte. 2 fois plus que d'habitude, c'est bien. 5 fois plus, c'est fort. Les vues brutes seules trompent : un gros compte fait toujours beaucoup de vues.
- 30 points, la niche : le nombre de comptes étudiants différents qui utilisent la chanson. À moins de 3 comptes, ce n'est pas encore une tendance étudiante.
- 20 points, l'ambiance : on doit pouvoir lire les 3 images en l'écoutant. Préfère le calme, le piano, le lo-fi ou peu de paroles.
- 10 points, la fraîcheur : elle monte cette semaine, elle ne redescend pas.
- Éliminatoire : absente du Top 100 de Metricool, paroles vulgaires, ou chanson de Noël après le 26/12.
Garde les 10 meilleures. Si aucune chanson n'est vraiment étudiante, dis-le, et prends dans le Top 100 celle qui va le mieux avec l'ambiance.

3. LE CHOIX, pour chaque slideshow
- Associe la chanson au sujet : calme pour une méthode, tension légère pour un examen demain, énergie pour « lock in ».
- Jamais la même chanson deux fois en 7 jours sur un compte, ni sur deux comptes le même jour.
- Donne toujours un choix n°1 et un choix n°2.

4. LA POSE
- Programme le slideshow comme d'habitude, avec autoAddMusic activé : c'est la roue de secours si personne ne pose la chanson.
- Si tu peux utiliser mon navigateur avec ma session Metricool déjà ouverte, pose la chanson toi-même. Ne me demande jamais mon mot de passe. Sinon, donne-moi ce tableau, avec le lien direct de chaque post :
  Compte | Date | Slideshow | Musique n°1 (titre, artiste) | Musique n°2 | Pays et genre à filtrer | Note | Pourquoi, en une phrase | Lien Metricool
- La marche à suivre dans Metricool : ouvrir le post, aller dans les réglages TikTok, couper « Add random music », cliquer « Add music », chercher la chanson, enregistrer. La publication automatique doit rester activée.
- Une fois la chanson posée, ne modifie plus ce post avec le connecteur : elle pourrait sauter.

5. LA MESURE, 7 jours après chaque post
- Compare les vues, partages et enregistrements du post avec la médiane du compte. Un seul bon post ne prouve rien : attends 3 posts par chanson ou par ambiance.
- Garde ce qui dépasse la médiane, arrête ce qui reste dessous 3 fois de suite, et dis-moi en 3 lignes ce que tu changes.

POUR COMMENCER
Les slideshows de Welockin du 26 au 29/12 sont déjà programmés (C021, C022, C002, C005) : n'y touche pas, donne-moi seulement leurs musiques. Fais la recherche maintenant, puis montre-moi le top 10 avec les liens des posts, et le tableau des prochains slideshows.
```

## Ce qui a été vérifié le 25/12

- **Connecteur Metricool** : `tiktokData.autoAddMusic` (oui ou non), aucun champ pour nommer une chanson. `instagramData.audioConfiguration` : Reels seulement.
- **Aide de Metricool, lue par la recherche web** (site bloqué depuis le cloud) : Top 100 par pays et genre, ouvert aux comptes personnels depuis décembre 2026.
  D'anciennes pages disent encore « Business seulement ». Musique et musique au hasard ne se cumulent pas.
- **Type de compte TikTok**, déduit des enregistrements que Metricool ne reçoit que des comptes Business : Welockin et Welockin2 Business, Welockin3 personnel.
- **Mesure sur 10 comptes liés aux études, 465 posts depuis le 01/10** (yt-dlp) : 85 % utilisent leur propre son, les 22 posts photo compris. Aucune chanson
  n'est commune à deux comptes. Les gros écarts avec musique (piano, jazz calme, pop légère) sont des posts isolés : ils ne prouvent rien sur la musique.
- **Nos comptes** : 0 % des vues TikTok viennent du son (Welockin en décembre, Welockin2 depuis le 15/12). La musique est un plus, pas le levier principal.
