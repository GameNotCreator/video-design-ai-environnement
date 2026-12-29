---
name: campagne-meta-ads
description: >
  Prépare, configure, suit et améliore une campagne Meta Ads (Facebook et Instagram payants) sans dépenser un centime sans accord :
  plan de test, budget et coût maximal par client, noms et UTM, contrôle des créations et des droits, réglage pas à pas du
  Gestionnaire de publicités, lecture d'un export, décision garder / couper / décliner / monter, et posts Metricool réutilisés en
  pub. À utiliser dès qu'on parle de Meta Ads, Facebook Ads, pub Instagram, campagne sponsorisée, budget pub, CTR, coût par
  résultat, phase d'apprentissage, reciblage, « lance une pub », « ma pub ne marche pas », « je coupe ou je garde ? ».
  Ne pas utiliser pour des posts sans budget, pour Google ou TikTok Ads, ni pour monter la vidéo elle-même.
---

# Campagne Meta Ads

## Objectif

Mener une campagne qui **apprend quelque chose** à chaque semaine et dont chaque euro a été accepté. Le skill prépare, vérifie,
lit et propose. L'argent, lui, ne bouge que sur un oui écrit.

## Ce qu'il faut au départ

| Entrée | Si elle manque |
|---|---|
| Produit, page d'arrivée, prix réel | Demander : sans prix, pas de coût maximal |
| Pays, langue, budget par jour, durée, plafond total | Proposer avec `plan_budget.py`, faire valider |
| Compte publicitaire, page Facebook, compte Instagram affichés | Demander, ne pas choisir à la place du client |
| Ce qui est mesuré (pixel, API Conversions, appli) | Le vérifier **avant** la première pub |
| 4 à 8 créations dont on a les droits | Les lister, dire lesquelles bloquent |

Outils : `python3` (scripts sans dépendance) ; un connecteur publicitaire si la session en a un (Windsor.ai `facebook`, connecteur
Meta…), sinon l'interface, avec le client aux commandes ; Metricool pour les posts organiques.

## L'argent : ce qui ne se négocie pas

1. Un **oui écrit** sur : compte, objectif, pays, budget par jour, date de fin, créations. Il vaut pour cette campagne seulement.
2. Tout se crée **en pause**. Mettre en ligne est une deuxième question, avec un deuxième oui.
3. Toujours une date de fin **et** un plafond de dépense sur le compte. Une pub oubliée vide une carte.
4. Sans nouvel accord : pas de hausse, de copie active, de règle automatique, de bouton « Booster ».
5. Mettre en pause pour arrêter une perte : permis seulement sous une limite fixée d'avance, et on le dit tout de suite.
6. Montants, identifiants de compte, listes de clients : dans la conversation, jamais dans un dépôt ou une page publique.

Pourquoi si strict : une erreur de texte se corrige, une dépense non.

## Déroulé

1. **Mesurer d'abord.** Un parcours complet (clic, page, action) apparaît dans le Gestionnaire d'événements.
   Détail : [references/configuration.md](references/configuration.md).
2. **Fixer le coût maximal**, à partir de ce qu'un client rapporte :
   `plan_budget.py --valeur-client … --taux essai:… --budget …`.
3. **Écrire le plan** : copier `assets/campagne.exemple.json`, le remplir, lancer
   `plan_campagne.py campagne.json --fiche fiche_accord.md` jusqu'à **PRÊT À VALIDER**.
4. **Envoyer la fiche** au client. Attendre le oui.
5. **Créer en pause**, relire chaque aperçu sur un téléphone, demander le second oui, activer.
6. **Ne rien toucher 7 jours**, sauf erreur ou limite d'arrêt atteinte. Vérifier chaque jour dépense, refus et lien.
7. **Juger** : `juger_pubs.py export.csv --cible … --avant semaine_avant.csv`, puis proposer une seule suite.
8. **Refaire du neuf** chaque semaine à partir de la gagnante. Méthodes : [references/methodes.md](references/methodes.md).

## Règles de décision

