# Validation des vidéos (demande du client du 15/12)

> « à chaque fois que tu m'envoies une vidéo, elle se fait flag en pas accepté … quand je te dis ok, tu la unflag, tu
> la mets en accepted. Et là tu peux la lancer »

**Ce fichier est la source de vérité du statut de chaque version.** Une ligne par version (`v1`, `v2`, `v1_en`, `v4_fr`…).
Le MP4 est toujours `video/video-N/output/video-N_<version>.mp4`, la description `video-N_<version>_tiktok.md`.

Règles :
- Toute vidéo livrée entre ici en **pas accepté**. On l'envoie au client avec son numéro (« N° 127 »), il répond oui/non.
- **oui** → `accepted`, et seulement alors on la programme. **non** → `refusé` : on ne la programme jamais (ou on la
  refait si le client dit quoi changer).
- Marques, comptes, réseaux autorisés et créneaux : `docs/usine.md` §3 et §4 (une seule marque par vidéo, 3 par jour et
  par marque, une toutes les 8 h depuis le 23/12).
- Statuts permis, écrits exactement ainsi : `pas accepté`, `accepted`, `refusé`, `remplacée` (une version plus récente la
  remplace), `pas faite` (réservée ou prévue, pas de MP4).
- Après chaque changement : `python3 tools/usine.py` (contrôle ce tableau et refait `docs/registre.csv`).
- Les ids et les liens Metricool sont dans `docs/posting-log.md`. Les vidéos 1 à 66 datent d'avant ce registre.

## Registre

