# Meta Ads : la méthode du studio

Écrit le 23/12/2026 à partir de deux documents du client (« des informations capitales, il faut beaucoup se baser dessus ») :

- **[S]** « Learn 97% of Meta Ads in Under 19 minutes », 8 méthodes d'un annonceur qui dit avoir dépensé plus de 300 M$ ;
- **[H]** « How to Run Meta Ads For Beginners 2026 », le tutoriel pas à pas de Hostinger Academy.

Les chiffres de ces vidéos sont **les affirmations de leurs auteurs**, pas des faits vérifiés : ils guident nos tests, ils ne vont
jamais à l'écran ni dans une légende. Les ajouts du studio sont marqués **[WL]**. Les skills Meta (§11) servent à exécuter ; s'ils
contredisent cette page, cette page gagne.

## 0. Où on en est (23/12/2026)

- Deux comptes publicitaires Meta sont reliés au connecteur **Windsor.ai** (`facebook`) : agent en lecture, et en écriture avec accord.
- Aucune campagne n'a diffusé dans les 29 derniers jours. Avant, on ne sait pas : l'essai Windsor s'arrête à 30 jours.
- **Décidé par le client (23/12 au soir)** : première campagne au **Royaume-Uni**, en anglais, créée à la main dans le Gestionnaire de publicités.
  Sélection : 195 v1c, 162 v1, 155 v1, 168 v2 (pour la pub seulement). Aucune n'est utilisable telle quelle, voir §10. Budget, textes et dates :
  fixés avec le client le 24/12, hors dépôt. Départ avec 5 pubs (client, 24/12) : 195 v3a, 162 v3, 168 v2 et les carrousels UK 01 et 02
  (images générées par IA, `carousels/2027-01/UK/`). La 155 v7 est prête mais mise de côté ; la 168 attend une page de crédits photo (CC BY).
- **Publiée par le client le 24/12 vers 03:40 (Zurich)** : `WL_TEST_LEADS_UK_EN_20261224`, objectif Prospects (clic sur un téléchargement), Angleterre, 18-28 ans,
  iPhone, fils + Stories + Reels, du 24/12 au 31/12 à 09:00. À contrôler sur le tableau du client : 5 pubs, la 168 éteinte jusqu'à la page `/credits`,
  aucune vidéo de la 195 restée dans la 162 ou la 168. Pas de jugement avant le 28 ; aucun réglage d'ici au 31. Compte non relié à Windsor.
- **Mesure (vérifié le 24/12)** : pixel Meta en ligne sur welock.in, après accord du visiteur seulement ; `PageView` par page et `Lead` au clic sur un
  téléchargement (`content_name` : ios, macos, windows), reçus par Meta. Aucun SDK Meta dans l'appli iPhone : Meta ne voit pas les installations.
- **Depuis le 24/12 à 23:53 (Zurich), les pubs vont droit sur l'App Store** (demande du client : « C'est pas grave on redirect directement sur l'appstore »).
  Une visite avec `utm_source=meta&utm_medium=paid` est redirigée par welock.in (`lib/adRedirect.ts`, dépôt landing-page, commit `4e7cf9d`) ; le reste du site ne
  change pas. **Toute pub Meta doit garder ces deux paramètres**, sinon elle ouvre le site. Pour ces visites le pixel n'envoie plus ni `PageView` ni `Lead` :
  « 0 prospect » n'est plus un signe d'échec. Objectif de performance conseillé : clics sur un lien ; téléchargements : App Store Connect, par pays et par jour
  (Apple efface `pt` et `ct` quand un iPhone arrive par une redirection, testé le 24/12). À faire par le client dans Meta : cet objectif, et Instagram seul, sans Facebook.
