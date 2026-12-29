# Monter un face caméra qui retient

## Structure courte
| Temps | Rôle |
|---|---|
| 0–3 s | La phrase la plus tendue + le titre écrit |
| 3–8 s | Le problème, avec un détail vécu |
| 8–15 s | Le geste ou le produit, **montré** à l'écran |
| 15–25 s | Le résultat, l'exemple, la chute |
| 2–2,5 s | Carte de fin : logo officiel, une action |

Un changement d'image toutes les 2 à 4 s : recadrage, insert, mot fort. Pas plus : une vidéo hachée fatigue.

## Titre
Deux lignes de 20 signes au plus, dès l'image 0, 2,5 à 3 s. Il promet ou avoue, il ne résume pas.
- Éviter : « Mon avis sur cette appli ». Préférer : « J'ai supprimé Insta 11 fois ».
- Pour tester : même montage, trois titres différents, versions `v1a`, `v1b`, `v1c`. Ne changer que le titre.

## Sous-titres
- 3 à 4 mots par ligne, le mot dit en couleur, 72 à 84 px, hors de la bouche et des mains.
- Corriger noms propres et chiffres (`corriger`). Un mot sensible se masque d'un ou deux signes si le client le demande.
- Zone sûre : x 60–940, y 210–1480. Pour servir aussi de pub Reels et Stories : tout entre y 330 et 1248.

## Inserts
- `plein` pour une vidéo d'appli verticale ; `carte` pour une capture : la personne reste derrière, floue.
- Poser l'insert sur le **mot** (prendre son heure dans `monte.mots.json`), pas « vers 6 secondes ».
- Capture d'écran : compte de démonstration, données inventées, barre d'état propre.

## Son
- Voix 8 à 10 dB au-dessus de la musique ; `mixer.py` affiche l'écart.
- Le moment fort du morceau tombe sur la révélation (`drop`, `revelation`). Avant, la musique est étouffée.
- 4 à 8 effets sur 25 s, sur un événement visible. `whoosh` pour un insert, `pop` pour un titre, `verrou`, `notif`, `grave` pour la chute.
- Son de la plateforme ou musique commerciale : dire qu'elle peut être coupée ; jamais dans une pub.

## Commandes utiles
```bash
# planche : une image par seconde
ffmpeg -v error -i rush.mp4 -vf "fps=1,scale=216:-1,tile=8x5" -frames:v 1 planche.jpg
# nettoyer un bruit de fond constant (ventilation), sans métalliser la voix
ffmpeg -i rush.mp4 -af "highpass=f=80,afftdn=nr=10:nf=-40" -c:v copy propre.mp4
# rush HDR d'iPhone délavé : repasser en SDR
ffmpeg -i hdr.mov -vf "zscale=t=linear:npl=100,tonemap=hable:desat=0,zscale=p=bt709:t=bt709:m=bt709:r=tv,format=yuv420p" sdr.mp4
# version 4:5 pour le fil : garder y 285 à 1635
ffmpeg -i v.mp4 -vf "crop=1080:1350:0:285" -c:a copy v_4x5.mp4
```
Un rush tourné à l'horizontale se recadre sur le visage : vérifier qu'il reste au moins 1080 px de haut, sinon l'image est molle.
