# L'usine : la carte du studio

**À lire en premier, par tout agent** (Claude Code, Codex, tâche planifiée). Cette page dit où on en est, quelles règles s'appliquent
aujourd'hui et où vit chaque donnée. État vérifié le **25/12/2026** à 18 h (Zurich).

> L'usine prend une idée, un reel ou un clip du client ; elle en fait une vidéo ; le client dit oui ou non ; elle la publie sur la bonne
> marque ; elle mesure ; ce qu'elle apprend choisit l'idée suivante. Demain, ce qui a marché devient une pub Meta.

```
idée ou lien du client → numéro réservé → vidéo + description → « pas accepté » → oui du client
   ↑                                                                                  ↓
règles et backlog ← mesure à 24 h, 48 h, 7 j ← publiée ← programmée sur UNE marque ←───┘
                                 └→ gagnante → candidate pour une pub Meta (docs/meta-ads.md)
```

## 1. Commencer (5 minutes)

1. Partir de **`main`**, à jour (`git fetch origin main && git checkout -B <ta-branche> origin/main`), et y revenir à la fin : demande du client du 24/12. Elle contient
   tout ; aucune autre branche n'est à consulter. `claude/elegant-wright-siahu5`, l'ancienne branche commune, n'est plus mise à jour.
2. Lire cette page, puis `AGENTS.md` (comment on fait), puis le document de sa tâche :

| Ta tâche | Lis | Skill |
|---|---|---|
| Préparer les carrousels UK | §3, `tools/carousel-studio/README.md`, `docs/dashboard.md` | – |
| Faire une vidéo | `AGENTS.md` §5 à §8, `brand/welockin/facts.md`, `docs/performance-notes.md` (section « Règles ») | `welockin-video`, `lemo-opuscar` |
| Monter un clip face caméra du client | §5 ci-dessous, `tools/README.md` | `autoclip` |
| Programmer | §3, §4, `docs/posting.md` | – |
| Mettre à jour le tableau de bord du client | `docs/dashboard.md` | – |
| Analyser | `docs/analyse.md`, `docs/stats/windsor.md`, `docs/stats/metricool.md` | `ig-audit` |
| Préparer des pubs | `docs/meta-ads.md` | `meta-ads-creative-engine`, `facebook-ads` |
| Chercher des images | `docs/pinterest.md` | serveur MCP `pinterest` |

3. `sh tools/setup.sh`, puis `. tools/env.sh` dans chaque commande de rendu.
4. `python3 tools/usine.py` : doit finir sur **PASS**. Sinon, corriger la donnée avant de travailler.

## 2. Qui dit vrai

Quand deux textes se contredisent, le premier de la liste gagne :

1. ce que le client écrit dans la conversation, maintenant ;
2. **cette page** (§3 et §4) pour les règles et les comptes du jour ;
3. `AGENTS.md` ;
4. `docs/strategie.md` : les demandes du client mot pour mot, avec leur date, y compris celles qui ont été remplacées ;
5. les autres documents, puis les skills.

**Le client change une règle ?** Le même jour : (a) corriger la ligne du §3 ici, (b) ajouter la citation datée dans `docs/strategie.md`,
(c) barrer l'ancienne. Une valeur (heure, compte, cadence) ne s'écrit **qu'ici** ; ailleurs, on renvoie vers cette page.

## 3. Les règles en vigueur

