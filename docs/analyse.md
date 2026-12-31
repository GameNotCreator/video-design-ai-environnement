# Analyse : évolution, impact, prochains scripts (tâches planifiées)

**Règles, comptes et créneaux du jour : `docs/usine.md` §3 et §4.** Le texte des tâches planifiées cite encore les anciennes (3 vidéos FR par jour, YouTube
la nuit) : la page usine gagne.

Demande du client le 27/11 : « des rappels ou des tâches planifiées pour analyser l'évolution, les impacts, les
prochains scripts à faire ». Deux tâches planifiées reviennent dans la session de production :

| Tâche | Quand (Europe/Zurich) | Ce qu'elle fait |
|---|---|---|
| **Analyse quotidienne** | ~~tous les jours à 12:47~~ **arrêtée le 31/12 à la demande du client** (« Arrête la task ») ; désactivée, pas supprimée | relevé des stats, évolution de chaque vidéo, règles, backlog, 5 lignes au client |
| **Bilan de la semaine** | dimanche à 20:13 | semaine contre semaine, décisions de format et de cadence, scripts de la semaine suivante, rapport |

Chaque passage de publication (`docs/posting.md`) fait aussi un **relevé d'impact rapide**
(demande du client le 28/11 : « n'oublie pas d'analyser ton impact à chaque fois ») : Metricool sur 4 jours, la meilleure
vidéo de chaque plateforme, ce qu'elle a de différent, et le choix de la prochaine idée en conséquence.

## 1. Relever (chaque jour)

- **Metricool**, les **4 marques** (blogId : `docs/usine.md` §4) : `getAnalyticsDataByMetrics`,
  30 derniers jours, un appel par marque et par réseau, métriques de `docs/stats/metricool.md` → `docs/stats/<date>/metricool_<réseau>.csv`.
  Les posts publiés par Metricool : leur `publicUrl` va dans `docs/posting-log.md` et leurs ids dans `docs/stats/videos.csv`.
- **Windsor** (YouTube, rétention seconde par seconde ; ancien TikTok @welockin.study) : `docs/stats/windsor.md`,
  `date_preset: "last_29dT"`, puis `python3 tools/windsor_merge.py`.
- **Public** : `. tools/env.sh && python3 tools/stats.py`.
- **Carrousels** : `tools/check_spacing.py` sur la file de chaque marque. Tout carrousel ou post photo à venir sans le oui du client passe en brouillon
  (`updateScheduledPost`, `draft: true`, post entier renvoyé) **au même passage**, et on le lui dit (demande du 23/12, `docs/strategie.md` §0m).
  **Sauf les diaporamas de 18:00** (Codex, `docs/strategie.md` §0o et §0p) : jamais déplacés ni passés en brouillon. Une vidéo à moins de 3 h
  de 18:00 se signale au client, et on ne la déplace qu'après son oui (24/12).
- Un outil en panne : le dire dans le message au client, analyser avec ce qu'on a, ne rien inventer.

## 2. Évolution (chaque jour) → `docs/stats/evolution.md`

Une ligne par vidéo publiée **et par relevé** (on ajoute, on n'écrase pas) :
`date du relevé | vidéo | plateforme | langue | créneau | âge (h) | vues | likes | commentaires | partages | saves |
% vus en entier ou rétention | temps moyen | abonnés gagnés`.

Lire à **24 h, 48 h et 7 j** (une vidéo de moins de 48 h n'est pas jugée) et comparer, toujours à âge égal :
- les formats (`docs/usine.md` §5) : UGC, mix UGC, format B, pixel ;
- les 4 marques entre elles, et chaque réseau ; les langues (français contre anglais) ;
- les créneaux de chaque marque, nuit contre jour ;
- la cadence : 3 vidéos par jour et par marque les 23 et 24/12, puis une par jour (Welockin2 à 4) et une tous les 3 jours (Welockin) à partir
  du 25/12 : les vues par vidéo remontent-elles ? (le 08/12, à 6 par jour sur un seul compte, TikTok et YouTube étaient tombés à 0) ;
- les pubs, quand il y en aura : `docs/meta-ads.md` §13. La meilleure vidéo organique de la semaine devient candidate à une pub.

## 3. Impact et règles (chaque jour)

Mettre à jour `docs/performance-notes.md` : tableau, ce qui monte, ce qui baisse, abonnés gagnés par plateforme.
Une règle ne change que si **deux vidéos au moins** de plus de 48 h vont dans le même sens.

## 4. Prochains scripts (chaque jour, et en grand le dimanche)

- Réordonner `docs/backlog.md` d'après les règles (le meilleur concept en premier).
- S'il reste moins de 8 lignes « à faire », en écrire (consignes du backlog, faits de `brand/welockin/facts.md` seulement).
- Si la série fait moins bien que les histoires de perte sur 3 épisodes jugés : le dire au client et proposer autre chose.
- **Dimanche** : 7 à 10 nouvelles lignes pour la semaine suivante (titre, idée, hook écrit, la règle ou le chiffre qui la justifie).

## 5. Rendre compte

- **Tableau de bord** : `python3 tools/metricool_save.py` après les appels Metricool (liste exacte : `docs/dashboard.md`), puis `usine.py`, qui refait la page.
- **Chaque jour** : `python3 tools/usine.py` (PASS), commit + push **sur `main`** (`docs/stats/`, `docs/dashboard/`, `docs/performance-notes.md`, `docs/backlog.md`) ; au client, en
  français, 5 lignes max : les chiffres du jour (meilleure vidéo, total par plateforme), ce qui marche, ce qui change
  pour les prochains scripts.
- **Dimanche** : rapport `docs/reports/<date>-semaine.md` (évolution sur la semaine, meilleure et pire vidéo et pourquoi,
  décisions, scripts de la semaine suivante), envoyé au client avec `SendUserFile` ; ne demander son accord que pour ce
  qui change sa demande (format, cadence, plateformes).
