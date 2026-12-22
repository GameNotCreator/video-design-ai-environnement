# Publication automatique (Metricool)

Le client a demandé le 26/11 : « faire des posts tous les jours, régulièrement, de manière automatique ».
Une tâche programmée (6 fois par jour) produit et programme une vidéo à chaque passage ; le client peut annuler un post dans le
planificateur Metricool avant son heure (lien `plannerUrl` donné à chaque fois).

## Comptes (marque Metricool « Welockin », blogId 8360223, fuseau Europe/Zurich)

**Depuis le 14/12 : ne plus jamais programmer sur Instagram ni Facebook** (demande du client, `docs/strategie.md` §0f).

**Depuis le 15/12** : aussi les marques Welockin2 (8497660 : Instagram thestudystack1, TikTok mystudyskills.ger, YouTube UCpZ6rMCtIjkvEBMBrAxe12A) et Welockin4 (8942506 : Instagram game_notcreator, TikTok MyStudySkills.italy, YouTube UC7Qol6CoI6gJ0HwY0-FkRxQ), tous réseaux ; Welockin3 (8650494) = Codex, ne pas toucher. Une vidéo toutes les 12 h par marque, différente dans chaque marque, et **seulement les vidéos « accepted »** de `docs/validation.md` (`docs/strategie.md` §0g).

| Réseau | Compte | On publie ? |
|---|---|---|
| TikTok | **welockin.study** (relié à Metricool par le client le 01/12 : « celui que je viens de mettre est meilleur ») ; avant : study_lock.in (26/11–01/12), on n'y publie plus | oui, en français |
| Facebook | page 1426570190546010 | oui, en Reel, en français |
| YouTube | @welockin-students (UCESYUmes8WTPj_a0-2hPmYw) | oui, en Short, **toujours en anglais** (public anglophone ; jamais de français, 28/11) |
| Instagram | welock.in | oui, en Reel, en français (autorisé par le client le 26/11) |
| LinkedIn | page entreprise WeLockIn (`urn:li:organization:146995699`, reliée par le client le 07/12 : « tu peux l'exploiter ») | oui, en français, une vidéo par jour ouvré à 11:00 (`docs/strategie.md` §7) |
| comptes perso (TikTok « Hedi Fourati », Threads, profils LinkedIn) | — | **jamais** sans demande explicite (exception demandée le 23/12 : la chaîne YouTube « Hedi Fourati » reliée à Welockin2) |

## Rythme (demandes du client le 26/11 : « 4 vidéos par jour », puis « pas assez » et « un à 8 h du matin puis
3 heures entre chaque vidéo »)

- **3 vidéos FR par jour au maximum** depuis le 09/12 (demande du client : TikTok et YouTube à 0 vue ; `docs/strategie.md` §0b) : **08:00, 14:00, 21:00** ; ~~6 par jour à 08:00, 11:00, 14:00, 18:00, 21:00, 00:00~~ jusqu'au 09/12 (02/12 : **au moins 3 h entre deux publications sur un même compte**, tous agents et formats confondus ; plus de publications TikTok seules entre les créneaux ; tout est dans `docs/strategie.md` §0)
  (Europe/Zurich). La même vidéo part en français sur TikTok + Facebook Reel + Instagram Reel et sa version anglaise
  en YouTube Short sur le premier créneau de nuit libre (ci-dessous).
- La tâche programmée tourne 6 fois par jour (02:36, 06:36, 10:36, 14:36, 18:36, 22:36) ; chaque passage produit
  **une** vidéo et la place sur le **premier créneau libre qui commence au moins 3 h plus tard**.
- Les stats et l'analyse (évolution, impact, prochains scripts) ne se font pas aux passages de publication : tâches
  « Analyse quotidienne » (12:47) et « Bilan de la semaine » (dimanche 20:13), procédure dans `docs/analyse.md`.
- **YouTube : la nuit, pour les États-Unis** (demande du client le 28/11) : les versions anglaises partent en YouTube
  Short **2 fois par nuit, à 02:00 et 05:00** (heure suisse, depuis le 07/12 ; 20 h et 23 h à New York, 17 h et 20 h à
  Los Angeles ; 23:00 abandonné, il ne prenait presque plus de vues), sur YouTube seulement. TikTok, Facebook et Instagram restent en français aux créneaux de jour. Les vidéos
  sortent plus vite (3 par jour depuis le 09/12, 6 avant) que YouTube n'en prend (2 par nuit) : la file anglaise s'étend sur les nuits suivantes.
- **LinkedIn : la page WeLockIn, à 11:00 du lundi au vendredi** (autorisée le 07/12) : la vidéo FR du passage, avec une
  légende écrite pour LinkedIn, si le premier 11:00 de jour ouvré libre tombe dans les 48 h (`docs/strategie.md` §7).