| N° | Version | Titre | Statut | Programmée ou publiée (heure de Zurich) | Note |
|---|---|---|---|---|---|
| 67 | v1_en | Le match du samedi (« Same match, two Saturdays ») | refusé | brouillon (TikTok et YouTube) |  |
| 70 | v1_en | Le pote du lycée (« Same friend, two Fridays ») | refusé | brouillon (TikTok et YouTube) |  |
| 73 | v1_en | La patinoire (« Same rink, two Sundays ») | refusé | brouillon (TikTok et YouTube) |  |
| 76 | v1_en | Le télescope (« Same telescope, two skies ») | refusé | brouillon (TikTok et YouTube) |  |
| 79 | v1_en | Le don du sang (« Same friend, two afternoons ») | refusé | brouillon (TikTok et YouTube) |  |
| 82 | v1_en | Tous les écrans (« Same night, two exam papers ») | refusé | brouillon (TikTok et YouTube) |  |
| 84 | v1_en | Le mémoire | refusé | brouillon (TikTok et YouTube) |  |
| 85 | v1_en | L'oral d'éloquence | refusé | brouillon (TikTok et YouTube) |  |
| 86 | v1_en | Le chat de la coloc | refusé | brouillon (TikTok et YouTube) |  |
| 87 | v1_en | Le gala | refusé | brouillon (TikTok et YouTube) |  |
| 88 | v2_en | La première neige | refusé | brouillon (TikTok et YouTube) |  |
| 89 | v1_en | La lettre au Père Noël | refusé | brouillon (TikTok et YouTube) |  |
| 90 | v1_en | Le meilleur ami de papi | refusé | brouillon (TikTok et YouTube) |  |
| 91 | v1_en | La cabane | refusé | brouillon (TikTok et YouTube) |  |
| 92 | v1_en | La dernière soirée | refusé | brouillon (TikTok et YouTube) |  |
| 93 | v1_en | La maison de famille | refusé | brouillon (TikTok et YouTube) |  |
| 94 | v1_en | Le pari | refusé | brouillon (TikTok et YouTube) |  |
| 95 | v1_en | Le marché de Noël | refusé | brouillon (TikTok et YouTube) |  |
| 96 | v1_en | Les échecs de papi | refusé | brouillon (TikTok et YouTube) |  |
| 97 | v1_en | Le dernier match de papa | refusé | brouillon (TikTok et YouTube) |  |
| 98 | v2_en | Qui frappe ? | refusé | brouillon (TikTok et YouTube) |  |
| 99 | v1 | Le peintre au milieu | refusé | brouillon (TikTok et YouTube) |  |
| 100 | v1 | Une photo de ta vie | refusé | brouillon (TikTok et YouTube) |  |
| 101 | v1 | Assez fort | refusé | brouillon (TikTok et YouTube) |  |
| 102 | v1 | L'abeille | refusé | brouillon (TikTok et YouTube) |  |
| 103 | v1 | Break the pattern | refusé | brouillon (TikTok et YouTube) |  |
| 104 | v1 | Locked in | accepted | Welockin : TikTok + YouTube 16/12 09:00 ; Welockin3 : Instagram + TikTok + YouTube 18/12 11:00 | sortie sur deux marques avant la règle du 18/12 |
| 105 | v1 | Pas au même endroit | refusé | brouillon (TikTok et YouTube) |  |
| 106 | v1 | Tout ce que tu crois | accepted | Welockin : TikTok + YouTube 16/12 21:00 ; Welockin3 : Instagram + TikTok + YouTube 18/12 23:00 | sortie sur deux marques avant la règle du 18/12 |
| 107 | v1 | La fusée (80 % du carburant) | accepted | Welockin : TikTok + YouTube 17/12 09:00 |  |
| 108 | v1 | Your phone doesn't have to ring | accepted | Welockin : TikTok + YouTube 17/12 21:00 |  |
| 109 | v1 | In this town, everybody studies | accepted | Welockin : TikTok + YouTube 18/12 09:00 |  |
| 110 | v1 | Le téléphone qui défile tout seul | refusé | brouillon (TikTok et YouTube) |  |
| 111 | v1 | Le mineur qui scrolle | refusé | brouillon Metricool, ne part pas |  |
| 112 | v1 | HUSS College : « everybody studies except me » | accepted | Welockin : TikTok 19/12 09:00 (YouTube en brouillon depuis le 24/12) |  |
| 113 | v1 | Le petit danseur : « I want to study but… » | refusé | brouillon Metricool, ne part pas |  |
| 114 | v1 | Le mur de diamants | accepted | Welockin2 : Instagram + TikTok + YouTube 16/12 09:00 ; Welockin3 : Instagram + TikTok + YouTube 17/12 23:00 | sortie sur deux marques avant la règle du 18/12 |
| 115 | v1 | La balle qui revient | accepted | Welockin4 : Instagram + TikTok + YouTube 16/12 09:00 |  |
| 116 | v1 | La poêle chaude | accepted | Welockin4 : Instagram + TikTok + YouTube 20/12 09:00 |  |
| 117 | v1 | Finals week | accepted | Welockin2 : Instagram + TikTok + YouTube 21/12 09:00 |  |
| 118 | v1 | One last dance | refusé | non |  |
| 119 | v1 | Love me (la balle) | accepted | Welockin2 : Instagram + TikTok + YouTube 16/12 21:00 ; Welockin4 : Instagram + TikTok + YouTube 18/12 21:00 | sortie sur deux marques avant la règle du 18/12 |
| 120 | v1 | Déjà vu | refusé | non |  |
| 121 | v1 | No time? 6 hours of screen time | accepted | Welockin4 : Instagram + TikTok + YouTube 16/12 21:00 ; Welockin2 : Instagram + TikTok + YouTube 18/12 09:00 | sortie sur deux marques avant la règle du 18/12 |
| 122 | v1 | Break the pattern | accepted | Welockin2 : Instagram + TikTok + YouTube 17/12 09:00 |  |
| 123 | v1 | 4 notifications | accepted | Welockin4 : Instagram + TikTok + YouTube 17/12 09:00 ; Welockin2 : Instagram + TikTok + YouTube 18/12 21:00 | sortie sur deux marques avant la règle du 18/12 |
| 124 | v1 | How do you communicate a change? | refusé | non |  |
| 125 | v1 | In this town everyone studies | accepted | Welockin4 : Instagram + TikTok + YouTube 17/12 21:00 |  |
| 126 | v1 | The end of scrolling | refusé | non |  |
| 127 | v1 | Due today (29 days scrolling, 1 night locked in) | accepted | Welockin2 : Instagram + TikTok + YouTube 17/12 21:00 ; Welockin4 : Instagram + TikTok + YouTube 18/12 09:00 | sortie sur deux marques avant la règle du 18/12 |
| 128 | v1 | Skip (the stone that sinks) | accepted | Welockin2 : Instagram + TikTok + YouTube 20/12 09:00 |  |
| 129 | v1 | Lock in headlines (newspapers) | accepted | Welockin2 : Instagram + TikTok + YouTube 22/12 09:00 |  |
| 130 | v1 | One chord | accepted | Welockin : TikTok + YouTube 22/12 09:00 |  |
| 131 | v1 | The stinger (retire them) | accepted | Welockin3 : Instagram + TikTok + YouTube 20/12 11:00 |  |
| 132 | v1 | Half of you | accepted | Welockin4 : Instagram + TikTok + YouTube 21/12 09:00 |  |
| 133 | v1 | Push-ups (Jenga) | accepted | Welockin : TikTok + YouTube 20/12 09:00 |  |
| 134 | v1 | Snake (stop chasing) | accepted | Welockin4 : Instagram + TikTok + YouTube 21/12 21:00 |  |
| 135 | v1 | Wrong scoreboard | accepted | Welockin : TikTok + YouTube 21/12 09:00 |  |
| 136 | v1 | You think you have time | accepted | Welockin2 : Instagram + TikTok + YouTube 21/12 21:00 |  |
| 137 | v1 | Bullet drop (aim higher) | accepted | Welockin3 : Instagram + TikTok + YouTube 21/12 11:00 |  |
| 138 | v1 | The trampoline (the harder you come back) | accepted | Welockin4 : Instagram + TikTok + YouTube 22/12 09:00 |  |
| 139 | v1 | I will not lose (Motivation off, Discipline on) | accepted | Welockin : TikTok + YouTube 20/12 21:00 |  |
| 140 | v1 | You only fail when you stop trying | accepted | Welockin3 : Instagram + TikTok + YouTube 21/12 23:00 |  |
| 141 | v1 | I'm not like everybody else | accepted | Welockin3 : Instagram + TikTok + YouTube 20/12 23:00 |  |
| 142 | v1 | I will be champion one day, I promise | accepted | Welockin2 : Instagram + TikTok + YouTube 20/12 21:00 |  |
| 143 | v1 | Wake up, stop scrolling (Focus! Lock in!) | accepted | Welockin : TikTok + YouTube 19/12 21:00 |  |
| 144 | v1 | What if you gave up one step too early? (dominoes) | accepted | Welockin : TikTok + YouTube 21/12 21:00 |  |
| 145 | v1 | Only risk takers win (orateur, DIFFERENT) | accepted | Welockin4 : Instagram + TikTok + YouTube 19/12 21:00 |  |
| 146 | v1 | I don't lose. I win. (Mindset for this year) | accepted | Welockin3 : Instagram + TikTok + YouTube 19/12 23:00 |  |
| 147 | v1 | Win or die trying (It's you vs you) | accepted | Welockin2 : Instagram + TikTok + YouTube 19/12 21:00 |  |
| 148 | v1 | Leaving the ground (fusée, 66 jours) | accepted | Welockin4 : Instagram + TikTok + YouTube 20/12 21:00 |  |
| 149 | v1 | Finals week, except me | accepted | Welockin3 : Instagram + TikTok + YouTube 22/12 11:00 |  |
| 150 | v1 | I deleted the app | remplacée | non | remplacée par la v2 le 19/12, ne pas programmer |
| 150 | v2 | I deleted the app | accepted | Welockin4 : Instagram + TikTok + YouTube 22/12 21:00 | v2 : la vidéo du reel, raccourcie (demande du 19/12) |
| 151 | - | Partiels de janvier (UGC, Codex) | pas faite | non | numéro réservé par Codex le 21/12, aucun rendu |
| 152 | v1 | Insta, TikTok et la date (FR, Codex) | refusé | non | refusée le 23/12 |
| 153 | v1 | Partiels de janvier (FR, UGC) | remplacée | non | remplacée par la v2, ne pas programmer |
| 153 | v2 | Partiels de janvier (FR, UGC) | accepted | Welockin : TikTok 22/12 21:00 |  |
| 153 | v3 | Partiels de janvier (FR, UGC, nouveau personnage et nouvelle voix) | accepted | Welockin : TikTok 24/12 17:00 |  |
| 153 | v4_es | Partiels de janvier (ES, voix et lèvres doublées) | pas faite | non | description prête, pas de MP4 : à lancer seulement avec l'accord du client |
| 154 | v1 | Mon temps d'écran (FR, UGC) | remplacée | non | remplacée par la v2, ne pas programmer |
| 154 | v2 | Mon temps d'écran (FR, UGC) | accepted | Welockin : TikTok 23/12 09:00 |  |
| 154 | v3 | Mon temps d'écran (FR, UGC, nouveau personnage et nouvelle voix) | accepted | Welockin4 : Instagram 26/12 10:00 |  |
| 154 | v4_es | Mon temps d'écran (ES, voix et lèvres doublées) | pas faite | non | description prête, pas de MP4 : à lancer seulement avec l'accord du client |
| 155 | v1 | An access problem (EN, UGC) | remplacée | non | remplacée par la v2, ne pas programmer |
| 155 | v2 | An access problem (EN, UGC) | accepted | Welockin3 : Instagram + TikTok + YouTube 22/12 23:00 |  |
| 155 | v3 | An access problem (EN, UGC, nouveau personnage et nouvelle voix) | accepted | Welockin3 : Instagram + TikTok + YouTube 29/12 10:00 |  |
| 155 | v4_es | An access problem (ES, voix et lèvres doublées) | pas faite | non | description prête, pas de MP4 : à lancer seulement avec l'accord du client |
| 155 | v4_fr | An access problem (FR, voix et lèvres doublées) | accepted | Welockin4 : Instagram + TikTok 24/12 09:00 | acceptée le 23/12 ; la v5_fr a un rythme plus naturel |
| 155 | v5_fr | An access problem (FR, doublée, rythme naturel) | pas accepté | non | envoyée le 23/12, en attente du client ; la v4_fr est déjà programmée ; l'image finale dit « gratuit », à refaire avant de programmer |
| 155 | v6 | An access problem (EN, version pub Meta, Royaume-Uni) | remplacée | non | reprise de la v1 choisie par le client : sans Drake, « My evenings are mine again » coupé, « Free to download », mention « AI-generated actor », textes remontés ; remplacée par la v7 |
| 155 | v7 | An access problem (EN, version pub Meta, Royaume-Uni) | pas accepté | non | reprise de la v1 choisie par le client : sans Drake, « My evenings are mine again » coupé, « Free to download », textes remontés ; contenu IA à déclarer dans Meta ; pour la pub seulement |
| 156 | v1 | My study plan (EN, UGC) | remplacée | non | remplacée par la v2, ne pas programmer |
| 156 | v2 | My study plan (EN, UGC) | accepted | Welockin2 : Instagram + TikTok + YouTube 22/12 21:00 |  |
| 156 | v3 | My study plan (EN, UGC, nouveau personnage et nouvelle voix) | accepted | Welockin2 : Instagram + TikTok + YouTube 29/12 10:00 |  |
| 156 | v4_fr | My study plan (FR, voix et lèvres doublées) | pas accepté | non | envoyée le 22 ou 23/12, en attente du client ; l'image finale dit « gratuit », à refaire avant de programmer |
| 157 | v1 | Only my best friend has the code (EN, UGC) | remplacée | non | remplacée par la v2, ne pas programmer |
| 157 | v2 | Only my best friend has the code (EN, UGC) | accepted | Welockin4 : Instagram + TikTok + YouTube 23/12 09:00 | sujet sensible (paris) |
| 157 | v3 | Only my best friend has the code (EN, UGC, nouveau personnage et nouvelle voix) | accepted | Welockin3 : Instagram + TikTok + YouTube 27/12 10:00 | sujet sensible (paris) |
| 157 | v4_fr | Only my best friend has the code (FR, voix et lèvres doublées) | pas accepté | non | envoyée le 22 ou 23/12, en attente du client ; sujet sensible (paris) ; l'image finale dit « gratuit », à refaire avant de programmer |
| 158 | v1 | Help your university win (EN, UGC) | remplacée | non | remplacée par la v2, ne pas programmer |
| 158 | v2 | Help your university win (EN, UGC) | accepted | Welockin2 : Instagram + TikTok + YouTube 23/12 21:00 | « EPFL première » : confirmé par le client le 22/12, à revérifier avant toute réutilisation |
| 158 | v3 | Help your university win (EN, UGC, nouveau personnage et nouvelle voix) | accepted | Welockin4 : Instagram + TikTok + YouTube 24/12 17:00 | « EPFL première » : confirmé par le client le 22/12, à revérifier avant toute réutilisation |
| 158 | v4_fr | Help your university win (FR, voix et lèvres doublées) | pas accepté | non | envoyée le 22 ou 23/12, en attente du client ; l'image finale dit « gratuit », à refaire avant de programmer |
| 159 | v1 | Lock in together (EN, UGC) | remplacée | non | remplacée par la v2, ne pas programmer |
| 159 | v2 | Lock in together (EN, UGC) | accepted | Welockin3 : Instagram + TikTok + YouTube 23/12 11:00 |  |
| 159 | v3 | Lock in together (EN, UGC, nouveau personnage et nouvelle voix) | accepted | Welockin : Instagram + Facebook + TikTok + YouTube 15/01 10:00 |  |
| 159 | v4_es | Lock in together (ES, voix et lèvres doublées) | pas faite | non | description prête, pas de MP4 : à lancer seulement avec l'accord du client |
| 159 | v4_fr | Lock in together (FR, voix et lèvres doublées) | pas accepté | non | envoyée le 22 ou 23/12, en attente du client ; l'image finale dit « gratuit », à refaire avant de programmer |
| 160 | v1 | Someone wants your spot (EN, UGC) | accepted | Welockin : TikTok + YouTube 24/12 09:00 |  |
| 161 | v1 | My phone is my toxic ex (EN, UGC) | accepted | Welockin2 : Instagram + TikTok + YouTube 23/12 13:00 |  |
| 162 | v1 | Paying tuition to watch strangers dance (EN, UGC) | refusé | non | refusée le 23/12 |
| 162 | v2 | Paying tuition to watch strangers dance (EN, version pub Meta, Royaume-Uni) | remplacée | non | reprise de la v1 choisie par le client : sans Drake, gros mot coupé, euros remplacés par des livres dessinées, mention « AI-generated actor », textes remontés ; remplacée par la v3 |
| 162 | v3 | Paying tuition to watch strangers dance (EN, version pub Meta, Royaume-Uni) | accepted | Welockin : Instagram + Facebook + TikTok + YouTube 03/01 10:00 | publiée par le client en pub Meta le 24/12, puis en organique à sa demande (reprise de la v1 choisie par le client : sans Drake, gros mot coupé, euros remplacés par des livres dessinées, textes remontés ; contenu IA à déclarer dans Meta ; pour la pub seulement) |
| 163 | v1 | Twelve hours (EN, UGC) | accepted | Welockin3 : Instagram + TikTok + YouTube 23/12 19:00 |  |
| 164 | v1 | 27 tabs open (EN, UGC, TDAH : pas d'allégation de santé) | refusé | non | refusée le 23/12 |
| 165 | v1 | The code (EN, UGC, addiction : sujet sensible) | accepted | Welockin : TikTok + YouTube 24/12 01:00 | sujet sensible (addiction) |
| 166 | v1 | The world ranking issue (EN, UGC) | accepted | Welockin2 : Instagram + TikTok + YouTube 25/12 10:00 |  |
| 167 | v1 | Popcorn brain, podcast x vraie vie (EN) | remplacée | non | trop rapide, personnage modifié |
| 167 | v2 | Popcorn brain, mix normal, vitesse naturelle (EN) | accepted | Welockin : TikTok + YouTube 23/12 17:00 | « Accepter le mix v2 » (22/12) |
| 168 | v1 | Popcorn brain (EN, UGC, montage de la pub) | refusé | non | refusée le 23/12 |
| 168 | v2 | Popcorn brain (EN, UGC, nouvelle prise du client, même montage) | accepted | Welockin : Instagram + Facebook + TikTok + YouTube 26/12 10:00 | publiée par le client en pub Meta le 24/12, puis en organique à sa demande (acceptée le 24/12 pour la pub Meta (Royaume-Uni), sans rien changer (« j'aime bien toute la video, ne change rien ») ; contenu IA à déclarer) |
| 168 | v3 | Popcorn brain (EN, version pub Meta, Royaume-Uni) | remplacée | non | reprise de la v2 choisie par le client : début « Doctors have a new name… » et phrase « depressing » coupés, nouveau titre, mention « AI-generated actor » ; remplacée par la v4 |
| 168 | v4 | Popcorn brain (EN, version pub Meta, Royaume-Uni) | refusé | non | reprise de la v2 choisie par le client : début « Doctors have a new name… » et phrase « depressing » coupés, nouveau titre ; contenu IA à déclarer dans Meta ; pour la pub seulement |
| 169 | v1 | Le même ex toxique (relais) (EN, mix des clips du 22/12) | accepted | Welockin2 : Instagram + TikTok + YouTube 27/12 10:00 |  |
| 170 | v1 | Le groupe de révision (4 écrans) (EN, mix des clips du 22/12) | accepted | Welockin3 : Instagram + TikTok + YouTube 25/12 10:00 |  |
| 171 | v1 | Partiels et temps d'écran (duo) (FR, mix des clips du 22/12) | accepted | Welockin4 : Instagram + TikTok 23/12 17:00 |  |
| 172 | v1 | Buried in popcorn (EN, UGC, même prise que la 168) | accepted | Welockin2 : Instagram + TikTok + YouTube 24/12 05:00 |  |
| 173 | v1 | The call (EN, UGC, même prise que la 168) | accepted | Welockin3 : Instagram + TikTok + YouTube 24/12 03:00 |  |
| 174 | v1 | The lecture (EN, UGC, même prise que la 168) | accepted | Welockin4 : Instagram + TikTok + YouTube 24/12 01:00 |  |
| 175 | v1 | The museum (EN, UGC, même prise que la 168) | accepted | Welockin4 : Instagram + YouTube 27/12 10:00 |  |
| 176 | v1 | Keep your apps, démo de l’app (EN, prise popcorn brain) | accepted | Welockin3 : Instagram + TikTok + YouTube 24/12 19:00 |  |
| 177 | v1 | The deck, slides (EN, prise popcorn brain) | accepted | Welockin2 : Instagram + TikTok + YouTube 24/12 21:00 |  |
| 178 | v1 | One more video, le feed (EN, prise popcorn brain) | accepted | Welockin : Instagram + Facebook + TikTok + YouTube 31/12 10:00 |  |
| 179 | v1 | Deleting the apps, mèmes (EN, prise popcorn brain) | accepted | Welockin2 : Instagram + TikTok + YouTube 26/12 10:00 |  |
| 180 | v1 | Popcorn brain, le diaporama (EN, montage de la prise du 22/12) | accepted | Welockin3 : Instagram + TikTok + YouTube 26/12 10:00 |  |
| 181 | v1 | Popcorn brain, montage mèmes (EN, montage de la prise du 22/12) | accepted | Welockin4 : Instagram + YouTube 25/12 10:00 |  |
| 182 | v1 | Popcorn brain, le fil qui refuse (EN, montage de la prise du 22/12) | accepted | Welockin3 : Instagram + TikTok + YouTube 28/12 10:00 |  |
| 183 | v1 | Popcorn brain (copie du montage de la pub) | accepted | Welockin2 : Instagram + TikTok + YouTube 28/12 10:00 |  |
| 184 | v1 | Someone wants your spot (relais 2) (EN, mix des clips du 22/12) | accepted | Welockin3 : Instagram + TikTok + YouTube 24/12 11:00 |  |
| 185 | v1 | Someone paid for these hours (relais 3) (EN, mix des clips du 22/12) | accepted | Welockin2 : Instagram + TikTok + YouTube 24/12 13:00 |  |
| 186 | v1 | Who stole my semester? (l'enquête) (EN, montage des clips du 22/12) | accepted | Welockin : Instagram + Facebook + TikTok + YouTube 06/01 10:00 |  |
| 187 | v1 | Focus League (le match) (EN, montage des clips du 22/12) | accepted | Welockin2 : Instagram + TikTok + YouTube 30/12 10:00 |  |
| 188 | v1 | Did you check this new app? (la fiche App Store) (EN, montage des clips du 22/12) | accepted | Welockin3 : Instagram + TikTok + YouTube 30/12 10:00 |  |
| 189 | v1 | Campus rivalry (EN, Codex, clip de la 158) | accepted | Welockin : Instagram + Facebook + TikTok + YouTube 12/01 10:00 |  |
| 190 | v1 | Lock in together (EN, Codex, clip de la 159) | accepted | Welockin2 : Instagram + TikTok + YouTube 01/01 10:00 |  |
| 191 | v1 | Study plan (EN, Codex, clip de la 156) | accepted | Welockin3 : Instagram + TikTok + YouTube 31/12 10:00 |  |
| 192 | v1 | Temps d'écran (FR, Codex, clip de la 154) | accepted | Welockin4 : Instagram 28/12 10:00 |  |
| 193 | v1 | Stop scrolling (EN, Codex, clip de la 155) | accepted | Welockin : Instagram + Facebook + TikTok + YouTube 09/01 10:00 |  |
| 194 | v1 | Break the habit (EN, Codex, clip de la 157) | accepted | Welockin2 : Instagram + TikTok + YouTube 31/12 10:00 | sujet sensible (paris) |
| 195 | v1a | Screen time > study time (EN, vidéo du client) : « my screen time > my study time » | pas accepté | non | même montage, seul le titre change ; à choisir par le client |
| 195 | v1b | Screen time > study time (EN, vidéo du client) : « finals in January and you're still scrolling? » | pas accepté | non | même montage, seul le titre change ; à choisir par le client |
| 195 | v1c | Screen time > study time (EN, vidéo du client) : « how I stop scrolling before finals » | pas accepté | non | même montage, seul le titre change ; à choisir par le client |
| 195 | v1d | Screen time > study time (EN, vidéo du client) : « I can't open Instagram until the timer ends » | pas accepté | non | même montage, seul le titre change ; à choisir par le client |
| 195 | v2a | Screen time > study time (EN, vidéo du client) : « tag the friend who says "after Christmas" » | pas accepté | non | même montage, seul le titre change ; à choisir par le client |
| 195 | v2b | Screen time > study time (EN, vidéo du client) : « how long were you on your phone today? » | pas accepté | non | même montage, seul le titre change ; à choisir par le client |
| 195 | v2c | Screen time > study time (EN, vidéo du client) : « you're not lazy. your phone is unlocked. » | pas accepté | non | même montage, seul le titre change ; à choisir par le client |
| 195 | v2d | Screen time > study time (EN, vidéo du client) : « my phone said no to Instagram » | pas accepté | non | même montage, seul le titre change ; à choisir par le client |
| 195 | v3a | Screen time > study time (EN, version pub Meta, Royaume-Uni) : « how I stop scrolling before finals » | accepted | Welockin : Instagram + Facebook + TikTok + YouTube 24/12 12:20 | publiée par le client en pub Meta le 24/12, puis en organique à sa demande (même montage que v1c, applis privées floutées, phrase de Noël coupée, textes remontés ; avec sa version 4:5 pour les fils ; celle du brouillon de la campagne Meta (24/12), l'aperçu partagé est bon) |
| 195 | v3b | Screen time > study time (EN, version pub Meta, Royaume-Uni) : « you're not lazy. your phone is unlocked. » | remplacée | non | même montage que v2c, applis privées floutées, phrase de Noël coupée, textes remontés ; remplacée par la v4 |
| 195 | v3c | Screen time > study time (EN, version pub Meta, Royaume-Uni) : « I can't open Instagram until the timer ends » | remplacée | non | même montage que v1d, applis privées floutées, phrase de Noël coupée, textes remontés ; remplacée par la v4 |
| 195 | v4a | Screen time > study time (EN, version pub Meta, Royaume-Uni) : « how I stop scrolling before finals » | pas accepté | non | comme la v3a, titre plus bas : un seul fichier pour fils, Stories et Reels ; pour la pub seulement |
| 195 | v4b | Screen time > study time (EN, version pub Meta, Royaume-Uni) : « you're not lazy. your phone is unlocked. » | pas accepté | non | comme la v3b, titre plus bas : un seul fichier pour fils, Stories et Reels ; pour la pub seulement |
| 195 | v4c | Screen time > study time (EN, version pub Meta, Royaume-Uni) : « I can't open Instagram until the timer ends » | pas accepté | non | comme la v3c, titre plus bas : un seul fichier pour fils, Stories et Reels ; pour la pub seulement |
| 196 | v1 | 4 sentences (promo du skill No-Camera Pixel Ads) | pas accepté | non | Vend un skill, pas WeLockIn : à publier hors des 4 marques WeLockIn, une fois la page du skill en ligne. Musique composée en code ; voix de synthèse, étiquette IA à activer |

Refait le 23/12 à la fusion de toutes les branches : une seule ligne par version, d'après le choix du client du 23/12 et la
file Metricool relue le même jour. Pour 104 à 127, la colonne « Programmée » dit ce qui est vraiment sorti ; les autres
passages prévus sont en brouillon depuis le 19/12 (détail plus bas).

## Journal des décisions du client

Réponse du client le 15/12 à 23:39 : oui pour 112, 114, 115, 116, 117, 119, 121, 122, 123, 125, 127 ; les autres refusées.
Puis « Oui fais tourner » (annulé le 18/12, voir plus bas) : chaque vidéo acceptée passe aussi dans les autres marques (une toutes les 12 h par marque, jamais la même vidéo à la même heure dans deux marques). File : Welockin2 et Welockin4 jusqu'au 21/12 09:00, Welockin jusqu'au 24/12 09:00 (TikTok + YouTube) ; détail dans `docs/posting-log.md`.

Le 17/12, le client : « Tu prends le contrôle de Metricool Welockin3 aussi… c'est toi qui posteras là-bas, tout en anglais ». Les 16 vidéos acceptées y sont programmées du 17/12 23:00 au 25/12 11:00 (Instagram + TikTok + YouTube, un post toutes les 12 h, jamais le même jour qu'une autre marque) ; 123, 116 et 125 en dernier parce que Codex avait déjà publié sur ces comptes sa propre version du même concept.

Le 17/12, les 11 reels du client refaits en format B, en anglais (128–138) : envoyés, **pas acceptés** tant que le client n'a pas répondu.
Le 19/12, les 12 reels du client refaits en format B, en anglais (139–150) : envoyés au fur et à mesure, **pas acceptés** tant que le client n'a pas répondu.

Réponse du client le 19/12 (vers 10:50) : « Je valide les videos, toute les nouvelles ». Acceptées : 128 à 148 (toutes celles qu'il avait vues) ; 149 et 150, pas encore envoyées à ce moment-là, restent **pas acceptées** jusqu'à sa réponse. Les 21 sont programmées une seule fois chacune, chaque marque avec sa propre liste (section « 19/12 » plus bas).

Réponse du client le 19/12 au soir : « Oui » à « Je programme video-149 et video-150 (v2), chacune sur une seule marque ? ». Acceptées et programmées une fois chacune : 149 sur Welockin3 (22/12 11:00), 150 v2 sur Welockin4 (22/12 21:00).

Brouillons Metricool du 15/12 (marque 8360223, `draft: true`, rien ne part) : ids et dates dans `docs/posting-log.md`.

Réponse du client le 22/12 (vers 12:45) : « Accepter les 7 v2 ». Les v2 de 153 à 159 sont acceptées et programmées une fois chacune (section « 22/12 » de `docs/posting-log.md`) ; les v1 restent **pas acceptées**.

### Renvoyées le 16/12 : la file Welockin d'avant la règle (le client : « Renvoie 84 à 110 »)

Aussi 67, 70, 73, 76, 79, 82 : leurs Shorts YouTube étaient dans la même file. Réponse du client le 16/12 : « 104, 106, 107, 108, 109 » (acceptées) ; toutes les autres sont refusées et leurs posts Welockin sont en brouillon (rien ne part).

### 18/12 : plus jamais la même vidéo sur deux marques

Demande du client : « Dans WeLockin 1, tu fais toute une liste de posts. Dans WeLockin 2, c'est toute une liste de posts
différente… C'est pas les mêmes posts. Parce que là, si tu fais des dupliqués, ils vont se faire shadowban par TikTok. »

- Chaque vidéo acceptée est attribuée à **une seule marque** (W1, W2, W3 ou W4) et n'est jamais reprogrammée ailleurs.
- 19/12 00:20 : 43 posts en double passés en brouillon (détail : `docs/posting-log.md`, section du 18/12). Restent programmés :
  Welockin video-112 (TikTok 19/12 09:00, YouTube 01/01 14:00), Welockin2 video-117 (21/12 09:00), Welockin4 video-116
  (20/12 09:00), Welockin3 rien.
- Déjà publiés en double (non supprimés, pas demandé) : 104 (W1, W3), 106 (W1, W3), 114 (W2, W3), 119 (W2, W4), 121 (W4, W2),
  123 (W4, W2), 127 (W2, W4).
- 128 à 138 : en attente du client ; chaque vidéo acceptée recevra une seule marque. (Acceptées le 19/12 avec 139–148 : voir ci-dessous.)

### 19/12 : 128 à 148 acceptées, une marque chacune

Le client : « Je valide les videos, toute les nouvelles ». Programmées le 19/12 à 11:05 (Zurich), une vidéo par marque toutes
les 12 h, jamais la même vidéo sur deux marques (ids et liens : `docs/posting-log.md`, section du 19/12).

| Créneau | Welockin (TikTok + YouTube) | Welockin2 | Welockin3 | Welockin4 |
|---|---|---|---|---|
| 19/12 21:00 | 143 | 147 | | 145 |
| 19/12 23:00 | | | 146 | |
| 20/12 09:00 | 133 | 128 | | (116, déjà là) |
| 20/12 11:00 | | | 131 | |
| 20/12 21:00 | 139 | 142 | | 148 |
| 20/12 23:00 | | | 141 | |
| 21/12 09:00 | 135 | (117, déjà là) | | 132 |
| 21/12 11:00 | | | 137 | |
| 21/12 21:00 | 144 | 136 | | 134 |
| 21/12 23:00 | | | 140 | |
| 22/12 09:00 | 130 | 129 | | 138 |

Écartées d'une marque pour ne pas y reposter un concept déjà publié : 148 (fusée) pas sur Welockin (107 « La fusée » y est
sortie) ; 129 (« Locked in ») ni sur Welockin ni sur Welockin3 (104 « Locked in » y est sortie) ; 136 pas sur Welockin4
(121 « No time? » y est sortie).

Après le 22/12 09:00, plus rien n'est programmé : les prochaines vidéos acceptées prennent la suite (Welockin, Welockin2 et
Welockin4 à partir du 22/12 21:00, Welockin3 à partir du 22/12 11:00).

### 22/12 : 183, copie du montage de la pub

Même prise que 168, 172 à 182 (autres sessions du 22/12) : n'en publier qu'une par marque, jamais la même vidéo sur deux marques.

### 23/12 : choix du client pour les vidéos des 21 et 22/12

Le client a répondu avec un compte par vidéo (30 acceptées, 4 refusées ; puis 175, 186, 187 et 188 à 00:27, et 189 à 194 à 00:37). Fichiers alors sur les branches des sessions qui les ont faites, réunis depuis la fusion du 23/12 ;
ids Metricool : `docs/posting-log.md`, section du 23/12. Rythme : 3 par jour, une toutes les 8 h (`docs/strategie.md` §0i).

Déjà acceptées le 22/12 : les v2 de 153 à 159 (153, 155, 156 publiées le 22/12 ; 154, 157, 159, 158 programmées le 23/12). Les v1 de 153 à 159 et
de 167 sont remplacées, ne pas les programmer. Le client a choisi de mettre 153 v3, 155 v3 et 156 v3 sur la même marque que leur v2.
