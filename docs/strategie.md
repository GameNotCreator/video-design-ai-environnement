# Stratégie : les demandes du client, mot pour mot

Ce fichier garde **les demandes du client avec leur date et leur citation**, y compris celles qui ont été remplacées. **Les valeurs qui
s'appliquent aujourd'hui (cadence, créneaux, comptes, langues) sont dans `docs/usine.md` §3 et §4** : lire cette page d'abord. Ici, la
demande la plus récente l'emporte sur les plus anciennes.

| § | Demande | État au 24/12/2026 |
|---|---|---|
| 0t | slideshows TikTok : une musique tendance StudyTok, posée sans intervention du client (25/12) | **en vigueur** |
| 0s | compte principal : les deux slideshows de la campagne d'abord, puis un par jour à 18:00 ; popcorn brain le 26/12 au matin (25/12) | **en vigueur** |
| 0q | une vidéo par jour à 10:00 sur Welockin2, 3 et 4 ; Welockin une tous les 3 jours à 10:00, Instagram et Facebook officiels compris ; plus de TikTok « Germany » ni « Italy » (24/12, soir) | **en vigueur** |
| 0p | 18:00 réservé au diaporama du jour : les vidéos s'en écartent de 3 h, idéalement 4 (24/12, soir) | **en vigueur** ; ses horaires proposés sont remplacés par 0q |
| 0r | les pubs Meta aussi en organique sur les comptes principaux, espacées (24/12, midi) | calendrier remplacé le soir par 0q ; la 195 est sortie, les 162 et 168 suivent le rythme de 0q, les deux carrousels sont en brouillon |
| 0o | carrousels UK sur `main`, validation officielle et diffusion automatique des séries secondaires (24/12) | **en vigueur** |
| 0n | travailler dans `main` ; un tableau de bord public, mis à jour à chaque donnée neuve (24/12) | **en vigueur** |
| 0m | plus aucun carrousel sans accord (23/12) | en vigueur sauf exception du §0o |
| 0l | instructions refaites, branches réunies, skills Meta Ads, Pinterest (23/12) | **en vigueur** |
| 0j | appli payante, gratuite à installer (23/12) | **en vigueur** |
| 0i | 3 vidéos par jour et par marque, une toutes les 8 h (23/12) | remplacée par 0q |
| 0f | restriction sur Instagram et Facebook officiels (14/12) | en vigueur sauf pour les vidéos du compte principal (0q) et les carrousels UK approuvés (§0o) |
| 0g | 4 marques, une vidéo par marque, accord avant de programmer (15 et 18/12) | en vigueur, sauf la cadence de 12 h (0i) |
| 0 | au moins 3 h entre deux posts d'un compte (02/12) | en vigueur ; ses créneaux sont remplacés (0q) |
| 0d | montrer la vidéo avant de la programmer (12/12) | en vigueur, précisé par 0g |
| 0c | alterner avec un format plus original (12/12) | devenu le format B, puis l'UGC (`docs/usine.md` §5) |
| 0h | deux fois plus de posts le week-end (20/12) | remplacée par 0i |
| 0e | Instagram en anglais, test (13/12) | arrêtée par 0f sur le compte officiel ; les autres marques sont en anglais |
| 0b | 3 vidéos FR par jour au maximum, 08:00, 14:00, 21:00 (09/12) | remplacée par 0i |
| 1, 1b, 2, 3 | demandes des 01 et 07/12, calendrier, comptes | historique, sauf « jamais les comptes perso » et « jamais nommer un concurrent » |
| 4 à 7 | Metricool Starter, concurrents, mesure, LinkedIn | méthode toujours utile ; heures et comptes : `docs/usine.md` |

## 0t. Demande du 25/12 (18:30) : une musique tendance sur chaque slideshow

> « Chaque slideshow, j'aimerais qu'il puisse choisir une musique avec Metricool. En fonction des musiques virales. Et je veux que tu prennes des musiques de la
> niche des étudiants. […] En fonction du nombre de vues, il préférera les musiques à d'autres. Enfin, je veux que ça soit stratégique. »

- Prompt pour ChatGPT, méthode de classement et vérifications : `docs/prompts/musique-slideshows.md`.
- Précision du client, le même soir : « j'ai pas envie de sélectionner moi […] les musiques. […] on laisse le truc automatisé avec des musiques. Donc la
  prochaine fois qu'il fait ses posts sur TikTok, ce sera avec musique. » **Aucune validation de musique à lui demander.**
- **TikTok** : `autoAddMusic` toujours à `true` avec le connecteur. L'agent pose sa propre chanson seulement s'il a un navigateur connecté à Metricool.
- **Instagram** : impossible sur un slideshow programmé, donc sans musique.

## 0s. Demande du 25/12 (18:10) : un slideshow par jour sur le compte principal

> « J'aimerais bien qu'on commence pour le compte principal, j'aimerais bien qu'on publie […] les slideshows de la campagne au début. Et puis on continue avec
> d'autres slideshows, un par jour. […] un slideshow demain, un slideshow après-demain […] À 18h comme d'habitude. Et demain matin, oublie pas, on a le post […]
> du gars Popcorn Brain, non ? Sur Insta, et sur TikTok, et sur Facebook. »

- **C021 v1 et C022 v2** (les slideshows de la campagne ; v2 = couverture sans le trait noir) : son oui remplace le refus du 24/12. Instagram, Facebook et TikTok.
- Ensuite, un par jour parmi les versions acceptées : C002 v1 le 28/12, C005 v1 le 29/12. À partir du 30/12, il faut son accord sur d'autres.
- **video-168** remontée du 15/01 au 26/12 à 10:00, échangée avec video-159 (« Nobody covers for Leo »), pour garder un seul post vidéo tous les 3 jours environ.
- Programmés par Claude à sa demande directe, par exception au §0p. L'agent des diaporamas ne reprogramme rien à ces dates sur Welockin.

