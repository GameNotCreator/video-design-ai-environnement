# Le tableau de bord

**La page** : https://gamenotcreator.github.io/video-design-ai-environnement/ (GitHub Pages, dossier `docs/` de `main`). Demande du client du 24/12 : voir
« clairement comment l'usine va et comment elle marche » (`docs/strategie.md` §0n). Il l'ouvre surtout pour savoir ce qui sort, ce qui attend sa réponse et ce qui
marche.

## La règle : toute donnée neuve va dans la page

À chaque fois qu'un agent lit Metricool, Windsor ou les stats publiques, programme un post, livre une vidéo ou reçoit une réponse du client :

```sh
python3 tools/metricool_save.py     # seulement si Metricool vient d'être lu dans cette session
python3 tools/usine.py              # contrôle, registre, puis refait la page ; doit finir sur PASS
git add -A && git commit && git push origin HEAD:main
```

La page en ligne change une à deux minutes après le push. Une donnée restée sur une autre branche n'y est pas.

## Lire Metricool pour la page (une fois par jour, dans l'analyse de 12:47)

Pour chacune des 4 marques (`docs/usine.md` §4), du 19/11 ou des 30 derniers jours à demain :

| Appel | Contenu |
|---|---|
| `getScheduledPosts` | du jour J−3 au dernier post programmé, par fenêtres de 3 à 6 jours (une fenêtre trop grande est refusée) |
| `getAnalyticsDataByMetrics` TikTok | `TKPO02 TKPO03 TKPO06 TKPO07 TKPO08 TKPO09 TKPO10 TKPO23 TKPO15 TKPO16` |
| … YouTube | `YTVP02 YTVP04 YTVP17 YTVP06 YTVP09 YTVP11 YTVP12 YTVP08` |
| … Instagram (pas la marque Welockin : rien n'y sort) | `IGRE02 IGRE06 IGRE23 IGRE10 IGRE07 IGRE21 IGRE12 IGRE30 IGRE24` |
| … abonnés | `TKEV07 YTEV01 IGEV01` |

`tools/metricool_save.py` retrouve ces réponses dans l'historique de la session Claude Code : rien à recopier. Il range le planning dans
`docs/stats/planning.json`, les chiffres dans `docs/stats/<date>/metricool_posts.csv`, les abonnés dans `docs/stats/followers.csv`, et n'écrit jamais l'adresse
e-mail que Metricool joint à chaque post. Un post absent d'une fenêtre relue est retiré du planning : il a été supprimé ou déplacé.

## Ce qui est à nous, ce qui est généré

| Fichier | Rôle |
|---|---|
| `docs/index.html`, `docs/dashboard/app.js`, `docs/dashboard/style.css` | la page ; aucun chiffre dedans |
| `docs/dashboard/data.js` | **généré** par `tools/dashboard.py`, ne pas éditer. Conflit de fusion : garder n'importe lequel, puis relancer |
| `docs/dashboard/thumbs/` | miniatures, refaites quand un poster change |
| `docs/stats/activity.csv` | modifications par jour (un clone partiel ne connaît pas tout l'historique) |

Un texte faux dans la page se corrige **dans son document** (`docs/usine.md` §7), jamais dans la page. Ce qu'elle lit : les règles et les tâches dans `docs/usine.md`,
les demandes dans `docs/strategie.md`, les réponses dans `docs/validation.md`, les idées dans `docs/backlog.md`, les leçons dans `docs/performance-notes.md`, les faits
dans `brand/welockin/facts.md`. Renommer un titre de section dans ces fichiers = vérifier que `tools/dashboard.py` ne signale rien.

## Vie privée

La page est **publique**, comme le dépôt. `tools/dashboard.py` masque les noms et les adresses (liste `REDACT`) et s'arrête s'il en reste un. Elle demande aux moteurs
de recherche de ne pas l'indexer, mais qui a le lien la voit. Jamais de montant de pub, de prix, de clé ni d'image Pinterest.

## Vérifier une modification de la page

`python3 -m http.server 8123 -d docs`, puis ouvrir les 8 rubriques en 1360 et en 390 de large, en clair et en sombre : pas d'erreur dans la console, pas de défilement
horizontal. `python3 tools/dashboard.py --single page.html` met tout dans un seul fichier, à envoyer au client. Couleurs : bleu, orange, vert d'eau et jaune = les
4 marques, dans cet ordre, et rien d'autre ; le rouge du fez sert à la page, vert, ambre et rouge foncé aux états, toujours avec un mot.

## Carrousels et diffusion

Depuis le 24 décembre, déposer **chaque nouveau carrousel sur main** avec son identifiant, sa version, sa marque, ses trois images et sa légende. Les sources sont dans `carousels/`. La [rubrique Carrousels](https://gamenotcreator.github.io/video-design-ai-environnement/#carrousels) lit l’index créé par `python3 tools/carousel-studio/register.py`. Suivre le [guide du studio](../tools/carousel-studio/README.md). Les décisions de cet onglet sont indépendantes des validations de vidéos.

« Approuver » et « Refuser » enregistrent un choix sur l’appareil. Utiliser ensuite « Copier pour le chat » ou « Préparer sur GitHub », puis confirmer la création du ticket. Le ticket est public et ne contient que les identifiants, versions et décisions. Le choix est inscrit dans le registre après vérification de sa provenance. Un refus exclut toujours la version.

Le registre distingue la diffusion automatique de la décision du client. Pour les nouvelles séries de Welockin2, Welockin3 et Welockin4, afficher `"distribution": "automatic"` séparément du statut `pending`. Pour Welockin, TikTok et Facebook sont automatiques sans changer le statut de la version. Seul Instagram officiel exige une validation explicite de l’identifiant et de la version. Un refus vaut pour tous les réseaux. Compter un seul diaporama par marque et par jour à 18 h (`Europe/Zurich`), même s’il apparaît sur plusieurs réseaux. Vérifier la programmation effective dans Metricool et `docs/posting-log.md` avant de l’afficher.
