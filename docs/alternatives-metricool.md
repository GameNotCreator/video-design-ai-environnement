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
