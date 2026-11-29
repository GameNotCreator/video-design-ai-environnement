# Remplacer Metricool (limite mensuelle atteinte le 29/11) : options gratuites et illimitées

Demande du client le 29/11 : « J'ai fini la limite Metricool par mois, donne-moi l'alternative, gratuite et illimitée.
Cherche sur GitHub. » Recherche GitHub du 29/11 (`gh api search/repositories`, triée par étoiles).

| Outil | Licence, popularité | Réseaux | Gratuit / illimité | Ce qu'il faut |
|---|---|---|---|---|
| **Postiz** (`gitroomhq/postiz-app`) | AGPL-3.0, ~42 600 ★, actif (29/11) | TikTok, Instagram, Facebook, YouTube, X, LinkedIn… | Oui en auto-hébergé : « Free forever », comptes et posts illimités (README) | un serveur 24 h/24 (Docker : Postgres, Redis) ; ses propres apps développeur sur chaque réseau |
| Mixpost Lite (`inovector/mixpost`) | MIT, ~4 000 ★ | version gratuite limitée (à ma connaissance sans TikTok ni YouTube, réservés à Pro) | partiel | serveur Laravel |
| trypost, brightbean-studio, postiz-cheap | AGPL/MIT, 1 400–2 700 ★ | variés | oui (auto-hébergé) | plus jeunes, moins éprouvés |
| tiktok-uploader (`wkaisertexas/tiktok-uploader`) | MIT, ~800 ★ | TikTok seul, via le navigateur connecté (cookies) | oui | non officiel : risque pour le compte |
| Publication directe par l'agent (API officielles) | – | Instagram, Facebook, YouTube, TikTok | oui (quotas : YouTube ~6 envois/jour, Instagram ≥ 50 posts/24 h) | les mêmes apps développeur ; pas de serveur : les tâches planifiées publient à l'heure |

Contraintes communes à toute solution gratuite (pas propres à Postiz) :
- **Meta (Facebook + Instagram)** : une app Meta en mode développement publie tout de suite sur les comptes de son
  propriétaire (Instagram pro relié à la page Facebook).
- **YouTube** : un projet Google non vérifié publie les vidéos **en privé** tant qu'il n'a pas passé l'audit de l'API
  YouTube ; quota par défaut 10 000 unités/jour (un envoi = 1 600) → 6 Shorts/jour, assez pour 3 par nuit.
- **TikTok** : une app non auditée publie **en privé** (SELF_ONLY) ; l'audit prend des jours à des semaines.
- Metricool gratuit reprend au début du mois suivant (1/12) ; les posts déjà programmés restent dans le planificateur.

## Essais du 29/11 (demande du client : « essaye tous ces outils »)

Fait dans la session cloud (Docker, PHP 8.3, Node 22, Python 3.13 ; PostgreSQL, MariaDB et Redis installés pour l'essai).

| Outil | Résultat de l'essai | Ce qu'il manque pour publier |
|---|---|---|
| **Postiz** | **Fonctionne.** Compilé depuis les sources (son image Docker est sur ghcr.io, bloqué ici), avec Temporal (image via `mirror.gcr.io`, base PostgreSQL ; il a fallu retirer les champs de recherche d'exemple de Temporal, limite de 3 champs texte sans Elasticsearch). Compte créé ; la fenêtre « Connect Your Channels » propose Instagram (Facebook Business et Standalone), Facebook Page, YouTube, TikTok. Capture : `docs/tools/postiz-channels.png`. | les identifiants des apps développeur (`FACEBOOK_APP_ID/SECRET`, `YOUTUBE_CLIENT_ID/SECRET`, `TIKTOK_CLIENT_ID/SECRET`) et un serveur permanent |
| **brightbean-studio** | **Fonctionne.** Installé (pip, PostgreSQL), compte créé ; la page « Connect a Platform » propose Facebook, Instagram (via page Facebook ou direct), TikTok, YouTube, tous « Not Configured ». Son code confirme : une app TikTok non auditée ne publie qu'en privé (`SELF_ONLY`). Capture : `docs/tools/brightbean-connect.png`. | les mêmes identifiants d'apps, un serveur permanent |
| **tiktok-uploader** | **Fonctionne techniquement.** Installé (Playwright 1.65 + Chromium de la machine) ; essai avec une fausse session : le navigateur atteint la page d'envoi de TikTok et s'arrête à la connexion (normal). Gère l'heure de publication (`-t`) et la visibilité. | le fichier de cookies du compte TikTok du client (non officiel, risque pour le compte) |
| **trypost** | **Pas installable ici.** Exige PHP 8.4 (la machine a 8.3) et Composer doit télécharger les archives GitHub, bloquées dans cette session : il clone les dépôts entiers à la place (disque plein, 12 Go). | un serveur avec PHP 8.4 et accès normal à GitHub |
| **Mixpost Lite** | **Pas installable ici**, même raison (archives GitHub bloquées, 7 Go de clones). | idem ; et la version gratuite est limitée |
| Publication directe par l'agent | YouTube Data API joignable ; `graph.facebook.com`, `graph.instagram.com`, `open.tiktokapis.com` **bloqués** par le réseau de la session (à autoriser si on choisit cette voie). | les apps développeur + l'autorisation de ces hôtes |

Conclusion : **Postiz** est le plus complet et le seul testé de bout en bout jusqu'à l'écran de connexion des réseaux ;
brightbean-studio est l'alternative plus légère (Django). Les deux demandent un serveur allumé en permanence (pas cette
session cloud, qui s'éteint) et les apps développeur Meta, Google et TikTok du client.

> 29/11 15:00 : malgré la limite annoncée par le client, Metricool accepte encore les programmations par l'API (video-52 programmée normalement).
>
> **Correction du 29/11 23:05** : Metricool accepte la programmation, mais la publication échoue à l'heure prévue
> (« You have reached your Metricool account limit ») depuis le 29/11 04:00. Rien n'est sorti depuis ; voir
> l'alerte dans `docs/performance-notes.md`.