| Situation | Décision |
|---|---|
| Budget trop petit pour ~50 résultats par semaine | Un seul ensemble, un événement plus fréquent, ou plus long. Jamais plus d'ensembles |
| Première campagne | `TEST` seule : 1 ensemble large, 4 à 8 pubs d'angles différents. `SCALE`, `RETARGET`, `ZOMBIE` viennent après |
| Quel public ? | Pays + 18 ans et plus. Pour toucher un autre groupe, **changer la création**, pas la pile d'intérêts |
| Moins de 50 résultats | « Trop tôt », on le dit. Exception : 3 fois la cible dépensée sans aucun résultat |
| Coût sous la cible, 50 résultats | Gagnante : textes, puis titres, puis image ; +20 % au plus tous les 3 jours, avec accord |
| Coût +25 % **et** un autre signal (CTR, accroche, fréquence ≥ 3) | Usée : remplacer. Un seul signal : nouvelle accroche, même idée |
| Bon CTR, peu de résultats | La page ne tient pas la promesse : même titre des deux côtés |
| CTR sous 1 % | Accroche, titre ou image. Pas de budget en plus |
| « On met plus d'argent ? » alors que le coût monte | Non : corriger d'abord |
| Post organique qui a bien marché | L'utiliser en « publication existante » : il garde ses commentaires |

À éviter : « Le CTR est monté, je double le budget ce soir. »
Préférer : « Coût 1,33 pour une cible de 1,50, 60 résultats en 7 jours. Je propose de passer de 12 à 14 € par jour jusqu'au 21. Oui ? »

## Contraintes sur les créations

- Un problème, une solution, un message ; compréhensible sans le son en 3 secondes ; ne ressemble pas à une pub.
- Cinq questions à **oui** pour chaque pub : son, image, faits, santé, étiquette IA. Un son « tendance » de la plateforme n'est pas à vous.
- Jamais sous-entendre qu'on connaît la personne (âge, santé, dettes, religion) : « Pour ceux qui passent leurs examens en
  janvier », pas « Toi qui as un trouble de l'attention ».
- « Gratuit » seulement si tout est gratuit. Pas de faux avis, pas de fausse capture présentée comme vraie.
- Rien d'important hors de y 330 à 1248 sur un 1080×1920 : le même fichier sert aux Reels, aux Stories et, recadré, au fil.

## Pannes fréquentes

| Symptôme | Cause et remède |
|---|---|
| Actions comptées deux fois | Pixel et API sans le même `event_id` |
| Budget partagé impossible à publier | Les ensembles n'ont pas le même objectif de performance ; il est figé après publication : recréer |
| Installations absentes des rapports | Lien direct vers la boutique : passer par une page, ou par l'objectif Promotion d'appli |
| L'aperçu à côté du formulaire est faux | Un fichier par emplacement le perturbe : juger sur le lien de partage ou un téléphone |
| « Apprentissage limité » | Trop peu de résultats : regrouper, ou événement plus fréquent |
| L'apprentissage repart | Budget changé de plus de 20 %, public, événement, enchère ou création modifiés |
| Campagne qui démarre à la mauvaise heure | Fuseau du compte, choisi à sa création |

## Contrôle qualité

- [ ] `plan_campagne.py` finit sur PRÊT À VALIDER et chaque `!` restant est expliqué au client.
- [ ] La fiche porte compte, dates, dépense maximale et limite d'arrêt ; le oui écrit est cité.
- [ ] Après création : tout est en pause, noms conformes, liens ouverts sur un téléphone, UTM présents.
- [ ] Tout jugement cite la dépense, le nombre de résultats et la cible, et dit quand c'est trop tôt.
- [ ] Une seule recommandation, la plus utile, avec le montant exact si elle coûte.

## Ce qu'on livre

Avant : `campagne.json`, `fiche_accord.md`. Pendant : une ligne, seulement s'il y a un problème. Chaque semaine : cinq lignes
(dépense, coût par résultat, gagnante, perdante, prochaine demande) et le tableau de `juger_pubs.py`.

## Ressources

- [references/methodes.md](references/methodes.md) : les principes et 8 méthodes d'annonceurs, avec leurs limites. **Étapes 3 et 8.**
- [references/configuration.md](references/configuration.md) : comptes, mesure, réglages écran par écran, Metricool. **Étapes 1 et 5.**
