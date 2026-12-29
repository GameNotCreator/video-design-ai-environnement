# Configurer, écran par écran

Les libellés de Meta bougent : chercher l'idée, pas le mot exact.

## 1. Comptes (une fois, par le client)
1. Portefeuille d'entreprise sur business.facebook.com, avec son email professionnel.
2. Relier la page Facebook, puis le compte Instagram.
3. Compte publicitaire : **fuseau et devise se choisissent ici** et ne se changent presque plus. Moyen de paiement ajouté par le client.
4. Plafond de dépense du compte, dans la facturation.
L'agent ne saisit jamais de mot de passe ni de carte. Donner l'accès minimal : analyste pour lire, annonceur pour créer.

## 2. Mesure
1. Pixel sur le site **et** API Conversions, avec le même `event_id` pour chaque action.
2. Bandeau de consentement avant le déclenchement (obligatoire en Europe), page de confidentialité à jour.
3. Un événement par action utile : clic sur le bouton, inscription, achat.
4. Appli mobile : SDK Meta ou outil de mesure mobile, avec installation, première utilisation réussie, essai, abonnement.
5. Liens : `utm_source=meta&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}` (`plan_campagne.py` les écrit).
6. Faire soi-même le parcours, vérifier **un** événement et pas deux, garder la capture.

## 3. Campagne
| Objectif | Pour quoi |
|---|---|
| Ventes | Une action mesurée sur le site |
| Promotion d'appli | Installations puis actions dans l'appli, si l'appli envoie ses événements |
| Prospects | Un contact, contre quelque chose d'utile |
| Trafic | Apprendre quelles créations plaisent quand rien d'autre n'est mesuré |
| Interactions, notoriété | Rarement : ça ramène des likes, pas des clients |

Configuration manuelle. Catégorie spéciale : crédit, emploi, logement, finance, politique ou société ; sinon aucune.
Noms : `<MARQUE>_<TEST|SCALE|RETARGET|ZOMBIE>_<objectif>_<pays>_<langue>_<AAAAMMJJ>`.

## 4. Ensemble
Budget **quotidien**, date de fin, pays, 18 ans et plus, langue de la pub, emplacements automatiques. En échange, fournir 4:5
(1080×1350) et 9:16 (1080×1920). Relire l'objectif de performance : **il se fige à la publication** et doit être le même pour tous
les ensembles d'une campagne à budget partagé.

## 5. Pub
Nom `<élément_vK>_<format>_<angle>_<groupe>_<langue>`. Désactiver les retouches automatiques qu'on n'a pas vues. Cocher la mention de
contenu IA si un visage ou une voix est généré. Vérifier Reels, Stories et fil sur un vrai téléphone.

## 6. Créer avec un connecteur
Lire d'abord les actions disponibles et leur schéma. Avec Windsor.ai (`facebook`) : lecture par `get_fields` puis `get_data` ; création
par `create_campaign`, `create_adset`, `create_ad`, en pause ; l'activation est une action à part. Montrer au client l'appel exact avant
de le lancer. Si l'essai du connecteur limite l'historique à 30 jours, demander 29 jours et exporter chaque semaine en CSV.

## 7. Metricool
Metricool sert ici à **publier l'organique** qui nourrit les pubs, pas à créer les campagnes.
1. Publier les variantes en posts normaux, à au moins 3 h d'écart, après l'accord sur chaque vidéo.
2. Après 3 à 7 jours, comparer accroche, durée regardée, partages et clics.
3. La meilleure devient une pub : Gestionnaire → Pub → « Utiliser une publication existante ». Vérifier d'abord le son : une musique de
   la plateforme autorisée en organique ne l'est pas en pub.
4. Dans le bilan, garder organique et payant dans deux colonnes : une vidéo sponsorisée gonfle ses vues.
Meilleure heure : `getBestTimeToPostByNetwork`. Programmation : `createScheduledPost`, avec fuseau explicite.

## 8. Export à lire
Gestionnaire → Rapports → niveau **Pub**, 7 jours, colonnes : nom de la pub, montant dépensé, impressions, couverture, clics sur un
lien, résultats, lectures de 3 secondes → CSV. `juger_pubs.py` reconnaît les noms français et anglais.

## Avant d'activer
- [ ] Oui écrit, montant et date de fin compris · tout en pause · plafond posé
- [ ] Événement reçu une seule fois · UTM · noms
- [ ] Titre de la pub = titre de la page · page ouverte sur un téléphone, bouton qui marche
- [ ] Cinq droits à oui · fuseau vérifié