## 0q. Demande du 24/12 (soir, vers 20:35) : une vidéo par jour, le compte principal tous les 3 jours

> « On va passer au rythme de une vidéo par jour. Euh, à part le compte Facebook et le compte Insta principal, où on va poster euh, notre
> prochain post, mets 3 jours d'écart… notre prochain post, tu le fais le 27… à 10h du matin… la vidéo qui va suivre… le 31 à 10h du matin.
> Et celle qui va suivre aussi… en janvier, etc. 3 jours après. Donc ça, c'est pour le compte principal. Et pour les comptes secondaires, tu
> fais une vidéo par jour. Parmi celles qu'on a schedule, tu répartis bien comme celle qu'on avait prévue. Tu répartis bien une à 10h du
> matin. Et les slideshows, tu les laisses à 18h. Heure Zurich… Je vais supprimer le compte We Lock in Germany de TikTok et le compte We
> Lock in Italy de TikTok. Parce que ils ne font 0 vue. Ils sont en ban… je préférerais qu'on ne les utilise pas… » (message dicté)
>
> « Non, on va pas le mettre le carrousel de 21h10 [Welockin]. Et pour [Welockin2], on va annuler aussi. »

Sur le résumé de Claude (Welockin le 27/12 et le 31/12 à 10:00, puis 3 jours après ; Instagram et Facebook principaux ajoutés à ces vidéos ;
les 3 autres marques une vidéo par jour à 10:00, dans l'ordre prévu ; diaporamas à 18:00 ; plus de TikTok Germany ni Italy) : « Oui applique ».

- **Welockin** (compte principal) : une vidéo tous les 3 jours à 10:00, sur TikTok, YouTube, Instagram et Facebook : 27/12, 31/12, puis
  03/01, 06/01, 09/01, 12/01, 15/01 (« 3 jours après », compté depuis le 31/12).
- **Welockin2, Welockin3 et Welockin4** : une vidéo par jour à 10:00, dans l'ordre de leur file.
- **Diaporamas** : 18:00, à Codex, inchangés (§0p, §0o).
- **TikTok** « Germany » (@mystudyskills.ger, relié à aucune marque depuis le 18/12) et « Italy » (@mystudyskills.ita, Welockin4) : plus
  utilisés ; le client les supprime.
- Annulés, en brouillon : le carrousel UK 01 de Welockin (24/12, 21:10) et la vidéo de Welockin2 de 21:00 (« attempt 3… Dickens »).
- Remplace le §0i (3 vidéos par jour, une toutes les 8 h) et les horaires proposés au §0p. Déplacements, id par id : `docs/posting-log.md`.

## 0p. Demande du 24/12 (soir) : 18 h réservé au diaporama

> « Je réserve désormais 18 h, heure de Zurich, pour un seul diaporama par jour sur chacune des quatre marques WeLockIn. Codex gère les
> diaporamas. […] propose-moi les déplacements de vidéos nécessaires pour laisser au moins 3 h de chaque côté de 18 h, idéalement 4 h. […]
> Attends mon accord avant de déplacer les vidéos. Ne touche pas aux diaporamas et ne crée aucune deuxième automatisation. Réserve aussi ce
> créneau pour les prochaines vidéos. » Puis : « Vérifie les planifications Claude aussi, pour qu'il n'y ait pas de conflit. »

- Aucune vidéo entre 15:00 et 21:00 (Zurich) sur aucune marque ; viser 14:00 et 22:00. Welockin2 garde ses vidéos de 21:00 (3 h pile).
- Les diaporamas de 18:00 sont à Codex : un agent vidéo ne les déplace, ne les modifie et ne les passe jamais en brouillon.
- Une vidéo déjà programmée trop près de 18:00 se signale au client ; on ne la déplace qu'après son oui. `tools/check_spacing.py` le
  contrôle par défaut (`--slideshow 18:00`) et compte le diaporama en plus des 3 vidéos du jour.
- ~~Proposition du 24/12, en attente : Welockin et Welockin4 à 01:00, 09:00, 14:00 ; Welockin3 à 03:00, 11:00, 22:00 ; Welockin2 inchangé.~~
  Remplacée le soir même par le §0q : toutes les vidéos à 10:00.

## 0o. Carrousels UK du matin et validation du 24/12

> « Chaque matin, je veux que tu m'en génères vingt nouveaux. »

> « Assure-toi de toujours mettre dans le main les carrousels que tu fais, comme ça elles s'affichent dans la page statique, je peux les voir et tout ça, je peux, je peux valider, je peux ne pas les valider, etc. »

> « Je veux que chaque matin tu prépares des posts de ce style et que tu les mettes dans Instagram, Facebook. Aussi tu fais des slides sur TikTok dans le compte principal. »

**Complément du 24/12/2026.** Les 20 créations du matin (5 par marque) restent la règle. Les 40 carrousels supplémentaires C024 à C063 (10 par marque) constituent un hors-série dans `carousels/2026-12-24-extra/`.

- Chaque marque diffuse **un seul diaporama par jour à 18 h précises**, heure de Zurich (`Europe/Zurich`, été et hiver). Un créneau manqué ne se rattrape à aucune autre heure. Les horaires des vidéos restent inchangés.
- Welockin exige la validation de l’identifiant et de la version avant diffusion sur Instagram, Facebook et TikTok. Chaque marque secondaire adresse son diaporama à ses comptes Instagram et TikTok. Les sujets, les accroches et les textes sont propres à chaque marque.
- La dispense de validation individuelle concerne uniquement les nouveaux carrousels secondaires marqués `"distribution": "automatic"`. Un refus reste prioritaire. Les règles de créneau et de vérification figurent dans `docs/usine.md` §3 et `docs/posting.md`.

## 0r. Demande du 24/12 (midi, remplacée le soir par le §0q) : les pubs Meta aussi en organique

> « Sur le compte principal, TikTok, Facebook, YouTube, Instagram, est-ce qu'on peut poster les posts qu'on a mis en ads ? […] Et si oui, planifier leur poste. »
> « les poste pas tous d'un coup parce que sinon ça peut nous shadowban […] tu les postes par exemple un maintenant, un dans 4 heures, un dans 5 heures »

- Cinq posts sur la marque Welockin, Instagram et Facebook officiels compris : 195 v3a, carrousel UK 01, 162 v3, carrousel UK 02, 168 v2. C'est son oui pour ces
  deux carrousels précis. Rien d'autre ne s'ouvre sur l'Instagram et le Facebook officiels.
- Glissés entre les posts déjà prévus sur TikTok et YouTube, 4 h d'écart, pas la nuit.
- 24/12 (13:45) : « Sur l'Insta officiel seulement. Aucun autre post à part celui qui a déjà été fait aujourd'hui. » Pas un seul autre post Instagram le 24/12.

## 0n. Demande du 24/12 (nuit) : travailler dans `main`, et un tableau de bord

> « Je veux que tu travailles dans le main, je veux que tu fasses un dashboard, une page GitHub statique que tu mets à jour à chaque fois que tu récupères de
> nouvelles données. Je veux que tu exposes plein de données sur les vidéos, mes décisions, les schedules et les planned, comme un calendrier, avec plusieurs
> détails de ce qui a été fait, plus d'informations sur WeLockIn, sur l'usine. Je veux que t'exposes un max de données sur l'usine, pour que je voie
> clairement comment elle va et comment elle marche. »

- La page et sa mise à jour : `docs/dashboard.md`. Elle se refait à chaque `python3 tools/usine.py`.
- `main` devient la branche commune, aussi pour les tâches planifiées, dont le texte nomme encore l'ancienne (`docs/usine.md` §9).
- Le client travaille dans une autre discussion : avancer sans l'attendre, ne lui écrire que ce qui compte.

## 0m. Demande du 23/12 (soir, prioritaire) : plus aucun carrousel sans accord

> « Arrête la publication de carrousel aussi, c'est sans mon accord » (23/12, vers 23:40).

- ~~Aucun carrousel ni post photo, sur aucune des 4 marques, sans un oui du client pour ce carrousel précis.~~ Depuis le 24/12, cette règle admet uniquement l’exception des carrousels secondaires automatiques du §0o.
- **Correction** : les carrousels des 22 et 23/12 n'étaient pas de lui, contrairement à ce que disaient `docs/posting-log.md` et
  `docs/performance-notes.md`. Un autre outil, connecté au même compte Metricool, les crée : 01/12 à 13:55, 22/12 à 08:34, 23/12 à 08:33 ; 5 ou 6 images PNG,
  Instagram et Facebook officiels à 18:30, TikTok à 19:00 (toujours en erreur : PNG refusé). Ce ne sont ni les tâches planifiées du studio, ni les
  carrousels de Codex du début décembre (JPEG, 09:30, 15:30, 21:30).
- Le 23/12 à 23:45, aucun carrousel à venir sur les 4 marques jusqu'à fin février. L'outil peut en recréer un : chaque passage qui lit la file lance
  `tools/check_spacing.py`, qui signale les posts photo à venir. Depuis le 24/12, vérifier la marque, la version, son autorisation individuelle ou automatique et les identifiants Metricool consignés (§0o) avant de conclure à un envoi sans accord. Pour les publications effectivement non autorisées, conserver la règle du 23/12 de les passer en brouillon et de prévenir le client.
- Déjà publiés sans son accord, à supprimer par lui dans les applis s'il le veut : https://www.instagram.com/p/DhQmO8niIZQ/ ,
  https://facebook.com/122110966431549635/posts/122122527543549635 (22/12), https://www.instagram.com/p/DhTK7JiDne5/ ,
  https://facebook.com/122110966431549635/posts/122122916775549635 (23/12).

## 0l. Demandes du 23/12 (soir) : l'usine, Meta Ads, Pinterest

> « Merge toutes les branches sans perdre de données, de skills, de vidéos, d'outils, update les instructions pour qu'elles soient plus complètes et
> avancées. Règle les données pour qu'elles soient précises dans l'USINE, tout doit bien être compréhensible pour tout agent. »

- 18 branches réunies, 0 fichier perdu ; carte du studio : `docs/usine.md` ; catalogue : `docs/registre.csv`, contrôlé par `tools/usine.py`.
- Deux documents sur Meta Ads (« informations capitales, beaucoup se baser dessus ») : `docs/meta-ads.md`. Skills ajoutés : `docs/skills.md`.
- « Ajoute ça pour récupérer des images : github.com/terryso/mcp-pinterest » : `docs/pinterest.md`.

## 0j. Demande du 23/12 (soir, prioritaire) : l'appli n'est plus gratuite

> « c'est plus gratuit à partir de ce soir, c'est passé en payant », puis « C'est gratuit à installer et puis y a des offres payantes dans l'app »
> (23/12, entre 23:20 et 23:35).

- On écrit « Free to download » / « Gratuit à télécharger », jamais « free » ou « gratuit » seul (`brand/welockin/facts.md`).
- **17 posts déjà programmés** du 24/12 01:00 au 27/12 disent encore « free » : 12 dans l'image finale (« Free on iPhone, Mac & Windows » : 153 v3, 154 v3,
  155 v3, 155 v4_fr, 156 v3, 157 v3, 158 v3, 159 v3, 172 à 175) et 5 dans la légende seulement (189 à 193). Question posée au client : **« Ne rien
  toucher »**. Ils partent tels quels.
