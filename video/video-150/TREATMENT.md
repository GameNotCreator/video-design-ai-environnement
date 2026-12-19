# video-150 « I deleted the app » — traitement (format B)

Logline : le reel DhCySZbzF82 refait en 2D sur sa bande-son ; « then I was just like… ENOUGH. », et le téléphone se verrouille.

Structure : celle de la référence (format B). Candidates écartées : verrouiller sur « control it » (il perd le contrôle
juste après) ; montrer la vraie personne (jamais : figure générique, jamais nommée). Choix : pendant « a little wind up
before bed », il a son téléphone en main ; sur le dernier mot du reel, « ENOUGH. », le téléphone se verrouille.

Hook (0–3 s) : « I DELETED / TIKTOK » (TIKTOK en rouge) dès la première image, sur l'homme assis au micro.
Coupes audio : aucune (45,37 s du reel, fondu 0,3 s) ; 0,6 s de silence sur le téléphone verrouillé avant la carte.
Cadre 9:16 : plein cadre sur noir ; titres en haut (ligne fine à y = 336, gros mots à y = 540, 800 px de large au plus),
la figure dessous (tête à partir de y ≈ 660) ; tout dans la zone sûre.
Rouge `#C41919` : les mots de l'addiction (TIKTOK, ADDICTED, AN HOUR, 3 HOURS, DRUG) et le cadenas.

Beats (temps du film = temps du reel)
| t | beat |
|---|---|
| 0 | plan large, assis, tourné vers la gauche : « I DELETED TIKTOK » |
| 4.07 | il regarde en l'air : « IT WAS JUST TOO POWERFUL » ; 7.56 « I MADE MYSELF GET ADDICTED » |
| 9.1 | plan moyen, mains ouvertes : « AND I LOVED IT » ; 14.03 « I THOUGHT I COULD CONTROL IT », « 10 MINUTES » |
| 20.57 | plan serré de face : « THEN IT WAS AN HOUR », « SOME SATURDAY, 3 HOURS » |
| 29.77 | retour au large ; 33.9 plan moyen : « ENJOYING IT LIKE A DRUG », « BUT I CAN TELL IT'S BAD FOR ME » |
| 41.23 | (ajout) son téléphone en main, la lumière de l'écran sur son visage |
| 44.53 | gros plan sur la main : « THEN I WAS JUST LIKE / ENOUGH. » ; 44.8 cadenas rouge, 59:59 ; 46.0 carte de fin |

Son : la bande-son du reel (assets/reel-audio.m4a) + click du cadenas, carillon de fin (mix.py) ; −14 LUFS, true peak ≤ −1 dBTP.
Contrôles : contact sheet relue (output/video-150_v1_sheet.jpg) ; readcheck passe.

## v2 (19/12) : la vidéo du reel, raccourcie
Demande du client : garder la vidéo originale, la couper, l'adapter. Le dessin de la v1 est remplacé par les images du reel.

| Passage | Reel (s) | Film (s) | Ce qui est dit / à l'écran |
|---|---|---|---|
| 1 | 0–4,4 | 0–4,4 | « I deleted TikTok… too powerful » ; I DELETED / TIKTOK puis IT WAS JUST TOO / POWERFUL |
| 2 | 7,4–11,8 | 4,4–8,8 | « I made myself get addicted… and I loved it » ; ADDICTED, AND I / LOVED IT |
| 3 | 14,13–16,0 | 8,8–10,67 | « And then I thought I could like control it » ; CONTROL IT |
| 4 | 18,27–27,27 | 10,67–19,67 | 10 minutes before bed → an hour → some Saturday ; 10 MINUTES, AN HOUR, 3 HOURS |
| 5 | 33,47–37,87 | 19,67–24,07 | « enjoying the moment like a drug, but I can tell it's bad for me » ; DRUG, BAD FOR ME |
| 6 | 43,83–45,37 | 24,07–25,6 | « Then I was just like » ; ENOUGH. (dès 24,76) |

- Les 2 premières images du reel (sa couverture, qui nomme la personne et sa société) ne sont jamais montrées : l'image 2
  est tenue à leur place (0,07 s), la voix reste synchrone.
- Coupes : en frames du reel (30 i/s), les mêmes dans `main.js` (KEEP), `assemble.sh` et le son (`mix.py`, fondus de 40 ms).
  Deux coupes tombent dans un même plan (4,4 → 7,4 et 16,0 → 18,27) : images presque identiques de part et d'autre, coupe
  franche sans zoom (un zoom rognerait les grands titres du reel). Le passage 5 commence 0,43 s avant une coupe du reel.
- Fin (la page ne dessine que ça) : 25,6 s la dernière image du reel figée (`assets/last.jpg`) s'assombrit en 0,35 s ;
  25,65–26,1 notre téléphone monte du bas (centre y 1345, sous « ENOUGH. ») ; 26,4 il se verrouille (cadenas rouge, 59:59,
  éclair rouge, clic) ; 27,3–27,6 fondu au noir ; 27,6 carte de fin (logo 27,85, carillon) ; 30,9 fin.
- Son : la bande-son du reel avec les mêmes coupes, fondue en 0,25 s à 25,6 s ; clic du cadenas ; carillon de fin.
- Couleur : le reel (yuv420p tv/bt709) est converti par `assemble.sh` dans le format du rendu (pc/bt470bg), comme
  `last.jpg` : pas de saut de couleur entre la dernière image du reel et sa copie figée.
- Pas de « welock.in » en haut (`noTag`) : les titres du reel occupent le haut de l'image.