- **Seulement des vidéos neuves** (demande du client le 27/11 : « ne poste plus les anciennes vidéos, mets que les
  nouvelles ») : plus de remakes FR des vidéos anglaises. Les 4 remakes encore en attente ce jour-là (Lifeguard, Train,
  1 %, Class of) sont passés en **brouillon** dans Metricool (l'API ne supprime pas) : un post `draft: true` ne publie
  rien et son créneau compte comme libre ; le client peut les supprimer dans le planificateur.

## Programmer un post (outil `createScheduledPost`)

- `media` : l'URL brute GitHub **épinglée sur le commit** (le dépôt est public ; Metricool copie le fichier) :
  `https://raw.githubusercontent.com/GameNotCreator/video-design-ai-environnement/<sha>/video/video-N/output/video-N_vK.mp4`
  (vérifier `curl -sI` → 200 avant).
- TikTok : `tiktokData` avec **`title` obligatoire** (la première ligne de la légende), `privacyOption`
  PUBLIC_TO_EVERYONE, `disableDuet`/`disableStitch` true, `commercialContentOwnBrand` true, `isAigc` false (choix par
  défaut annoncé au client), `videoCoverMilliseconds` = instant de la couverture.
- Facebook : `facebookData: {"type": "REEL"}` ; même texte que TikTok.
- Instagram : `instagramData: {"type": "REEL", "showReelOnFeed": true, "isAiGenerated": false}` ; même texte que TikTok.
- YouTube : `youtubeData: {"title", "type": "short", "privacy": "public", "madeForKids": false, "tags": [...]}`, texte
  et titre en anglais, vidéo `_en`.
- Texte : la légende et les hashtags de `output/video-N_vK_tiktok.md` (TikTok/Facebook) ou sa version anglaise (YouTube).
- Après chaque programmation : noter l'id et le `plannerUrl` dans `docs/posting-log.md`.

## Vérifier

`getScheduledPosts` (3 jours) avant de produire : ne pas doubler un créneau. Un post publié y reste avec `status:
PUBLISHED` et son `publicUrl` (le noter dans le journal). Stats : le TikTok **study_lock.in** et la page Facebook sont
lus par **Metricool** (`docs/stats/metricool.md`) ; Windsor ne connaît que l'ancien TikTok @welockin.study et YouTube.

**À chaque passage, regarder aussi le statut des posts déjà passés** (`getScheduledPosts` sur les dernières 24 h) :
`status: ERROR` doit être signalé au client dans le message du passage. Depuis le 29/11 04:00, tout échoue avec
« You have reached your Metricool account limit » (alerte dans `docs/performance-notes.md`) : la programmation par
l'API est acceptée, la publication non. Tant que c'est le cas, on produit et on programme quand même (la file sortira
si la limite est levée), on le dit en une ligne au client, et on garde la liste des posts en erreur pour les
reprogrammer quand ça remarche (ils n'ont jamais été vus).

**01/12** : la limite Metricool est **mensuelle** (repartie le 1er décembre à 00:00). Si elle saute de nouveau, même conduite (produire, programmer, prévenir, reprogrammer ensuite).

## Plan Metricool Starter (payé par le client le 01/12 : « utilise-le à notre avantage »)

- **Plus de limite mensuelle** à surveiller (la limite gratuite avait bloqué 16 publications les 29–30/11) : 6 vidéos FR
  par jour + 2 Shorts par nuit + 1 post LinkedIn par jour ouvré, sans risque de blocage. Continuer quand même à vérifier les
  statuts `ERROR` à chaque passage.
- **Meilleures heures** (`getBestTimeToPostByNetwork`, relevé du 01/12) : TikTok culmine à 10:00, 12:00 et 18:00
  (08:00 et 23:00 faibles) ; Instagram à 10:00–12:00 et 18:00 (23:00 faible). Nos chiffres disent l'inverse pour
  Instagram (23:00 en tête, moins de concurrence) : on garde la règle mesurée pour les créneaux FR. Plus de
  publications TikTok supplémentaires depuis le 02/12 (règle des 3 h).
- **Premier commentaire** (`firstCommentText`) : sur chaque nouvelle publication FR, mettre le commentaire prévu dans la
  description (« Haut ou bas ? Un seul mot. ») pour lancer les réponses (Instagram, Facebook ; TikTok ne le prend pas par l'API).
- **Concurrents** (connecteur `competitors` Instagram, Facebook, YouTube) : il faut que le client ajoute les comptes à
  suivre dans Metricool ; ensuite, comparaison dans le bilan du dimanche.
- **Statistiques TikTok** de @welockin.study via Metricool (`TKPO` : vus en entier, temps moyen, part « Pour toi »).