- **Campagne en cours depuis le 25/12 (nuit)** : `WL_TEST_CLICS_UK_EN_20261225`, ensemble `UK_18-28_iPhone_Insta_clics` (clics sur un lien, Instagram seul, Angleterre,
  18-28 ans, iPhone, fin le 31/12 à 09:00), 4 pubs : 195 (le vrai réel du compte), 162, carrousels UK 01 et 02. La 168 devait s'ajouter depuis son réel, dont la
  légende crédite les photos ; il est publié depuis le 26/12 à 10:00 (https://www.instagram.com/reel/DhZ_GlYRcCN/) et peut servir de publication existante. L'ancienne `WL_TEST_LEADS_UK_EN_20261224` doit être éteinte : à confirmer par le client. Appris en route : l'objectif de performance se
  verrouille à la publication, et tous les ensembles d'une campagne à budget partagé doivent avoir le même (erreur 1885760) : dupliquer la campagne entière.
- **Compteur (25/12 à 13:52, Zurich)** : la console admin, bloc « Where they came from », compte les clics redirigés vers l'App Store (source `meta-ads`). Des clics, pas des
  personnes ni des téléchargements ; robots connus exclus. Le premier est un test. Serveur `4e38ffa`, admin `88438ba`, site `6be10e3`.
- **Clic → ouverture de l'app → compte (25/12)** : le serveur garde l'heure de chaque clic depuis 15:06 (Zurich, `6919325`) et la compare aux premières ouvertures de l'app
  iPhone (Royaume-Uni), à 10 et 30 minutes, moins la part du hasard. Une estimation, à lire à partir d'une centaine de clics. Bloc « Do the Meta ads
  bring people in? » de la console admin, publié le 25/12 avec le nouveau tableau de bord (serveur `79eda0a`, admin `f2f3139`, accord du client).

## 1. L'argent : règles absolues

1. **Aucune dépense sans un oui écrit du client** sur : le compte, l'objectif, le pays, le budget par jour, la date de fin, les créations.
   Un « oui » pour une campagne ne vaut pas pour la suivante, ni pour une hausse de budget.
2. Tout se crée **en pause** (`create_campaign`, `create_adset`, `create_ad` de Windsor le font par défaut). L'activation (`enable_*`)
   est une demande à part.
3. Sans nouvel accord : jamais de hausse de budget, de duplication active, de règle automatique qui dépense, de `boost_post`, d'archive ni
   de suppression. Mettre une pub en **pause** pour arrêter une perte est permis si le client a fixé la limite à l'avance ; on le dit tout de suite.
4. Toujours une **date de fin** et un plafond de dépense du compte sur un test : « personne ne veut une pub oubliée qui vide sa carte
   dans six mois » [H].
5. Aucun identifiant de compte, montant dépensé, jeton ou liste de clients dans le dépôt : **il est public**. Les chiffres de pub vont
   au client dans la conversation.
6. L'Instagram et le Facebook officiels restent fermés aux **posts** (demande du 14/12). Une pub a pourtant besoin d'une page Facebook
   et d'un compte Instagram pour s'afficher : demander au client lesquels, ne pas choisir à sa place.

## 2. L'essentiel en 14 principes

1. **La création fait le ciblage.** Meta lit l'image, le texte, l'offre et la page d'arrivée pour décider à qui montrer la pub [S].
   Pour toucher un autre public, on change la création, pas les réglages.
2. **Le volume de créations neuves évite la fatigue.** Une seule gagnante exploitée jusqu'à l'usure est « du travail d'amateur » [S].
3. **Les images fixes d'abord, pour le volume** : moins chères, plus rapides, et parfois devant une vidéo de deux mois et demi [S].
4. **Une pub ne doit pas ressembler à une pub** [S] [H]. On copie les codes de ce que les gens regardent déjà sur la plateforme.
5. **Ce qui a déjà marché en organique passe en pub** [S].
6. **Un problème, une solution, un message** par pub [H].
7. **Les 1 à 3 premières secondes décident** : mouvement, texte gros, phrase surprenante [H].
8. **Ciblage large + création très précise.** Pas de pile d'intérêts [S] ; au plus une ou deux suggestions au départ [H].
9. **Donner du contexte à l'algorithme** : un texte long et précis dit à Meta qui chercher [S].
10. **La pub et la page disent la même chose** : même titre, même promesse [S].
11. **Celui qui n'a pas acheté reçoit une autre raison**, pas la même pub en boucle [S].
12. **On ne vend pas dans la pub** : on amène les bonnes personnes sur la page [S].
13. **L'argent réel compte, pas le pourcentage** : le coût maximal acceptable par client fixe jusqu'où monter [S].
14. **Tester, apprendre, corriger, recommencer.** La première campagne sert à apprendre, pas à faire du trafic [H].

## 3. Comment marche la machine

**Trois niveaux** [H] :

| Niveau | On y règle | Chez nous |
|---|---|---|
| Campagne | l'objectif, le budget si CBO | une par objectif et par pays ou langue |
| Ensemble de pubs | public, budget, dates, emplacements | peu d'ensembles, larges |
| Pub | image ou vidéo, texte, titre, bouton | beaucoup de pubs |

- **L'enchère** n'est pas gagnée par l'argent seul : enchère + qualité de la pub + probabilité d'action. Un petit budget peut gagner
  avec une pub pertinente [H].
- **Phase d'apprentissage** : il faut environ **50 résultats** pour que Meta sache à qui montrer la pub [H], par ensemble et par
  semaine [skills]. Les chiffres bougent beaucoup avant : on ne juge pas et on ne touche à rien.
- Ce qui relance l'apprentissage [skills] : budget changé de plus de 20 %, public changé, événement ou enchère changés, création remplacée.

**Budget qui permet d'apprendre** [WL] = 50 × coût d'un résultat ÷ 7 jours, par ensemble :

| Coût d'un résultat | Budget par jour et par ensemble |
|---|---|
| 0,50 | 3,60 |
| 1 | 7,15 |
| 2 | 14,30 |
| 5 | 35,75 |

Budget plus petit que ça : **un seul ensemble**, ou un résultat plus fréquent (page vue plutôt qu'installation), jamais plus d'ensembles.

## 4. Les 8 méthodes [S], traduites pour WeLockIn

### 1. Des images fixes, en quantité
- Une heure fixe par semaine pour créer du neuf à partir de l'offre gagnante.
- Chez nous : une ligne gagnante = 10 images le même jour. Formats « natifs » qui collent au produit : capture d'un temps d'écran, note
  iPhone, message d'un pote (« t'as commencé ? »), liste écrite à la main, photo de bureau à 2 h du matin avec une phrase.
- Outil : `tools/remotion/` (images par le code, polices de la marque). 4:5 (1080×1350) pour le fil, 9:16 (1080×1920) pour stories et reels.
- Une fausse capture est une **illustration** : jamais présentée comme les chiffres d'une vraie personne.

### 2. Le mot qui désigne (déclencheur d'identité)
- Prendre la meilleure pub, la dupliquer, ajouter **un seul mot** : le groupe visé, dans le titre ou le texte.
- Quels groupes : les 20 % d'utilisateurs qui comptent le plus. On ne les connaît pas encore ; hypothèses à tester : médecine, droit,
  prépa, école d'ingé, master (mémoire), concours, étudiants en échange, « finals » (US).
- Exemple, une ligne puis ses variantes : « Verrouille ton téléphone jusqu'à la fin de ta révision » → « … de ta colle de prépa »,
  « … de ton chapitre d'anat », « … de ton mémoire ».
- **Limite de Meta** : une pub ne doit pas laisser entendre qu'elle connaît l'âge, la santé, l'origine, la religion ou la situation d'argent
  de la personne. « Pour ceux qui passent leurs partiels en janvier » : oui. « Toi qui as 20 ans et un TDAH » : non.

### 3. Cloner le format gagnant
- Ne pas couper toutes les autres pubs pour rouler sur une seule.
- Donner la gagnante à l'agent avec cette consigne : « Lis cette pub, tu en es l'auteur. Si on montre la suivante à cent personnes, pas une
  ne doit deviner qu'elle vient de quelqu'un d'autre. Réécris-la pour <groupe>. »
- Ordre : **texte, puis titres, puis image.** La variante se lit presque pareil, avec deux ou trois détails propres au groupe.
- Les meilleures vont dans une campagne à budget centralisé (CBO), Meta répartit.
- **Campagne « zombie »** : les pubs qui n'ont presque rien dépensé mais auxquelles on croit repartent dans un ensemble à part. L'auteur
  dit y retrouver environ 20 % de gagnantes en plus.

### 4. Ne pas ressembler à une pub
- Point de départ : ce qui a marché en organique. Chez nous (`docs/performance-notes.md`) : l'annonce du client « OUT and FREE »
  (37 621 vues TikTok, 50 fois nos vidéos ; à refaire, le mot « FREE » n'est plus vrai), puis les formats face caméra (UGC) et les règles chiffrées (« 10 minutes = 1 pompe »).
- **Compte témoin** (« burner ») : un compte TikTok et un Instagram neufs qui suivent et aiment seulement la niche étudiante ; leur fil
  montre ce qui monte. C'est le client qui les crée et nous envoie les liens (étape 1 du Format B).

### 5. Ciblage large, création précise
- Test à faire une fois : la même pub dans deux ensembles, un avec intérêts, un avec **seulement le pays**. Même budget, 7 jours, on compare
  le coût par résultat.
- Le contexte est dans la pub : texte long, situation nommée, mots des étudiants (`.agents/product-marketing.md`, « Customer Language »).

### 6. Accorder la pub et la page
- Beaucoup de clics, clic pas cher et peu d'installations = la page ne tient pas la promesse de la pub.
- Meta sert de banc d'essai des titres : 20 à 40 titres pour une même pub, puis le meilleur devient le titre, le sous-titre et la première
  phrase de la page. L'auteur annonce +15 à 20 % de conversion : à mesurer chez nous.
- Contrôle : ouvrir les 3 meilleures pubs à côté de leur page ; titre différent = corrigé sous 24 h.
- Chez nous la page est **welock.in** (Mac, Windows, iPhone) ou la **fiche App Store** (iPhone). On ne modifie pas le site : on propose le
  texte au client.

### 7. Recibler avec une autre raison
La méthode vend un autre produit à ceux qui n'ont pas acheté. WeLockIn n'a qu'une appli : on change **d'angle**.

| Pub de reciblage [S] | Version WeLockIn |
|---|---|
| Répondre à l'objection | « Je vais juste la désactiver » → avec le Nuclear lock, non ; « j'ai besoin de mon tel pour les cours » → on choisit ce qui est bloqué |
| Preuve, en carrousel | aucun témoignage permis à ce jour (`brand/welockin/facts.md`) : montrer l'appli en marche ; demander au client de vrais avis |
| Une autre offre | une autre formule (essai, annuel, à vie), si le client valide ; ou un autre usage : dormir, blocs planifiés, session de groupe, tout bloquer d'un coup sur téléphone et ordinateur |
| Un cadeau utile en soi | un planning de révision, un calcul du temps d'écran sur le semestre |

- La matière vient des vrais freins : l'auteur appelle chaque prospect pour savoir pourquoi il n'a pas acheté. Chez nous : commentaires,
  avis App Store, messages au client.

### 8. Suivre le chiffre qui compte
- Le but n'est pas un beau ratio, c'est le gain total. Un ratio qui passe de 10 à 5 avec cent fois plus de budget rapporte bien plus.
- Trouver le **coût maximal acceptable**, puis monter jusqu'à s'en approcher (§7).
- Regarder l'ensemble de l'activité, pas seulement ce que Meta s'attribue.
- **3 heures par mois** dans les chiffres bruts, par le client lui-même. L'agent prépare la page, il ne remplace pas ce regard.

## 5. Mettre en place, pas à pas [H]

1. **Portefeuille d'entreprise** : business.facebook.com → créer un compte (nom, email pro).
2. **Relier** la page Facebook (Paramètres → Comptes → Pages) puis le compte Instagram.
3. **Compte publicitaire** : Paramètres → Comptes publicitaires → Ajouter. **Fuseau horaire et devise se choisissent là** : Europe/Zurich ;
   une campagne démarre et s'arrête à l'heure du compte. Moyen de paiement.
4. **Mesure** (§6) avant la première pub.
5. **Gestionnaire de publicités → Créer.** Jamais le bouton « Booster » d'un post : moins de contrôle, rien à comparer.
6. **Objectif** (tableau ci-dessous), configuration **manuelle**, nom de campagne (§8).
7. **Catégorie spéciale** : seulement crédit, emploi, logement, finance, politique ou sujets de société. WeLockIn n'en fait pas partie.
8. **Public** : pays, 18 ans et plus [WL], tous les genres, langue de la pub. Suggestions Advantage+ : aucune, ou une ou deux.
9. **Budget quotidien** (plus simple à arrêter qu'un budget total), date de fin.
10. **Emplacements Advantage+** : laisser Meta choisir. En échange, fournir **chaque format** (4:5, 9:16) pour qu'aucune image ne soit déformée.
    Restreindre les emplacements fait souvent monter les coûts.
11. **Création** : texte, titre, description, bouton ; vérifier l'aperçu de chaque emplacement.
12. **Publier en pause**, faire relire au client, puis activer après son oui.

| Objectif | Ce que Meta cherche | Pour nous |
|---|---|---|
| Notoriété | des gens qui retiennent la pub | non |
| Trafic | des clics, des pages vues | pour apprendre quelles créations marchent, tant que rien n'est mesuré |
| Interactions | likes, commentaires | non : ça ne fait pas d'installations |
| Prospects | des contacts par formulaire | seulement avec un cadeau utile (planning de révision) |
| **Promotion d'appli** | des installations, puis des actions dans l'appli | **l'objectif visé**, dès que l'appli envoie ses événements à Meta |
| **Ventes** | une action sur le site | « clic sur Télécharger » de welock.in, pour Mac et Windows |

### Les champs d'une pub

| Champ | Règle |
|---|---|
| Texte principal | un message. Version courte : 125 caractères au plus, avant la coupure. Version longue : la première ligne fait ces 125 caractères, la suite donne le contexte |
| Titre | le bénéfice principal, ou la raison de s'arrêter |
| Description | un complément, souvent invisible : rien d'essentiel dedans |
| Bouton | « Télécharger » ou « En savoir plus », la même action que sur la page |

## 6. Avant la première pub : la mesure

Sans mesure, Meta optimise à l'aveugle. À faire par le client ou son développeur, dans cet ordre (`meta-ads-tracking-setup`) :

1. **Site** : pixel Meta sur welock.in + API Conversions, le même `event_id` des deux côtés (sinon chaque action compte double).
2. **Événement à suivre** : clic sur « Télécharger » (iPhone, Mac, Windows séparés).
3. **Appli iPhone** : SDK Meta ou un outil de mesure mobile, avec les événements installation, **première session terminée**, essai commencé,
   abonnement payé. Mac et Windows ne passent pas par la promotion d'appli : leurs achats passent par Lemon Squeezy, à renvoyer à Meta par
   l'API Conversions.
4. **Consentement** : bandeau cookies valable en Europe avant de déclencher le pixel ; politique de confidentialité à jour.
5. **Liens** : `utm_source=meta&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`.
6. Test d'un parcours complet dans le Gestionnaire d'événements, capture envoyée au client.

## 7. Quel chiffre viser [WL]

**Le modèle** (client, 23/12 au soir) : « C'est gratuit à installer et puis y a des offres payantes dans l'app. » La fiche App Store : essai de 3 jours
(mensuel) ou 7 jours (annuel) puis abonnement, ou licence à vie (`brand/welockin/facts.md`). Donc :

- dans une pub, « Gratuit à télécharger », **jamais « gratuit » seul** : la page le dément, la pub peut être refusée et les avis suivent ;
- le vrai résultat est un **client payant**, pas une installation. On suit la chaîne ci-dessous jusqu'au dernier maillon que l'on sait mesurer.

| Du plus près de l'argent au plus loin | Calcul |
|---|---|
| 1. coût par client payant | dépense ÷ abonnements ou licences payés |
| 2. coût par essai commencé | dépense ÷ essais |
| 3. coût par utilisateur actif | dépense ÷ personnes qui ont fini une première session |
| 4. coût par installation, puis par clic sur « Télécharger », puis par page vue | dépense ÷ nombre |

**Seuil de rentabilité** [S] : coût maximal par client payant = ce qu'un client rapporte en tout, après la part d'Apple ou de Lemon Squeezy. En
remontant : × part des essais qui paient = coût maximal d'un essai, et ainsi de suite. Ex. avec des chiffres **inventés pour le calcul** : un client
rapporte 30, un essai sur quatre paie → un essai peut coûter 7,50 au plus. Le client donne les vrais chiffres ; sans eux, on ne parle pas
d'augmenter le budget. En dessous du seuil on propose de monter, même si le ratio baisse ; au-dessus on corrige.

| Chiffre | Lecture | Si c'est mauvais |
|---|---|---|
| Coût par résultat | le premier à regarder ; il monte = quelque chose s'use | création, puis page ; **ne pas ajouter d'argent** [H] |
| CTR (clics ÷ affichages) | 1 % suffit pour débuter [H] | sous 1 % : hook, titre ou image |
| Vues de 3 s ÷ affichages | l'accroche tient | refaire les 3 premières secondes |
| Durée regardée | la suite tient | raccourcir, avancer la révélation |
| Fréquence | 3 ou plus **et** résultats en baisse = lassitude [H] | nouvelles créations, public plus large |
| Affichages contre couverture | beaucoup d'affichages, peu de personnes = public trop petit [H] | élargir |
| Bon CTR, peu d'installations | la page ne suit pas [S] | §4.6 |

Le CTR d'une pub à mot désigné ne prouve rien seul : comparer aussi le coût par résultat.

## 8. Notre structure de départ

| Campagne | Rôle | Contenu |
|---|---|---|
| `TEST` | trouver des angles | 1 ensemble large par langue, 4 à 8 pubs **vraiment différentes** (angle ou format), budget réparti à égalité |
| `SCALE` | faire grandir | les gagnantes et leurs clones, budget centralisé (CBO), large |
| `RETARGET` | rattraper | seulement quand le public dépasse environ 1 000 personnes ; les 4 angles du §4.7 |
| `ZOMBIE` | seconde chance | les pubs crues bonnes et jamais diffusées |

On commence par **`TEST` seule**. Français (France, Belgique, Suisse) et anglais : deux campagnes, jamais mélangées.

**Noms**, pour que chaque ligne d'un export se relise : `WL_<TEST|SCALE|RETARGET|ZOMBIE>_<objectif>_<pays>_<langue>_<AAAAMMJJ>` ;
la pub : `<video-N_vK ou img-N>_<format>_<angle>_<groupe>_<langue>`, ex. `video-195_v1a_ugc_temps-ecran_finals_en`. Le numéro de la vidéo
relie la pub à `docs/registre.csv`.

### Du test à l'échelle
1. **7 jours sans rien toucher**, sauf erreur ou coût qui dépasse la limite fixée par le client.
2. Gagnante : coût par résultat sous la cible avec 50 résultats. Moins de 50 : « trop tôt », on le dit.
3. Une seule différence entre deux pubs qu'on compare. D'abord l'idée, ensuite ses détails.
4. Elle passe dans `SCALE` avec ses clones (§4.3) ; on la laisse aussi tourner dans `TEST`.
5. Hausse de budget : **20 % au plus, tous les 3 jours au plus**, après 3 jours sous la cible, avec l'accord du client.
6. Usure : coût en hausse de 25 % **et** un autre signal (CTR, accroche) → la remplacer ; un seul signal → nouvelle accroche, même idée.
7. Chaque semaine, 4 à 10 créations neuves. Pas de neuf = pas de hausse de budget.

## 9. Quand les sources se contredisent, notre choix

| Sujet | [S] | [H] | Skills | Chez nous |
|---|---|---|---|---|
| Images ou vidéos | images | vidéos de créateurs (UGC) | mélanger les formats | **les deux** : images pour le volume, UGC déjà faites pour la preuve ; on garde ce qui coûte le moins par résultat |
| Texte | très long | 125 caractères | 125 caractères | tester une version courte et une longue de la même pub |
| Ciblage | aucun, le pays seul | 1 ou 2 intérêts | large ou Advantage+ | large ; le test à 7 jours tranche |
| Objectif au début | – | trafic ou interactions | jamais trafic si on veut des ventes | promotion d'appli ou action sur le site ; trafic seulement tant que rien n'est mesuré |
| Qualité d'image | « sale et natif » | net et propre | – | **natif et lisible** : pas de studio, jamais de flou |
| Couper les perdantes | ne pas tout couper | – | couper au double de la cible | couper sur la règle, jamais au feeling ; garder 4 pubs actives au moins |
| Nombre de pubs par ensemble | des centaines | plusieurs | 4 à 8 | 4 à 8 actives, et du neuf chaque semaine ; plus de pubs que le budget n'en nourrit ne sert à rien |
| Fréquence d'alerte | – | 3 | 2,5 à 4 | 3, et jamais seule : il faut aussi une baisse |
| 8 événements à classer (AEM) | – | – | l'un l'exige, l'autre dit que Meta l'a retiré | ne pas bloquer un lancement pour ça ; regarder ce que demande le Gestionnaire d'événements |

## 10. Ce qu'on a le droit de mettre en pub

Une pub est relue par Meta et engage la marque : plus strict qu'un post. **Cinq questions, toutes à oui :**

1. **Son** : à nous ou sous licence ? Les morceaux de `assets/music/` ont des droits **non vérifiés**, et les vidéos 98 à 150 reprennent
   presque toutes le son d'un autre créateur : **pas en pub telles quelles**. Remplacer par un son original (`mix.py`), la voix seule, ou un
   titre de la bibliothèque sonore de Meta.
2. **Image et idée** : pas les images d'un autre (Pinterest compris, `docs/pinterest.md`), pas la copie reconnaissable d'une pub existante.
3. **Faits** : tout est dans `brand/welockin/facts.md`. Pas de « gratuit » seul, pas de concurrent nommé, pas d'Android, pas de chiffre
   d'utilisateurs, pas d'université ni de classement.
4. **Santé** : pas de promesse (TDAH, addiction, « docteurs »). « Doctors have a new name for… » (série « popcorn brain », 167 à 183) est
   inexact : à couper pour une pub. Exception du client (24/12) : la 168 v2 part telle quelle. Le mot vient d'un chercheur (David Levy, 2011) et des médecins
   l'emploient, mais ce n'est pas un terme médical.
5. **IA** : visage ou voix générés → étiquette IA activée, jamais présentés comme un vrai utilisateur (« ça a marché pour moi »).
   Le client (24/12) : pas de mention sur l'image, « on le configurera sur meta ads » : cocher la case de contenu IA sur chaque pub concernée.

État au 23/12, d'après les `CREDITS` :

| Vidéo | Son | Avant une pub |
|---|---|---|
| L'annonce du client « OUT and FREE » (son post TikTok) | à lui de confirmer | la preuve qu'une annonce simple marche, mais « FREE » n'est plus vrai depuis le 23/12 : en refaire une version juste (« Free to download ») |
| **video-195** (8 titres) | voix seule | à 9 s, l'écran d'accueil montre des applis personnelles (rencontres, santé, banque) : à masquer, dans les 8 versions. « With Christmas and New Year's coming up » : à couper. **Fait dans les v4a, v4b, v4c.** Accord signé de la personne, gardé par le client |
| video-168 v2 | musique originale | retirer « Doctors have a new name… » et le titre « do you have popcorn brain? » ; montage calqué sur la pub d'une autre marque |
| video-155 v1, 162 v1 | instrumentales commerciales | mix sans musique ; 155 : fin « Free on iPhone… » à refaire ; 162 : gros mot à couper, euros à changer pour le Royaume-Uni ; une personne IA y raconte son expérience : à refilmer avec un vrai utilisateur (§10.5) |
| video-183 | musique originale | retirer « Doctors have a new name… » ; montage calqué sur la pub d'une autre marque |
| video-153 à 166 (UGC) | instrumentales commerciales | refaire le mix sans musique : `gain` à 0 et `pre_db` à −90 dans le `sound*.json` de la version, puis `tools/ugc_mix.py` |

**Zone sûre des pubs Reels et Stories** : rien d'important au-dessus de y = 269 ni sous y = 1248 (14 % en haut, 35 % en bas), plus strict que
TikTok (`AGENTS.md` §7). Les fils recadrent un 9:16 au centre en 4:5 (y 285 à 1635) : garder titre et sous-titres entre y = 330 et 1248, et un seul
fichier sert partout. Les sous-titres de nos vidéos sont vers y = 1300 : à remonter dans toute version pub.

**L'aperçu à côté du formulaire de Meta est faux** quand une pub a un fichier par emplacement (24/12) : juger sur l'aperçu du lien de partage ou sur un téléphone.

## 11. Quel skill pour quoi

| Je veux… | Skill |
|---|---|
| comprendre ou construire une campagne | cette page, puis `facebook-ads` (référence, 46 contrôles) |
| installer la mesure | `meta-ads-tracking-setup` |
| produire et tester des créations | `meta-ads-creative-engine`, `ad-creative`, `copywriting` |
| comprendre une baisse, changer un budget | `meta-ads-optimizer` |
| auditer le compte (note, priorités) | `meta-ads-account-audit` |
| juger l'usure pub par pub, analyser un test A/B, des UTM | `marketing-engineering` (54 procédures) |
| répartir entre Meta et TikTok | `ad-spend-allocator`, puis `tiktok-ads` |
| écrire le rapport | `paid-media-reporter` |
| les textes de welock.in | `seo-content-writer` |

Lire et agir : connecteur Windsor.ai `facebook` (`get_fields`, puis `get_data` avec `last_29dT`). Les skills des plugins `windsor-ai:facebook-ads`
et `adspirer-ads-agent:*` existent dans Claude ; Adspirer est bloqué par le réseau du cloud au 23/12. Dans `meta-ads-optimizer`, « meta-ads-audit »
désigne `meta-ads-account-audit`.

## 12. Ce qu'il faut au client pour démarrer

- [ ] Quel compte publicitaire, quelle page Facebook, quel compte Instagram afficher.
- [ ] Budget par jour, durée du premier test, plafond total.
- [ ] Les prix des formules, la part des essais qui paient, ce qu'un client rapporte en tout (§7).
- [ ] Pixel et API Conversions sur welock.in ? SDK Meta dans l'appli iPhone ?
- [ ] Les utilisateurs actuels les plus actifs : quelles études, quel pays (§4.2).
- [ ] Une nouvelle annonce à lui, « Free to download », sur le modèle de « OUT and FREE », avec un son à nous.
- [ ] De vrais avis, avec l'accord écrit de leurs auteurs (§4.7).

## 13. La routine

| Quand | Quoi | Sortie |
|---|---|---|
| Chaque jour, si une campagne tourne | dépense contre plafond, pub refusée, lien cassé ; aucun réglage pendant l'apprentissage | une ligne au client, seulement s'il y a un problème |
| **Chaque semaine, 1 h** [S] | la meilleure pub → 10 textes ou titres, 4 à 10 créations neuves ; usure ; pub contre page | les créations à valider, en « pas accepté » |
| Dimanche, avec le bilan (`docs/analyse.md`) | Meta à côté de l'organique ; la meilleure vidéo organique devient candidate | 5 lignes : dépense, coût par résultat, gagnante, perdante, prochaine demande |
| **Chaque mois, 3 h** [S] | les chiffres bruts, par le client | une page préparée par l'agent |

Toute création de pub suit le circuit normal : numéro ou nom, `CREDITS`, contrôle des faits, oui du client.

## 14. Contrôle avant activation

- [ ] Oui écrit du client : compte, objectif, pays, budget, date de fin, créations.
- [ ] Événement reçu et testé, sans doublon ; UTM présents ; noms conformes au §8.
- [ ] Une idée par pub ; accroche lisible sans le son en 3 s ; formats 4:5 et 9:16 ; zone sûre (`AGENTS.md` §7).
- [ ] Les 5 questions du §10 sont à oui, `CREDITS` à jour.
- [ ] Titre de la pub = titre de la page ; page ouverte sur un vrai téléphone, bouton qui marche.
- [ ] Fuseau du compte vérifié, plafond de dépense posé, tout encore en pause.