| Sujet | Règle | Depuis | Source |
|---|---|---|---|
| Tableau de bord | toute donnée neuve (Metricool, stats, réponse du client, post programmé) y est mise le jour même, sur `main` | 24/12 | `docs/dashboard.md` |
| Accord | aucune vidéo programmée sans le oui du client, version par version | 15/12 | `docs/validation.md` |
| Cadence | **Welockin2, Welockin3 et Welockin4 : une vidéo par jour.** **Welockin (compte principal) : une vidéo tous les 3 jours** : 27/12, 31/12, puis 03/01, 06/01, 09/01… Chaque marque garde l'ordre de sa file. Contrôle : `tools/check_spacing.py --per-day 1` (Welockin : `--per-day 1 --hours 60`) | 24/12 soir | `docs/strategie.md` §0q |
| Créneaux (Zurich) | **10:00 pour toutes les vidéos des 4 marques.** **18:00 : le diaporama du jour** (Codex), jamais déplacé ni passé en brouillon par un agent vidéo ; aucune vidéo entre 15:00 et 21:00 | 24/12 soir | §0q, §0p |
| Écart minimal | jamais moins de 3 h entre deux posts d'un même compte, posts du client compris | 02/12 | §0 |
| TikTok « Germany » et « Italy » | ne plus s'en servir (0 vue, bannis ; le client les supprime). Le TikTok de Welockin4 (@mystudyskills.ita) est retiré de ses posts ; @mystudyskills.ger n'est relié à aucune marque depuis le 18/12 | 24/12 soir | §0q |
| Une vidéo, une marque | jamais la même vidéo sur deux marques ; une version différente, seulement si le client choisit | 18/12 | `docs/validation.md` |
| Création de carrousels UK | Chaque matin, préparer **20 nouveautés**, 5 par marque, 3 images chacune. Choisir des sujets et des textes propres à chaque marque. Déposer le lot sur `main`. Les 40 hors-série du 24/12 (C024 à C063, 10 par marque) s’ajoutent à ce quota. | 24/12 | `docs/strategie.md` §0o |
| Horaire des carrousels | **Un seul diaporama par marque et par jour, strictement à 18 h dans le fuseau Europe/Zurich**, été comme hiver. Aucun rattrapage à une autre heure. Garder au moins 3 h avec les publications voisines sur chaque compte, viser 4 h. Si une vidéo bloque 18 h, la signaler au responsable des vidéos et attendre sa reprogrammation. Ne pas décaler le diaporama. | 24/12 | §0o |
| Carrousels Welockin | **Un par jour à 18:00 depuis le 26/12**, sur Instagram, Facebook et TikTok officiels, avec l'accord explicite du client pour cet identifiant et cette version. Programmés : C021 v1 (26/12), C022 v2 (27/12), C002 v1 (28/12), C005 v1 (29/12). Sans accord pour la suite, passer le créneau et le lui demander. | 24/12, 25/12 | §0o, §0s |
| Crédit des photos IA | Laisser la case IA facultative de Metricool désactivée pour les diaporamas. Publier la légende source sans ajouter de crédit IA dans la description. Garder la provenance au registre, la déclaration commerciale et les mentions obligatoires. | 26/12 | [Procédure](posting.md#carrousels-uk) |
| Musique des carrousels TikTok | **`autoAddMusic: true` sur chaque carrousel**, vérifié après programmation. L'agent choisit et s'améliore seul ([consigne](prompts/musique-slideshows.md), [contrôles et journal](musiques-slideshows.md)). Le client ne valide aucune musique. Instagram et Facebook : sans musique. | 25/12 | §0t |
| Carrousels Welockin2, Welockin3 et Welockin4 | Welockin2 et Welockin3 diffusent sur Instagram et TikTok de leur marque. Welockin4 diffuse sur Instagram seul. Seules les nouvelles versions marquées `"distribution": "automatic"` sont dispensées de validation individuelle. Elles restent `pending` sans décision du client. | 24/12 | §0o |
| Diffusion des carrousels | Exclure tout refus. Vérifier Metricool et `docs/posting-log.md`. Toute autre photo nécessite un accord précis. | 24/12 | §0m et §0o |
| Instagram et Facebook officiels | Les vidéos du compte principal (Welockin, une tous les 3 jours à 10:00, en même temps que TikTok et YouTube) et les carrousels UK validés pour cette version. Rien d'autre, et toujours aucun commentaire. | 24/12 soir | §0q, §0f et §0o |
| Langue | anglais par défaut. Français : seulement le TikTok de Welockin et l'Instagram de Welockin4 ; **jamais sur YouTube** | 23/12, 24/12 soir | §0i, §0q |
| Marque Welockin3 | tout en anglais | 17/12 | `docs/validation.md` |
| Style | le client envoie un reel ou un clip : on suit sa demande. Sinon 2.5D pixel art (`hd-2d`) | 12/12, 22/12 | §5 |
| Rythme d'un montage | pas trop rapide : voix à vitesse réelle, pauses gardées (0,3 à 0,5 s), transitions d'environ 0,4 s | 22/12 | `AGENTS.md` §1 |
| Fin | « Download now » / « Télécharge maintenant » + badge App Store officiel, 2 s ou plus | 08/12 | `AGENTS.md` §7 |
| Prix | **gratuit à installer, offres payantes dans l'appli.** Écrire « Free to download » / « Gratuit à télécharger », jamais « free » ou « gratuit » seul. Les posts déjà programmés au 23/12 partent tels quels (choix du client) | 23/12 soir | `docs/strategie.md` §0j |
| Contenu IA | étiquette activée dès qu'un visage ou une voix est généré | 22/12 | `docs/posting-log.md` |
| Nouveautés | jamais d'ancienne vidéo ni de remake d'une ancienne | 27/11 | `docs/strategie.md` §1b |
| Comptes perso | jamais (TikTok « Hedi Fourati », Threads, profils LinkedIn) ; seule exception : la chaîne YouTube reliée à Welockin2 | 23/12 | §0i |
| Argent (pubs) | rien n'est créé, activé ni augmenté sans un oui écrit sur le montant | 23/12 | `docs/meta-ads.md` §1 |

**Remplacé, à ne plus appliquer** : 3 vidéos par jour et par marque, une toutes les 8 h (23/12), ses créneaux (01:00, 09:00, 17:00 ; 05:00,
13:00, 21:00 ; 03:00, 11:00, 19:00) et les horaires proposés le 24/12 (14:00, 22:00) ; le TikTok de Welockin4 ; 6 vidéos par jour ; 08:00 / 14:00 / 21:00 ; YouTube la nuit à 02:00 et 05:00 ; une vidéo toutes les 12 h ;
4 posts par jour le week-end ; Instagram et Facebook en français ; Welockin3 géré par Codex ; « Haut ou bas ? » en premier commentaire partout.

## 4. Les marques et les comptes

Lu dans Metricool (`getBrandSettings`) le 23/12/2026. Fuseau : Europe/Zurich. Les noms TikTok changent : relire avant de les citer.

| Marque Metricool | blogId | TikTok | YouTube | Instagram | Autres |
|---|---|---|---|---|---|
| **Welockin** | 8360223 | @welock.in (ex-@welockin.study, nom vu le 26/12) | @welockin-students (`UCESYUmes8WTPj_a0-2hPmYw`) | welock.in (vidéos du compte principal depuis le 27/12, et carrousels UK approuvés) | Facebook 1426570190546010 (idem) · LinkedIn, page WeLockIn (`urn:li:organization:146995699`) : permis, rien publié depuis le 15/12 |
| **Welockin2** | 8497660 | @welockin.korea | `UCpZ6rMCtIjkvEBMBrAxe12A` (« Hedi Fourati », gardée à la demande du client ; **1 à 6 vues par Short depuis le 07/12**, sauf un à 1 311 le 15/12 : à vérifier dans YouTube Studio) | thestudystack1 | – |
| **Welockin3** | 8650494 | @study_lock.in | `UCTfh9F_XTrBTDltXp8s69-g` | mystudy.skills | – |
| **Welockin4** | 8942506 | ~~@mystudyskills.ita~~ **ne sert plus** (0 vue depuis le 16/12 ; le client le supprime, 24/12) | `UC7Qol6CoI6gJ0HwY0-FkRxQ` | game_notcreator | – |

Autres outils : **Windsor.ai** (stats privées, 30 derniers jours ; comptes publicitaires Meta reliés, aucune diffusion sur ces 30 jours ; **lectures en pause depuis le 26/12** : l'essai est fini, le plan gratuit permet un
compte relié et 14 le sont), App Store
(id 6796330736), site welock.in.

**Au 31/12** · Le 29 décembre, le propriétaire a demandé de retirer les vidéos du planning Metricool. Les onze vidéos restent en brouillon (six sur Welockin, trois sur Welockin2, deux sur Welockin3). Seuls les diaporamas quotidiens de 18 h restent prévus, avec accord individuel sur Welockin. Welockin4 n'a plus de vidéo depuis le 29/12.

**File au 25/12 (18:07)** : Welockin (compte principal) jusqu'au 15/01 (7 vidéos : 26/12, 31/12, 03/01, 06/01, 09/01, 12/01, 15/01), Welockin2 jusqu'au
01/01 (7), Welockin3 jusqu'au 31/12 (6), Welockin4 jusqu'au 28/12 (3). **Welockin4 est vide à partir du 29/12.** Diaporamas : Welockin jusqu'au 29/12 ;
aucun après le 25/12 sur les trois autres marques. Il faut une vidéo acceptée par jour pour Welockin2 à 4, et une tous les 3 jours pour Welockin. Attendent une réponse du client : 195 (ses autres
titres) et les versions françaises 155 v5, 156 à 159 v4 (leur image finale dit « gratuit » : à refaire avant de les programmer).

## 5. Les formats

| Format | Numéros | C'est quoi | Pour en refaire un |
|---|---|---|---|
| **Récit pixel** | 1 à 33 | une histoire courte en 2.5D pixel art | `AGENTS.md` §5 ; modèle video-26 |
| **Deux trajectoires** | 34 à 97 | écran partagé, le même étudiant scrolle en haut, verrouille en bas, « Haut ou bas ? » | skill `welockin-video`, `tools/videotpl/` ; modèle video-67 |
| **Format B** | 98 à 150 | la structure d'un reel envoyé par le client, redessinée en code | `tools/reeltpl/` ; modèle video-133 |
| **UGC** | 152 à 166, 168, 172 à 183, 189 à 195 | un clip face caméra monté : sous-titres, slides, démo de l'appli, carte de fin | `tools/remotion/README.md` ; modèle video-161 |
| **Mix UGC** | 167, 169 à 171, 184 à 188 | plusieurs clips qui se répondent | `tools/mix3/README.md`, `tools/mix4/README.md` ; modèle video-186 |

Images du dépôt, son et droits : voir `CREDITS` de chaque vidéo. **Le son de presque tous les formats B vient d'un autre créateur, et les
musiques de `assets/music/` sont commerciales** : la plateforme peut les couper, et elles ne vont pas dans une pub (`docs/meta-ads.md` §10).

Quel outil a fait quelle vidéo, et quel fichier lancer : `tools/README.md`.

## 6. La vie d'une vidéo

| État | Ce qui le prouve | Qui change l'état |
|---|---|---|
| **réservée** | `video/video-N/CLAIM` poussé | l'agent, avec `sh tools/new-video.sh` |
| **livrée** | `output/video-N_vK.mp4` et `_tiktok.md` ; ligne `pas accepté` dans le registre | l'agent |
| **accepted** ou **refusé** | la réponse du client, notée avec sa date | **le client seul** |
| **remplacée** | une version plus récente existe | l'agent |
| **programmée** | id Metricool dans `docs/posting-log.md`, marque et heure dans le registre | l'agent, après le oui |
| **publiée** | statut `PUBLISHED` et lien public dans le journal | la tâche ou l'agent qui relit Metricool |
| **mesurée** | lignes à 24 h, 48 h et 7 j dans `docs/stats/evolution.md` | l'analyse quotidienne |

Une version ne change jamais après livraison : une correction = la version suivante. Un post en `ERROR` se dit au client le jour même.

## 7. Où vit chaque donnée

| Donnée | Le seul endroit où l'écrire | Écrit par |
|---|---|---|
| Règles et comptes du jour | `docs/usine.md` §3 et §4 | l'agent qui reçoit la demande |
| Demandes du client, mot pour mot | `docs/strategie.md` | idem |
| Ce qu'on a le droit de dire du produit | `brand/welockin/facts.md` | idem, avec la source |
| Carrousels UK et décisions | `carousels/**/proposal.json` et `docs/dashboard/carousel-data.js` | `python3 tools/carousel-studio/register.py` |
| Statut de chaque version | `docs/validation.md` | l'agent qui livre ou qui reçoit la réponse |
| Catalogue de toutes les vidéos | `docs/registre.csv` (**généré**, ne pas éditer) | `python3 tools/usine.py` |
| Posts, ids Metricool, liens publics | `docs/posting-log.md` | celui qui programme ou relit |
| Ids publics par vidéo | `docs/stats/videos.csv` | l'analyse quotidienne |
| Chiffres bruts du jour | `docs/stats/AAAA-MM-JJ/` | l'analyse quotidienne |
| Planning Metricool, abonnés | `docs/stats/planning.json`, `docs/stats/followers.csv` (**générés**) | `python3 tools/metricool_save.py` |
| La page que le client regarde | `docs/dashboard/data.js` (**généré**) | `python3 tools/usine.py`, qui lance `tools/dashboard.py` |
| Courbe de chaque vidéo | `docs/stats/evolution.md` (on ajoute, on n'efface pas) | l'analyse quotidienne |
| Ce qui marche, règles de script | `docs/performance-notes.md` | l'analyse quotidienne |
| Idées à produire | `docs/backlog.md` | l'analyse et le bilan |
| Bilans de semaine | `docs/reports/` | la tâche du dimanche |
| Script, traitement, droits d'une vidéo | `video/video-N/` : `script.md`, `TREATMENT.md`, `CREDITS` | l'agent de la vidéo |
| Musiques et où elles ont servi | `assets/music/README.md` | l'agent de la vidéo |
| Images d'inspiration (Pinterest) | `video/video-N/stills/`, jamais dans git ; règles : `docs/pinterest.md` | l'agent de la vidéo |
| Public, objections, mots des étudiants | `.agents/product-marketing.md` | l'analyse et le bilan |
| Pubs : méthode et décisions | `docs/meta-ads.md` ; **jamais les montants** (dépôt public) | – |

Archives, à lire seulement pour l'historique :
- `welockin2/`, `welockin3/` : production et relevés de Codex pour ces deux marques (allemand, coréen, portugais, anglais), du 02 au 17/12 ;
- anciens carrousels de Codex des 01 et 02/12 uniquement dans `carousels/` ;
- `docs/scripts/` : 20 scripts de novembre, sans voix ;
- `docs/alternatives-metricool.md`, `docs/prompts/` ;
- `widget-posts/` : le widget iPhone qui suit les posts (vivant, mis à jour chaque matin par sa tâche).

## 8. Le registre et son contrôle

`python3 tools/usine.py` relit tout, refait `docs/registre.csv` et le tableau de bord, et finit sur PASS ou sur la liste des erreurs. `--check` ne modifie rien.

Colonnes : `video`, `version`, `agent`, `format`, `langue`, `titre`, `statut`, `programmation`, `mp4`, `description`, `reserve_le`,
`youtube_id`, `tiktok_id`, `note`. Une ligne par version. « avant le registre » = vidéos 1 à 110 sans décision notée une par une.

Il refuse : un statut inventé, une version livrée sans ligne de registre ou sans description, une vidéo programmée sans accord, sur deux
marques, sur l'Instagram ou le Facebook officiels, du français sur YouTube, un skill que Codex ne voit pas, un document d'entrée qui cite un
fichier absent. **Le lancer avant chaque push** qui touche `docs/validation.md`, `video/` ou les skills.

## 9. Les automatismes

| Tâche | Quand (Zurich) | État au 24/12 |
|---|---|---|
| Carrousels UK | chaque matin vers 8 h dès le 25/12 | active, lots sur `main` et diffusion selon la marque (§3) |
| Analyse quotidienne | chaque jour, 12:47 | active |
| Bilan de la semaine | dimanche, 20:13 | active |
| Widget « Posts WeLockIn » | chaque jour, 06:53 | active, lecture seule |
| **Un outil inconnu** (pas le studio) | vers 08:33, pour 18:30 et 19:00 | crée des carrousels PNG dans Metricool sans l'accord du client (01, 22 et 23/12) : à trouver et à couper par lui |
| Post WeLockIn (3 par jour) | 02:36, 08:36, 14:36 | **arrêtée** depuis le 09/12 : la production se fait à la demande |

Leurs textes citent encore d'anciennes règles (3 vidéos FR par jour, YouTube la nuit). **Cette page gagne.** Leur texte nomme
aussi l'ancienne branche `claude/elegant-wright-siahu5` ; il ne se change que dans leur propre conversation, ou par le client dans l'appli. **La tâche travaille quand même
dans `main`** : partir de `origin/main`, pousser sur `main`, et mettre à jour le tableau de bord (`docs/dashboard.md`).

## 10. Travailler à plusieurs sans rien perdre

- **Une session = une branche courte, fusionnée dans `main` à la fin.** Le 23/12, il a fallu réunir 18 branches : règles,
  statuts et musiques étaient éparpillés. Ne pas recommencer.
- Réserver le numéro et pousser le `CLAIM` avant de produire : `tools/new-video.sh` lit toutes les branches. La 168 a été réservée deux fois à
  une minute d'écart.
- **Un nouvel outil = un nouveau nom**, avec le numéro de la première vidéo (`tools/pop176`). Deux sessions avaient créé deux kits `pop`
  différents, et deux sons `s_swipe` différents dans `tools/ugc_mix.py`.
- Conflit dans `docs/validation.md` ou `docs/posting-log.md` : garder les lignes des deux côtés, puis `python3 tools/usine.py`.
  Dans `assets/music/README.md` : réunir les listes « Utilisée dans ». Dans `tools/remotion/src/Root.tsx` : garder les deux blocs.
- **Fusionner avec un vrai commit de fusion, jamais en écrasant (squash)** : les posts Metricool pointent vers des fichiers épinglés sur les
  commits d'origine.
- Conflit dans `docs/dashboard/data.js`, `docs/registre.csv` ou `docs/stats/planning.json` : garder n'importe quel côté, puis `python3 tools/usine.py`.
- Avant de supprimer une branche : `git merge-base --is-ancestor <branche> HEAD` doit réussir.

## 11. Les mots de l'usine

| Mot | Sens |
|---|---|
| marque | un des 4 espaces Metricool, avec ses comptes ; pas une autre entreprise |
| version, `vK` | un rendu livré d'une vidéo ; `_en`, `_fr`, `_es` = langue ; `v1a`, `v1b` = même montage, autre titre |
| créneau | une heure de publication d'une marque |
| brouillon | post Metricool avec `draft: true` : ne part pas, ne compte pas |
| hook | ce qu'on voit et entend dans les 3 premières secondes |
| Nuclear lock | le verrou que rien n'arrête avant la fin du timer ; « Hard Lock » sur l'App Store |
| zappeurs (skip) | part des gens partis avant 3 s ; sur Instagram, 36 % ou moins pour percer |
| UGC | clip face caméra ; ici, souvent une personne générée par IA |
| prise | le clip brut d'où sortent plusieurs montages |
| registre | `docs/validation.md` pour les statuts, `docs/registre.csv` pour le catalogue |
