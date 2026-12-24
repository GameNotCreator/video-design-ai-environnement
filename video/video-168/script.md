# video-168 : Popcorn brain (montage UGC)

Demande du client (22/12) : « utilise les outils de montage du repo, je veux que tu me fasses le même montage que la add. À la
perfection stp, adapté à WeLockIn bien sûr, je veux que ce soit de hyper bon visuel comme eux. » Deux fichiers : la pub de
référence (43 s) et la prise face caméra WeLockIn sans montage (42,5 s, générée par IA avec le prompt du client).

## Script parlé (client, tel que dit dans la prise)

Doctors have a new name for what doomscrolling does to you, and it's called popcorn brain. Where your brain gets so used to the
instant stimulation from scrolling that real life starts to feel slow and boring. Everyday life becomes depressing and
unstimulating, so you grab your phone to swipe again. But that's why you can't focus in school and work. That's why you can't read
any pages from a book anymore. And unfortunately, willpower alone will not work. Deleting the apps will not fix it when you just
download it again. That's exactly why we designed this app, WeLockIn. So you set a timer and select which app you want to block,
and whatever you block on your phone can also be blocked on your laptop. And when you try to doomscroll, it simply won't let you.
You get to keep all of your apps, but you quit rotting your brain. So go download WeLockIn off the App Store right now.

(« We made WeLockIn so that staying off your phone becomes addicting. », présente dans le prompt, n'est pas dans la prise reçue.)

## Journal

- v1 (22/12) : premier montage, calé sur la structure de la référence.
- v2 (22/12) : « fais le même montage mais sur cette vidéo » (nouvel export du client, 43 s, 480×848). Même prise au même cadrage, voix
  différente, passage « that's exactly why we designed this app, WeLockIn » ralenti de 17 images. Montage identique, recalé sur la nouvelle
  voix ; image reprise de la première prise en 720p et recalée image par image (`tools/restore.py`), car l'export WhatsApp est en 480p.
- v3 (24/12) : version **pub Meta, Royaume-Uni** de la v2 (sélection du client du 23/12). « Doctors have a new name for… popcorn brain » (inexact) et « Everyday life becomes
  depressing and unstimulating » (santé) coupés ; titre « this is why studying feels so boring now » ; « AI-generated actor » affiché ; image remontée de 90 px. 43 s → 35 s.
- v4 (24/12) : comme la v3, sans l'étiquette « AI-generated actor » (« pas besoin de l'écrire sur les vidéos, on le configurera sur meta ads »).
- 24/12 : le client garde la **v2 telle quelle** pour la pub (« ne change rien, même le doctor has a new name, ça marche »). v3 et v4 abandonnées. `output/meta_4x5/video-168_v2_4x5.mp4` :
  la même en 4:5 (bande y 170 à 1520) pour les fils.
