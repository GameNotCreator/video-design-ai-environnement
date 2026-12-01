# Stratégie et instructions de publication (mise à jour du 01/12/2026)

Ce fichier regroupe les **instructions en vigueur** pour la production et la publication automatiques. Il complète
`AGENTS.md` (le studio) et `docs/posting.md` (la procédure Metricool) ; en cas de conflit, la demande du client la plus
récente, notée ici, l'emporte. Chaque tâche planifiée le lit au début de son passage.

## 1. Demandes du client du 01/12

| Demande | Ce que ça change |
|---|---|
| « J'ai changé le TikTok dans Metricool, celui que je viens de mettre est meilleur » | TikTok = **@welockin.study** (plus @study_lock.in) |
| « Oui, republie les vidéos sur welockin.study » | 11 vidéos du studio sorties sur @study_lock.in republiées sur @welockin.study, TikTok seul, du 02 au 07/12 |
| « Je viens de payer le plan Starter, utilise-le à notre avantage » | plus de limite mensuelle ; meilleures heures, premier commentaire, concurrents (§4) |
| « Décale 17:00 à 18:00 » | créneaux FR : **08:00, 11:00, 14:00, 18:00, 20:00, 23:00** |
| « Les concurrents sont Opal et Brainrot » | suivi et comparaison chaque semaine (§5) |

Demandes plus anciennes toujours en vigueur : 6 vidéos FR par jour, nouvelles vidéos seulement (jamais d'ancienne vidéo
ni de remake), YouTube toujours en anglais (3 par nuit), jamais LinkedIn ni les comptes perso (TikTok « Hedi Fourati »,
Threads), analyser l'impact à chaque passage, aucun fait inventé (`brand/welockin/facts.md`).

## 2. Calendrier

| Quoi | Où | Quand (heure de Zurich) |
|---|---|---|
| Vidéo FR du jour (une nouvelle vidéo par créneau) | TikTok @welockin.study + Facebook Reel + Instagram Reel, un seul post | **08:00, 11:00, 14:00, 18:00, 20:00, 23:00** |
| Version anglaise de chaque vidéo | YouTube Short @welockin-students | 00:00, 02:00, 04:00 (3 par nuit, public US) |
| Republications et tests TikTok seuls | TikTok @welockin.study | **12:30 et 16:00** (pics d'audience TikTok d'après Metricool, entre nos créneaux) |

- La vidéo la plus forte du jour va à **23:00** (règle mesurée sur Instagram : Le sommeil 1 354, L'été 1 285, contre
  23–214 pour les autres créneaux).
- 18:00 remplace 17:00 : c'est aussi l'un des trois pics TikTok et Instagram de Metricool (avec 10:00 et 12:00).
- Les publications déjà programmées à 17:00 ont été déplacées à 18:00 (01/12, 02/12, 03/12) ; les republications
  prévues à 18:30 à 16:00, pour ne pas tomber 30 minutes après la vidéo de 18:00.

## 3. Comptes

| Réseau | Compte | Langue |
|---|---|---|
| TikTok | **@welockin.study** (depuis le 01/12) | FR |
| Instagram | welock.in | FR |
| Facebook | page Welockin (1426570190546010) | FR |
| YouTube | @welockin-students | **EN uniquement** |

## 4. Metricool Starter : comment on s'en sert

1. **Pas de limite mensuelle** : on garde la cadence complète (6 FR + 3 Shorts par jour + les publications TikTok en plus)
   sans craindre un blocage comme celui des 29–30/11. On vérifie quand même les statuts `ERROR` à chaque passage.
2. **Meilleures heures** (`getBestTimeToPostByNetwork`) : relevées le 01/12 ; à relever de nouveau le dimanche. On les
   utilise pour les publications TikTok supplémentaires ; pour les créneaux FR, nos chiffres priment (23:00).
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
- Comptes sociaux officiels : pas trouvés par recherche ; à ajouter par le client dans Metricool (la recherche de
  Metricool trouve les comptes par nom), et à noter ici.

Ce qu'on en tire (sans jamais les nommer ni les comparer à l'écran : pas de publicité comparative, pas de marques tierces) :

1. **Notre différence, dite avec nos faits** (`facts.md`) : le **verrou impossible à désactiver** avant la fin du timer
   (le mode Nuclear survit au redémarrage et à la désinstallation), **iOS, macOS et Windows**, une session qui verrouille
   tous les appareils à la fois, **fait par des étudiants pour des étudiants**. Les deux concurrents parlent de
   « contrôle » et de « friction » ; nous, d'un verrou qui ne cède pas.
2. **Le ton** : Brainrot joue l'humour « brainrot » ; nous gardons l'émotion de la série « Deux trajectoires » (un être
   vivant qui attend), ce qui marche chez nous (Instagram 23:00, YouTube ~1 000 vues par Short).
3. **Le volume sur TikTok** : on ne peut pas produire 50 vidéos par jour (un rendu ≈ 25 min), mais on ajoute des
   publications TikTok seules aux pics (12:30, 16:00) : d'abord les 11 republications (02–07/12), puis, à partir du 08/12,
   **une variante de hook par jour** (même film, première image ou texte d'accroche différent) pour tester ce qui retient
   à 1 s. Plafond : 8 TikToks par jour ; on mesure l'effet de la cadence (vues par vidéo) dans l'analyse quotidienne.
4. **Un nouvel épisode qui montre le verrou** : « Le Nuclear lock » (backlog) : à 1 h du matin, il veut rouvrir TikTok ;
   en haut il n'a rien verrouillé, en bas la session refuse (« Verrouillé · 0:42:10 »), il redémarre, désinstalle : le
   verrou tient (`facts.md`), il rit et va dormir. C'est notre
   avantage produit, montré dans la grammaire de la série.

## 6. Mesure

- **À chaque passage** : statut des publications (ERROR ?), impact rapide (Metricool 4 jours), une ligne au client.
- **Chaque jour à 12:47** : relevé complet (Metricool, Windsor, stats publiques), `docs/stats/evolution.md`,
  `docs/performance-notes.md`, backlog.
- **Chaque dimanche à 20:13** : bilan de la semaine + **comparaison avec Opal et Brainrot** (Metricool Concurrents dès
  qu'ils sont ajoutés) + meilleures heures relevées de nouveau + scripts de la semaine suivante.
