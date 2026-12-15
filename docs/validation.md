# Validation des vidéos (demande du client du 15/12)

> « à chaque fois que tu m'envoies une vidéo, elle se fait flag en pas accepté … quand je te dis ok, tu la unflag, tu
> la mets en accepted. Et là tu peux la lancer »

Règles :
- Toute vidéo livrée entre ici en **pas accepté**. On l'envoie au client avec son numéro (« N° 127 »), il répond oui/non.
- **oui** → `accepted`, et seulement alors on la programme. **non** → `refusé` : on ne la programme jamais (ou on la
  refait si le client dit quoi changer).
- Programmation (Metricool, une vidéo toutes les 12 h par marque, une vidéo différente par marque, ≥ 3 h entre deux posts
  d'un même compte) :

| Marque Metricool | blogId | Qui | Réseaux autorisés |
|---|---|---|---|
| Welockin | 8360223 | Claude | TikTok, YouTube, LinkedIn (**jamais Instagram ni Facebook**) |
| Welockin2 | 8497660 | Claude | Instagram, TikTok, YouTube |
| Welockin3 | 8650494 | **Codex** | on n'y touche pas |
| Welockin4 | 8942506 | Claude | Instagram, TikTok, YouTube |

## Registre

| N° | Titre | Fichier | Statut | Programmée |
|---|---|---|---|---|
| 111 | Le mineur qui scrolle | video/video-111/output/video-111_v1.mp4 | refusé | brouillon Metricool, ne part pas |
| 112 | HUSS College : « everybody studies except me » | video/video-112/output/video-112_v1.mp4 | accepted | Welockin : TikTok 19/12 09:00, YouTube 01/01 14:00 |
| 113 | Le petit danseur : « I want to study but… » | video/video-113/output/video-113_v1.mp4 | refusé | brouillon Metricool, ne part pas |
| 114 | Le mur de diamants | video/video-114/output/video-114_v1.mp4 | accepted | Welockin2 : Instagram + TikTok + YouTube 16/12 09:00 |
| 115 | La balle qui revient | video/video-115/output/video-115_v1.mp4 | accepted | Welockin4 : Instagram + TikTok + YouTube 16/12 09:00 |
| 116 | La poêle chaude | video/video-116/output/video-116_v1.mp4 | accepted | Welockin : TikTok 19/12 21:00, YouTube 02/01 02:00 |
| 117 | Finals week | video/video-117/output/video-117_v1.mp4 | accepted | Welockin : TikTok 20/12 09:00, YouTube 02/01 14:00 |
| 118 | One last dance | video/video-118/output/video-118_v1.mp4 | refusé | non |
| 119 | Love me (la balle) | video/video-119/output/video-119_v1.mp4 | accepted | Welockin2 : Instagram + TikTok + YouTube 16/12 21:00 |
| 120 | Déjà vu | video/video-120/output/video-120_v1.mp4 | refusé | non |
| 121 | No time? 6 hours of screen time | video/video-121/output/video-121_v1.mp4 | accepted | Welockin4 : Instagram + TikTok + YouTube 16/12 21:00 |
| 122 | Break the pattern | video/video-122/output/video-122_v1.mp4 | accepted | Welockin2 : Instagram + TikTok + YouTube 17/12 09:00 |
| 123 | 4 notifications | video/video-123/output/video-123_v1.mp4 | accepted | Welockin4 : Instagram + TikTok + YouTube 17/12 09:00 |
| 124 | How do you communicate a change? | video/video-124/output/video-124_v1.mp4 | refusé | non |
| 125 | In this town everyone studies | video/video-125/output/video-125_v1.mp4 | accepted | Welockin4 : Instagram + TikTok + YouTube 17/12 21:00 |
| 126 | The end of scrolling | video/video-126/output/video-126_v1.mp4 | refusé | non |
| 127 | Due today (29 days scrolling, 1 night locked in) | video/video-127/output/video-127_v1.mp4 | accepted | Welockin2 : Instagram + TikTok + YouTube 17/12 21:00 |

Réponse du client le 15/12 à 23:39 : oui pour 112, 114, 115, 116, 117, 119, 121, 122, 123, 125, 127 ; les autres refusées.
Puis « Oui fais tourner » : chaque vidéo acceptée passe aussi dans les autres marques (une toutes les 12 h par marque, jamais la même vidéo à la même heure dans deux marques). File : Welockin2 et Welockin4 jusqu'au 21/12 09:00, Welockin jusqu'au 24/12 09:00 (TikTok + YouTube) ; détail dans `docs/posting-log.md`.

Brouillons Metricool du 15/12 (marque 8360223, `draft: true`, rien ne part) : ids et dates dans `docs/posting-log.md`.

## Renvoyées le 16/12 : la file Welockin d'avant la règle (le client : « Renvoie 84 à 110 »)

Aussi 67, 70, 73, 76, 79, 82 : leurs Shorts YouTube étaient dans la même file. Tout ce qui partait avant le 19/12 est passé en brouillon ; les Shorts du 19/12 au 01/01 restent programmés en attendant la réponse (à mettre en brouillon si refusés ou sans réponse le 18/12 au soir).

| N° | Titre | Fichier | Statut | Programmée |
|---|---|---|---|---|
| 67 | Le match du samedi (« Same match, two Saturdays ») | video/video-67/output/video-67_v1_en.mp4 | pas accepté | brouillon (YouTube 16/12 02:00) |
| 70 | Le pote du lycée (« Same friend, two Fridays ») | video/video-70/output/video-70_v1_en.mp4 | pas accepté | brouillon (YouTube 16/12 05:00) |
| 73 | La patinoire (« Same rink, two Sundays ») | video/video-73/output/video-73_v1_en.mp4 | pas accepté | brouillon (YouTube 17/12 02:00) |
| 76 | Le télescope (« Same telescope, two skies ») | video/video-76/output/video-76_v1_en.mp4 | pas accepté | brouillon (YouTube 17/12 05:00) |
| 79 | Le don du sang (« Same friend, two afternoons ») | video/video-79/output/video-79_v1_en.mp4 | pas accepté | brouillon (YouTube 18/12 02:00) |
| 82 | Tous les écrans (« Same night, two exam papers ») | video/video-82/output/video-82_v1_en.mp4 | pas accepté | brouillon (YouTube 18/12 05:00) |
| 84 | Le mémoire | video/video-84/output/video-84_v1_en.mp4 | pas accepté | YouTube 19/12 02:00 (programmé) |
| 85 | L'oral d'éloquence | video/video-85/output/video-85_v1_en.mp4 | pas accepté | YouTube 19/12 05:00 (programmé) |
| 86 | Le chat de la coloc | video/video-86/output/video-86_v1_en.mp4 | pas accepté | YouTube 20/12 02:00 (programmé) |
| 87 | Le gala | video/video-87/output/video-87_v1_en.mp4 | pas accepté | YouTube 20/12 05:00 (programmé) |
| 88 | La première neige | video/video-88/output/video-88_v2_en.mp4 | pas accepté | YouTube 21/12 02:00 (programmé) |
| 89 | La lettre au Père Noël | video/video-89/output/video-89_v1_en.mp4 | pas accepté | YouTube 21/12 05:00 (programmé) |
| 90 | Le meilleur ami de papi | video/video-90/output/video-90_v1_en.mp4 | pas accepté | YouTube 22/12 02:00 (programmé) |
| 91 | La cabane | video/video-91/output/video-91_v1_en.mp4 | pas accepté | YouTube 22/12 05:00 (programmé) |
| 92 | La dernière soirée | video/video-92/output/video-92_v1_en.mp4 | pas accepté | YouTube 23/12 02:00 (programmé) |
| 93 | La maison de famille | video/video-93/output/video-93_v1_en.mp4 | pas accepté | YouTube 23/12 05:00 (programmé) |
| 94 | Le pari | video/video-94/output/video-94_v1_en.mp4 | pas accepté | YouTube 24/12 02:00 (programmé) |
| 95 | Le marché de Noël | video/video-95/output/video-95_v1_en.mp4 | pas accepté | YouTube 24/12 05:00 (programmé) |
| 96 | Les échecs de papi | video/video-96/output/video-96_v1_en.mp4 | pas accepté | YouTube 25/12 02:00 (programmé) |
| 97 | Le dernier match de papa | video/video-97/output/video-97_v1_en.mp4 | pas accepté | YouTube 25/12 05:00 (programmé) |
| 98 | Qui frappe ? | video/video-98/output/video-98_v2_en.mp4 | pas accepté | YouTube 26/12 02:00 (programmé) |
| 99 | Le peintre au milieu | video/video-99/output/video-99_v1.mp4 | pas accepté | YouTube 26/12 05:00 (programmé) |
| 100 | Une photo de ta vie | video/video-100/output/video-100_v1.mp4 | pas accepté | YouTube 27/12 02:00 (programmé) |
| 101 | Assez fort | video/video-101/output/video-101_v1.mp4 | pas accepté | YouTube 27/12 05:00 (programmé) |
| 102 | L'abeille | video/video-102/output/video-102_v1.mp4 | pas accepté | YouTube 28/12 02:00 (programmé) |
| 103 | Break the pattern | video/video-103/output/video-103_v1.mp4 | pas accepté | TikTok 16/12 08:00 brouillon ; YouTube 28/12 05:00 (programmé) |
| 104 | Locked in | video/video-104/output/video-104_v1.mp4 | pas accepté | TikTok 16/12 14:00 brouillon ; YouTube 29/12 02:00 (programmé) |
| 105 | Pas au même endroit | video/video-105/output/video-105_v1.mp4 | pas accepté | TikTok 16/12 21:00 brouillon ; YouTube 29/12 05:00 (programmé) |
| 106 | Tout ce que tu crois | video/video-106/output/video-106_v1.mp4 | pas accepté | TikTok 17/12 08:00 brouillon ; YouTube 30/12 02:00 (programmé) |
| 107 | La fusée (80 % du carburant) | video/video-107/output/video-107_v1.mp4 | pas accepté | TikTok 17/12 14:00 brouillon ; YouTube 30/12 05:00 (programmé) |
| 108 | Your phone doesn't have to ring | video/video-108/output/video-108_v1.mp4 | pas accepté | TikTok 17/12 21:00 brouillon ; YouTube 31/12 02:00 (programmé) |
| 109 | In this town, everybody studies | video/video-109/output/video-109_v1.mp4 | pas accepté | TikTok 18/12 08:00 brouillon ; YouTube 31/12 05:00 (programmé) |
| 110 | Le téléphone qui défile tout seul | video/video-110/output/video-110_v1.mp4 | pas accepté | TikTok 18/12 14:00 brouillon ; YouTube 01/01 02:00 (programmé) |
