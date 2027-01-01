# Publier avec Metricool : la procédure

**Marques, comptes, créneaux, cadence et langues du jour : `docs/usine.md` §3 et §4.** Cette page dit seulement comment faire.
Les demandes du client qui ont mené là (26/11 au 24/12) sont dans `docs/strategie.md`.

## Carrousels UK

**Crédit des photos générées par IA, consigne du 26/12/2026.** Pour ces seuls diaporamas, laisser la case IA facultative de Metricool désactivée. Utiliser `instagramData.isAiGenerated=false` pour une publication photo et omettre le champ vidéo `tiktokData.isAigc`. Sur Facebook, ne pas demander de label facultatif. Publier le texte source sans ajouter de ligne de crédit ni de hashtag IA dans la description. Respecter les mentions natives obligatoires et les labels automatiques de la plateforme. Conserver la déclaration de promotion de la marque.

Garder les fichiers de création, les décisions et la provenance `aiGenerated` du registre. Pour détecter les doublons, tenir compte des anciennes légendes avec crédit. À la relecture, contrôler la correspondance avec le texte source, les options des réseaux et la musique. Les vidéos gardent leurs propres règles.

Voir [les formats pris en charge par Metricool](https://help.metricool.com/how-to-label-ai-generated-content-for-eu-ai-act-compliance-8a1j8) et [les mentions admises par TikTok](https://support.tiktok.com/fr/using-tiktok/creating-videos/ai-generated-content).

Suivre les [contrôles de musique TikTok](musiques-slideshows.md) avant et après chaque programmation. Après confirmation d’une chanson choisie, aucune réécriture par le connecteur. Les quatre créneaux officiels du 26 au 29 décembre 2026 restent en lecture seule.

1. Lire `carousels/**/proposal.json` et écarter toute version `rejected`. Depuis le 1er janvier 2027, programmer automatiquement sur **TikTok et Facebook officiels** une même version Welockin inédite et actuelle, acceptée ou en attente, sans validation préalable. Ne pas modifier sa décision ni sa distribution. Ajouter **Instagram officiel** uniquement avec l’accord explicite du propriétaire pour cet identifiant et cette version. Si cet accord arrive avant 18 h pour la version du jour, vérifier le planning et compléter seulement le réseau manquant. Aucun refus, conflit, doublon ou rattrapage. Sur Welockin2, Welockin3 et Welockin4, seuls les nouveaux carrousels marqués `"distribution": "automatic"` peuvent partir sans décision individuelle. Laisser leur statut à `pending` en l’absence de réponse.
2. Vérifier les comptes dans `getBrandSettings`, puis comparer `getScheduledPosts` et `docs/posting-log.md` par marque, réseau, identifiant et version. Vérifier les diaporamas déjà diffusés ou programmés pour le jour de Zurich afin d’éviter tout doublon.
3. Programmer un seul diaporama par marque et par jour à **18 h précises** avec le fuseau `Europe/Zurich` toute l’année. Utiliser le même diaporama sur les réseaux de la marque indiqués dans `docs/usine.md` §3. En cas d’incertitude ou de créneau manqué, signaler le problème et passer le créneau. Aucun rattrapage à une autre heure.
4. Envoyer les trois images dans l’ordre et la légende de la version. Confirmer la programmation dans Metricool avant d’inscrire la date, la marque, le réseau, l’identifiant et la version du carrousel, l’identifiant Metricool et le lien du planning dans `docs/posting-log.md`. Reprendre réseau par réseau pour éviter les doublons. Conserver les six colonnes de la ligne C034 v1 du journal, avec une ligne par réseau et le numéro Metricool comme texte du lien. Le calendrier regroupe les réseaux du même diaporama à partir de ces lignes.

## Avant de programmer une vidéo : 6 contrôles

1. La version est `accepted` dans `docs/validation.md`, et sur **une seule marque**.
2. `getBrandSettings` : la marque a bien les comptes du §4 (les noms TikTok changent).
3. `getScheduledPosts` de la marque, publiés compris, par fenêtres de 2 à 3 jours, un fichier JSON par marque, puis
   `python3 tools/check_spacing.py --hours 8 --per-day 3 <fichier>`. Un post `draft: true` ne compte pas ; une vidéo ajoutée par le client compte, et on n'y touche pas.
   Appliquer le contrôle de cadence vidéo aux vidéos seules. Pour les carrousels, appliquer le §3 de `docs/usine.md`. Indiquer à `--photo-ok` les seuls identifiants Metricool vérifiés dans le journal et autorisés selon la règle ci-dessus. Ne pas déplacer un carrousel autorisé.
   Avec un post du client au milieu, la limite à ne jamais passer reste 3 h (`--hours 3`).
4. Le créneau est le premier libre de la marque ; français : créneaux de jour seulement, jamais YouTube.
5. Réseaux : tous ceux de la marque, sauf l'Instagram et le Facebook officiels de Welockin (interdits).
6. La légende dit « Free to download » et non « free », et suit `output/video-N_vK_tiktok.md`.

## Programmer un post (outil `createScheduledPost`)

- `media` : l'URL brute GitHub **épinglée sur le commit** (le dépôt est public ; Metricool copie le fichier) :
  `https://raw.githubusercontent.com/GameNotCreator/video-design-ai-environnement/<sha>/video/video-N/output/video-N_vK.mp4`
  (vérifier `curl -sI` → 200 avant).
- TikTok : `tiktokData` avec **`title` obligatoire** (la première ligne de la légende), `privacyOption`
  PUBLIC_TO_EVERYONE, `disableDuet`/`disableStitch` true, `commercialContentOwnBrand` true, `isAigc` true pour les **vidéos** dès qu'un visage ou une voix est généré,
  `videoCoverMilliseconds` = instant de la couverture. Carrousel photo : **`autoAddMusic: true`, toujours** (25/12, `docs/prompts/musique-slideshows.md`) ; images en **JPEG ou WebP**, TikTok refuse le PNG (erreur du 23/12).
- Facebook et Instagram officiels de Welockin restent interdits pour les vidéos. Pour les carrousels UK, appliquer la règle par réseau en début de page.
- Vidéos : jamais à moins de 3 h de 18:00, l'heure du diaporama du jour (viser 4 h) ; `tools/check_spacing.py` le contrôle par défaut (24/12, `docs/strategie.md` §0p).
- Instagram : `instagramData: {"type": "REEL", "showReelOnFeed": true, "isAiGenerated": true dès qu'un visage ou une voix est généré}` ; même texte que TikTok.
- YouTube : `youtubeData: {"title", "type": "short", "privacy": "public", "madeForKids": false, "tags": [...],
  "isAiGeneratedContent": comme Instagram}`, texte, titre et vidéo **en anglais**.
- Texte : la légende et les hashtags de `output/video-N_vK_tiktok.md` ; pour YouTube, sa version anglaise.
- Après chaque programmation : noter l'id et le `plannerUrl` dans `docs/posting-log.md`.

## Après : noter et vérifier

- Relire `getScheduledPosts` de la marque, puis `python3 tools/metricool_save.py` : le calendrier du client suit (`docs/dashboard.md`).
- Tout de suite : date, vidéo, marque, réseaux, id et `plannerUrl` dans `docs/posting-log.md` ; colonne « Programmée » du registre ; `python3 tools/usine.py`.
- Modifier un post **change son id** (l'`uuid` reste) et remplace tout son contenu : renvoyer le post entier.
- L'API ne supprime rien : `draft: true` retire un post de la file. Un post publié se supprime dans l'appli du réseau, par le client.
- Relire les dernières 24 h à chaque passage : `PUBLISHED` → noter le `publicUrl` ; **`ERROR` → le dire au client le jour même**, avec le message exact.
- « Metricool account limit » : la limite gratuite a bloqué 16 posts les 29 et 30/11. Plan **Starter** depuis le 01/12, sans limite mensuelle. Si le message
  revient : le dire, garder la liste, reprogrammer ensuite.

## Ce que le plan Starter apporte

- **Meilleures heures** (`getBestTimeToPostByNetwork`) : un avis, pas une règle ; les créneaux sont ceux du client.
- **Premier commentaire** (`firstCommentText`) : Instagram, Facebook, LinkedIn ; TikTok ne le prend pas par l'API. Aujourd'hui vide.
- **Concurrents** (Instagram, Facebook, YouTube) : le client les ajoute dans Metricool ; pas encore fait.
- **Statistiques** : `docs/stats/metricool.md`.

## LinkedIn (page WeLockIn)

Permis depuis le 07/12, rien de publié depuis le 15/12. Si le client relance : une vidéo par jour ouvré à 11:00, légende à part, méthode dans
`docs/strategie.md` §7. Jamais un profil perso.
