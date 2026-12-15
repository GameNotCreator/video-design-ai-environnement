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