- Toute nouvelle version ou nouvelle vidéo suit la nouvelle règle. Les textes « free on iPhone… » restent dans `tools/remotion/src/ugc/`, `ugc2/`, `ugc4/` et
  `mix167/` : à changer avant de réutiliser ces kits.

## 0. Règle du 02/12 (prioritaire) : au moins 3 h entre deux publications

Le client, le 02/12 à 12:47 : « Je te dis d'espacer tous les trucs à au moins 3 heures. […] sur TikTok, ça fait plus
aucune vue. Efface les mauvais trucs. » Le 02/12, @welockin.study avait reçu 4 posts en 4 h 30 (08:00, 09:30, 11:00,
12:30) et les nouveaux posts étaient tombés à 0–63 vues (contre ~680–690 avant).

- **Sur chaque compte (TikTok, Instagram, Facebook, YouTube), deux publications sont toujours séparées d'au moins
  3 h**, quel que soit l'agent qui publie (Claude, Codex) et le format (vidéo, carrousel, republication, variante).
  Avant de programmer quoi que ce soit, lire le planning Metricool (publiés et à venir) et vérifier l'écart des deux
  côtés.
  Outil : enregistrer la sortie de `getScheduledPosts` (fenêtres de 2–3 jours, sinon elle déborde) et lancer
  `python3 tools/check_spacing.py <fichiers.json>` : il liste chaque post par réseau et sort en erreur si un post à
  venir est à moins de 3 h du précédent. Contrôle du 02/12 à 13:10 : 0 écart de moins de 3 h à venir jusqu'au 13/12.
- Créneaux FR : ~~08:00, 11:00, 14:00, 18:00, 21:00, 00:00~~ (6 vidéos par jour jusqu'au 09/12) → **08:00, 14:00,
  21:00**, 3 par jour au maximum depuis le 09/12 (§0b).
- YouTube : **02:00 et 05:00** (20 h et 23 h à New York), 2 Shorts par nuit depuis le 07/12 (§1b).
- LinkedIn (page WeLockIn, depuis le 07/12) : **11:00, du lundi au vendredi**, un seul post par jour (§1b).
- Plus aucune publication TikTok seule entre les créneaux (12:30, 16:00) : les 10 republications et variantes du
  02 au 07/12 sont passées en **brouillon** dans Metricool le 02/12 (rien n'a été supprimé). Les carrousels de Codex
  du 02/12 21:30 aussi (TikTok et Instagram). Avec 6 vidéos FR à 3 h d'écart, la journée est pleine : un carrousel ou
  une republication ne peut prendre que la place d'une vidéo, sur demande du client.
- Un post déjà publié ne se supprime pas par l'API Metricool : il se supprime dans l'appli du réseau.

## 0b. Règle du 09/12 : 3 vidéos FR par jour au maximum (remplacée le 23/12 par le §0i)

Le client, le 09/12 vers 08:30 : « baisse un peu le rythme du nombre de vidéos par jour, genre fais 2-3 max. Parce que
j'ai l'impression que sur TikTok et sur YouTube, […] on fait du 0 vue. […] Facebook, il n'y a pas eu de problème, mais
Insta, il n'y a pas eu de problème. » Depuis le 08/12 14:00, les posts TikTok étaient à 0–1 vue (620–740 avant) ; sur
YouTube, un seul Short par nuit dépasse ~1 000, l'autre reste à 0–10.

- **3 vidéos FR par jour au maximum** (un post TikTok + Facebook Reel + Instagram Reel compte pour une), créneaux
  **08:00, 14:00, 21:00** (11:00, 18:00 et 00:00 abandonnés ; 6 à 7 h d'écart). Un jour = de 00:00 à 23:59, heure
  suisse ; une publication déjà sortie ce jour-là compte.
- YouTube : **2 Shorts par nuit au maximum** (02:00, 05:00), inchangé : c'est déjà dans la limite. La file anglaise
  s'étire d'une nuit de plus par jour (3 vidéos produites, 2 Shorts publiés).
- LinkedIn (page WeLockIn) : inchangé, une vidéo par jour ouvré à 11:00 (un autre compte).
- La tâche « Post WeLockIn » passe de 6 à **3 passages par jour (02:36, 08:36, 14:36)**, chacun pour le prochain créneau
  libre (08:00, 14:00, 21:00).
- Appliqué le 09/12 à 08:30 : video-90 « Le meilleur ami de papi » déplacée de 09/12 11:00 au **10/12 08:00**, pour que
  le 09/12 reste à 3 (00:00 La première neige et 08:00 La lettre au Père Noël déjà sorties, 14:00 La cabane) ; 21:00 reste vide ce
  jour-là.

## 0d. Demande du 12/12 (matin) : montrer la vidéo avant de la programmer

Verbatim : « Montre moi la video avant de la scedule ». Chaque nouvelle vidéo est envoyée au client (MP4 FR et EN, et
la description) **avant** d'être programmée ; elle n'est programmée qu'après son OK. Si elle est déjà dans Metricool,
elle y reste en brouillon (`draft: true`) jusqu'au OK.

## 0c. Demande du 12/12 : alterner avec un format plus original

Le client, le 12/12 : « J'aimerais que t'alternes le format qu'on a déjà avec des vidéos un peu plus originales, copie
celle-là par exemple (exactement) https://www.instagram.com/reel/Dg04QQFOpy9/ , et essaye de faire des vidéos similaires ».

- **Alternance** : une vidéo sur deux en « Deux trajectoires » (Haut ou bas ?), une sur deux dans le format B ci-dessous.
- **La référence** (compte « The Second Frame », 41 652 likes, vidéo 16:9) : légende « You'd wake up at 6 AM to chase
  Luffy's dream. Why won't you wake up to chase your own? Tomorrow morning, remember who's knocking. ⏰ ». Mécanisme :
  l'effort qu'on faisait pour le rêve d'un héros de fiction, retourné vers son propre rêve ; une phrase finale qui
  reviendra en tête au réveil. La vidéo elle-même n'a pas pu être téléchargée (serveurs vidéo d'Instagram bloqués,
  puis limite des visites anonymes) : le client peut l'envoyer en fichier dans `assets/references/`.
- **Ce qu'on copie** : la structure, le rythme, le ton, la phrase finale. **Ce qu'on ne copie pas** : les images de
  l'anime, ses personnages (Luffy, One Piece) et la musique, qui ne sont pas à nous ; on les remplace par notre héros
  en pixel art et nos propres décors. Pas de nom d'anime ni de personnage à l'écran ni dans la légende.
- **Format B « Qui frappe ? »** : plein écran (pas de split), 20–25 s, aube. 05:59, réveil, on frappe à la porte ; ce qui
  frappe, c'est ce pour quoi il se levait avant (lui enfant devant ses dessins animés, son rêve, son lui du futur) ;
  deux cartons de texte qui retournent la phrase ; il verrouille son téléphone et s'assoit au bureau au lever du jour ;
  phrase finale en carton, puis l'écran de fin call to action. Lignes du backlog : 80 à 84.

## 0e. Demande du 13/12 (soir) : Instagram en anglais (test, arrêté le 14/12 par le §0f)

Le client, le 13/12 : « Passe en anglais sur la langue du insta pour voir si ça marche bien ».

- **Instagram** reçoit la version **anglaise** de chaque vidéo, avec une légende et un premier commentaire en anglais :
  pour la série, la version EN faite pour YouTube (même vidéo, même jour, même créneau que le FR) ; le format B est déjà
  en anglais. **TikTok et Facebook restent en français**, YouTube en anglais (inchangé).
- Concrètement : un post Metricool FR pour TikTok + Facebook, et un post Instagram seul avec la vidéo EN, à la même heure.
- **Premier post** : Les échecs de papi (EN), 13/12 22:00 (id 466703105).
- **Bilan** au bilan du dimanche 20/12 (vidéos de plus de 48 h) contre la semaine FR du 07 au 13/12 : médiane 762 vues,
  10 Reels sur 21 au-dessus de 1 000, 36 % de zappeurs, 12,2 s regardées. Repère : video-98 (anglais) 176 vues et 47 %
  de zappeurs à 23 h. On ne revient au français que si le client le demande.

## 0g. Demande du 15/12 (prioritaire) : 4 marques Metricool, validation avant de programmer (cadence de 12 h remplacée par le §0i)

- Marques : Welockin (8360223, TikTok + YouTube + LinkedIn, jamais Instagram ni Facebook), Welockin2 (8497660) et
  Welockin4 (8942506) sur tous leurs réseaux (Instagram, TikTok, YouTube) : Claude. Welockin3 (8650494) : **Claude depuis le 17/12** (avant : Codex), tout en anglais.
- Une vidéo toutes les 12 h par marque ; chaque marque a sa propre liste : jamais la même vidéo sur deux marques (anti-shadowban, demande du client du 18/12), faite à partir des liens du client.
- Chaque vidéo livrée est « pas accepté » jusqu'au oui du client ; on ne programme que les « accepted ».
  Registre : `docs/validation.md`.

## 0i. Demande du 23/12 : 3 vidéos par jour, une toutes les 8 h (remplacée le 24/12 au soir par le §0q)

> « Je veux que tu passes a 3 videos par jour, une toute les 8h » (23/12, vers 00:15).

- **3 vidéos par jour et par marque, à 8 h d'écart**, tous les jours. Remplace les 12 h du §0g et le doublement du week-end du §0h.
- Créneaux (Europe/Zurich), décalés entre marques : Welockin et Welockin4 à **01:00, 09:00, 17:00** ; Welockin2 à **05:00, 13:00, 21:00** ;
  Welockin3 à **03:00, 11:00, 19:00**. Les vidéos en français vont aux créneaux de jour (09:00, 17:00), jamais la nuit.
- Le reste ne change pas : seulement des vidéos « accepted », jamais la même vidéo sur deux marques, rien sur l'Instagram ni le Facebook
  officiels, jamais de français sur YouTube.
- Il faut 12 vidéos acceptées par jour pour les 4 marques.
- Contrôle, une marque par fichier : `python3 tools/check_spacing.py --hours 8 --per-day 3 <fichier>`.
- **YouTube de Welockin2** (UCpZ6rMCtIjkvEBMBrAxe12A) : la chaîne s'appelle « Hedi Fourati ». Le client a répondu « Garder YouTube W2 »
  (23/12) : on continue d'y publier les vidéos en anglais de Welockin2.

## 0h. Demande du 20/12 : deux fois plus de posts le week-end (remplacée le 23/12 par le §0i)

> « Programme 2 fois plus de posts aujourd'hui et les weekends en general » (dimanche 20/12, vers 14:00).

- Samedi et dimanche : **4 vidéos par marque et par jour** au lieu de 2. Toujours au moins 3 h entre deux posts d'un même
  compte, toujours des vidéos différentes (jamais la même vidéo sur deux marques, §0g), seulement des vidéos « accepted ».
- Créneaux (Europe/Zurich) : Welockin, Welockin2 et Welockin4 à 09:00, 13:00, 17:00 et 21:00 ; Welockin3 à 11:00, 15:00,
  19:00 et 23:00. En semaine rien ne change (09:00 / 21:00 ; Welockin3 11:00 / 23:00).
- Un week-end complet demande 32 vidéos acceptées (4 marques × 4 × 2 jours), en plus des 40 de la semaine (4 × 2 × 5).
- Contrôle, une marque par fichier : `python3 tools/check_spacing.py --per-day 2 --per-day-weekend 4 <fichier>`.
- Le 20/12, rien n'a pu être avancé : les déplacements de posts (vers 15:00 et 18:00, puis 20:50 et 23:50) attendaient
  l'accord du client dans l'appli Claude, et la demande a expiré deux fois (vers 14:15 et 20:20). Le dimanche est resté à
  2 posts par marque. Premier week-end concerné : 26–27/12, s'il y a assez de vidéos acceptées.
- Risque à surveiller : le 08/12, à 6 posts par jour sur un seul compte, TikTok et YouTube étaient tombés à 0 vue (§0b).
  L'analyse quotidienne du lundi compare les vues par post du week-end à celles de la semaine.

## 0f. Demande du 14/12 (soir, prioritaire) : plus rien sur Instagram ni Facebook

> « Je veux que tu arrêtes de poster sur le compte Insta officiel WeLockIn et le compte Facebook officiel WeLockIn. Sur
> tout le reste, tu peux reprendre tes publications comme d'hab. »

- Exception du 24/12 pour les seuls carrousels approuvés (§0o). Pour le reste, aucun post, aucun commentaire, aucune action sur l'Instagram et le Facebook de la marque Metricool 8360223, quel que
  soit l'outil (Metricool, Windsor). Le test Instagram en anglais (§0e) s'arrête là.
- TikTok, YouTube et la page LinkedIn continuent comme avant. Les posts du jour sont en TikTok seul (pas de premier
  commentaire : il ne servait qu'à Instagram et Facebook).

## 1. Demandes du client du 01/12

| Demande | Ce que ça change |
|---|---|
| « J'ai changé le TikTok dans Metricool, celui que je viens de mettre est meilleur » | TikTok = **@welockin.study** (plus @study_lock.in) |
| « Oui, republie les vidéos sur welockin.study » | 11 vidéos du studio sorties sur @study_lock.in republiées sur @welockin.study, TikTok seul, du 02 au 07/12 (la 1re est sortie le 02/12 à 12:30 ; les autres en brouillon depuis le 02/12, §0) |
| « Je viens de payer le plan Starter, utilise-le à notre avantage » | plus de limite mensuelle ; meilleures heures, premier commentaire, concurrents (§4) |
| « Décale 17:00 à 18:00 » | créneaux FR : 08:00, 11:00, 14:00, 18:00, 20:00, 23:00 (devenus **08:00, 11:00, 14:00, 18:00, 21:00, 00:00** le 02/12, §0) |
| « Les concurrents sont Opal et Brainrot » | suivi et comparaison chaque semaine (§5) |

## 1b. Demandes du client du 07/12

| Demande | Ce que ça change |
|---|---|
| « Oui, passe YouTube à 2 Shorts par nuit » (réponse à la proposition du bilan du 06/12, §6) | YouTube : **02:00 et 05:00** (23:00 abandonné). Les 7 Shorts prévus à 23:00 du 08 au 14/12 ont été déplacés le 08/12 à 00:09 sur 15/12 05:00 → 18/12 05:00 (02:00 et 05:00), dans le même ordre ; rien d'autre n'a bougé |
| « J'ai ajouté LinkedIn à Metricool, tu peux l'exploiter » | LinkedIn = **la page entreprise WeLockIn** (`urn:li:organization:146995699`), jamais un profil perso. Une vidéo FR par jour ouvré à **11:00** (meilleure heure Metricool : 11:00, du lundi au vendredi ; samedi et dimanche 4 fois plus faibles), légende écrite pour LinkedIn (§7). Premier post : video-83 le 08/12 à 11:00 |

Demandes plus anciennes toujours en vigueur : ~~6 vidéos FR par jour~~ (3 au maximum depuis le 09/12, §0b), nouvelles vidéos seulement (jamais d'ancienne vidéo
ni de remake), YouTube toujours en anglais (2 par nuit depuis le 07/12), LinkedIn seulement sur la page WeLockIn, jamais les comptes perso (TikTok « Hedi Fourati »,
Threads), analyser l'impact à chaque passage, aucun fait inventé (`brand/welockin/facts.md`).

## 2. Calendrier (historique, jusqu'au 14/12 ; aujourd'hui : `docs/usine.md` §3)

| Quoi | Où | Quand (heure de Zurich) |
|---|---|---|
| Vidéo FR du jour (une nouvelle vidéo par créneau) | TikTok @welockin.study + Facebook Reel + Instagram Reel, un seul post | **08:00, 14:00, 21:00**, 3 par jour au maximum depuis le 09/12 (§0b ; au moins 3 h d'écart, §0) |
| Version anglaise de chaque vidéo | YouTube Short @welockin-students | **02:00, 05:00** (2 par nuit depuis le 07/12, public US, 3 h d'écart) |
| Une vidéo FR par jour ouvré (la plus récente, pas encore sur LinkedIn) | page LinkedIn WeLockIn | **11:00, du lundi au vendredi** (depuis le 08/12, §7) |
| ~~Republications et tests TikTok seuls~~ | ~~TikTok @welockin.study~~ | supprimé le 02/12 (règle des 3 h, §0) |

- **Changé au bilan du 06/12** : les concepts les plus forts vont à **18:00, 21:00, 00:00 ou 08:00**, jamais à 11:00
  ni à 14:00. Sur Instagram, aucun Reel n'a percé à 11:00 ou à 14:00 en deux semaines (0 sur 10 la semaine du 30/11), et
  les 4 Reels publiés à 00:00 sont restés sous 300 vues. L'ancienne règle « le plus fort à 00:00 » est retirée. Plan par
  créneau : en tête de `docs/backlog.md`.
- 18:00 remplace 17:00 : c'est aussi l'un des trois pics TikTok et Instagram de Metricool (avec 10:00 et 12:00).
- Les publications déjà programmées à 17:00 ont été déplacées à 18:00 (01/12, 02/12, 03/12) ; les republications
  prévues à 18:30 à 16:00, pour ne pas tomber 30 minutes après la vidéo de 18:00.

## 3. Comptes (historique, début décembre ; aujourd'hui : `docs/usine.md` §4)

| Réseau | Compte | Langue |
|---|---|---|
| TikTok | **@welockin.study** (depuis le 01/12) | FR |
| Instagram | welock.in | FR |
| Facebook | page Welockin (1426570190546010) | FR |
| YouTube | @welockin-students | **EN uniquement** |
| LinkedIn | page entreprise WeLockIn (`urn:li:organization:146995699`, reliée par le client le 07/12) | FR |

## 4. Metricool Starter : comment on s'en sert

1. **Pas de limite mensuelle** : on garde la cadence complète (6 FR + 2 Shorts par jour, + 1 post LinkedIn en semaine : §0, §1b)
   sans craindre un blocage comme celui des 29–30/11. On vérifie quand même les statuts `ERROR` à chaque passage.
2. **Meilleures heures** (`getBestTimeToPostByNetwork`), relevées le 01/12 puis le 06/12 (pour le 07 au 13/12, heure
   de Zurich) :
   - TikTok : 10:00, 12:00 et 18:00 (mercredi et jeudi les plus forts) ;
   - Instagram : 10:00 à 12:00, puis 18:00 ;
   - Facebook : 10:00 et 12:00, puis 17:00 ;
   - YouTube : 15:00 à 17:00 ;
   - LinkedIn (relevé du 08/12 pour le 08 au 14/12) : 11:00 très au-dessus du reste (2 000 à 2 900 contre 1 000 à
     1 400 à 10:00, 12:00 et 13:00), du lundi au vendredi ; samedi et dimanche environ 4 fois plus faibles.

   À relever de nouveau chaque dimanche. Nos chiffres priment, et les créneaux restent ceux du client. Sur Instagram,
   depuis le 05/12 au soir, les percées arrivent aux six créneaux (règle « pas de concept fort à 11:00 ni à 14:00 »
   retirée le 08/12, `docs/performance-notes.md`).
3. **Premier commentaire** (`firstCommentText`) sur chaque publication FR : « Haut ou bas ? Un seul mot. » (Instagram et
   Facebook ; TikTok ne le prend pas par l'API).
4. **Concurrents** (connecteur `competitors` : Instagram, Facebook, YouTube) : le client ajoute Opal et Brainrot dans
   Metricool (Concurrents) ; ensuite, comparaison automatique dans le bilan du dimanche (abonnés, Reels publiés, engagement).
5. **Statistiques TikTok** de @welockin.study (`TKPO` : vus en entier, temps moyen, part « Pour toi », recherche).

## 5. Concurrents : Opal et Brainrot

Ce qu'on sait (sources publiques, non vérifiées au-delà) :

- **Opal** (« Opal: Screen Time for Focus », App Store) : bloque applis et sites (dont TikTok, Instagram) pendant des
  sessions, programmation dans la semaine ; extension Chrome pour l'ordinateur ; abonnement annuel d'après une revue
  de presse. Sources : [App Store](https://apps.apple.com/app/id1497465230), [TechCrunch](https://techcrunch.com/2022/09/15/opal-revamps-its-screen-time-app-to-help-anyone-not-just-parents-with-kids-focus-and-avoid-distractions),
  [Bustle](https://www.bustle.com/wellness/opal-screen-time-tracker-review-sleep-productivity).
- **Brainrot** (« Brainrot: Screen Time Control », Smolworks, App Store) : un cerveau-avatar qui « pourrit » quand on
  passe du temps dans les applis bloquées, quotas quotidiens, écrans de blocage drôles. D'après Starter Story, sa
  croissance vient surtout de TikTok, avec **50 à 100 publications automatisées par jour** (affirmation non vérifiée).
  Sources : [App Store](https://apps.apple.com/app/id6744338972), [Starter Story](https://www.starterstory.com/businesses/brainrot-screen-time-control/growth-channels).
- Comptes sociaux officiels : pas trouvés par recherche (de nouveau le 06/12 : seulement les fiches App Store).
  **Au 06/12, ils ne sont pas dans Metricool Concurrents** (les métriques `IGCO*` ne renvoient aucune ligne) : il faut
  que le client les ajoute (Concurrents : Instagram, Facebook, YouTube) ou qu'il nous donne leurs pseudos. Ils sont à
  noter ici.

Ce qu'on en tire (sans jamais les nommer ni les comparer à l'écran : pas de publicité comparative, pas de marques tierces) :

1. **Notre différence, dite avec nos faits** (`facts.md`) : le **verrou impossible à désactiver** avant la fin du timer
   (le mode Nuclear survit au redémarrage et à la désinstallation), **iOS, macOS et Windows**, une session qui verrouille
   tous les appareils à la fois, **fait par des étudiants pour des étudiants**. Les deux concurrents parlent de
   « contrôle » et de « friction » ; nous, d'un verrou qui ne cède pas.
2. **Le ton** : Brainrot joue l'humour « brainrot » ; nous gardons l'émotion de la série « Deux trajectoires » (un être
   vivant qui attend), ce qui marche chez nous (Instagram 23:00, YouTube ~1 000 vues par Short).
3. **Le volume sur TikTok** : ~~publications TikTok seules aux pics (12:30, 16:00), plafond 8 TikToks par jour~~ :
   **annulé le 02/12** (§0) : 4 posts en 4 h 30 ont fait tomber les vues à 0–63. On ne copie pas le volume de Brainrot :
   6 vidéos par jour, 3 h d'écart, et on mesure les vues par vidéo dans l'analyse quotidienne.
4. **Un nouvel épisode qui montre le verrou** : « Le Nuclear lock » (backlog) : à 1 h du matin, il veut rouvrir TikTok ;
   en haut il n'a rien verrouillé, en bas la session refuse (« Verrouillé · 0:42:10 »), il redémarre, désinstalle : le
   verrou tient (`facts.md`), il rit et va dormir. C'est notre
   avantage produit, montré dans la grammaire de la série.

## 6. Mesure

- **À chaque passage** : statut des publications (ERROR ?), impact rapide (Metricool 4 jours), une ligne au client.
- **YouTube (bilan du 06/12)** : un seul Short est poussé par nuit (600 à 1 100 vues). Les deux autres font 100 à 500
  vues, et depuis le 04/12 seulement 0 ou 1 vue. **Accepté par le client le 07/12** : 2 Shorts par nuit (02:00 et 05:00)
  au lieu de 3 (§1b).
- **Chaque jour à 12:47** : relevé complet (Metricool, Windsor, stats publiques), `docs/stats/evolution.md`,
  `docs/performance-notes.md`, backlog.
- **Chaque dimanche à 20:13** : bilan de la semaine + **comparaison avec Opal et Brainrot** (Metricool Concurrents dès
  qu'ils sont ajoutés) + meilleures heures relevées de nouveau + scripts de la semaine suivante.

## 7. LinkedIn : la page WeLockIn (depuis le 07/12)

Le client, le 07/12 : « J'ai ajouté LinkedIn à Metricool, tu peux l'exploiter ». Compte : la **page entreprise**
WeLockIn (`urn:li:organization:146995699`, marque Metricool 8360223). Jamais un profil perso.

- **Rythme** : une vidéo par jour ouvré, à **11:00** (heure de Zurich). Une page LinkedIn est vue par peu de monde en
  organique : un post par jour suffit, et la régularité compte plus que le volume.
- **Quelle vidéo** : à chaque passage, si le premier 11:00 de jour ouvré sans post LinkedIn tombe dans les 48 h, y mettre
  la vidéo FR qu'on vient de produire ; sinon rien sur LinkedIn à ce passage. Seulement des vidéos neuves.
- **Langue** : français, comme TikTok, Facebook et Instagram (la vidéo a ses sous-titres français). Si le client préfère
  l'anglais, la version `_en.mp4` existe pour chaque vidéo.
- **Légende** (skill `social-media-skills:linkedin-post-writer`) : on vouvoie ; la première ligne donne envie d'ouvrir
  « … voir plus » (≤ 140 caractères, pas la phrase du hook TikTok mot pour mot) ; l'histoire du film en 3 ou 4 phrases
  courtes ; une phrase sur WeLockIn (faits de `facts.md`) ; une **vraie question** à la fin, pas « D'accord ? » ;
  3 ou 4 hashtags (#etudiants + 2 ou 3 du sujet). **Pas de lien dans le texte** (LinkedIn le pénalise) :
  `firstCommentText` « L'appli : welock.in (iOS, Windows, macOS) ». Contrôle : `ig-human/detect.py`, FINGERPRINT et SLOP
  à 100.
- **Post Metricool** : `providers` `[{"network":"linkedin"}]`, `linkedinData` `{"type":"post","previewIncluded":true,
  "publishImagesAsPDF":false}`, `media` = la même vidéo que le post FR (son URL `static.metricool.com` une fois
  programmée, sinon l'URL brute GitHub épinglée), `videoThumbnailUrl` = la cover `output/video-N_v1_cover.jpg` (URL
  brute épinglée, vérifiée en 200).
- **Ce qui fait la portée sur LinkedIn**, que nous ne faisons pas (comptes perso) : que les fondateurs repartagent le
  post depuis leur profil, avec une phrase à eux, dans l'heure qui suit. À proposer au client, jamais fait à sa place.
- **Mesure** : impressions, vues de la vidéo, réactions, commentaires et abonnés de la page (Metricool), dans
  l'analyse quotidienne et le bilan du dimanche.
