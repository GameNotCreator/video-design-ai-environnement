# Le niveau de qualité, mesuré

Une vidéo part quand chaque ligne est vraie. Ce qui ne se mesure pas se regarde sur les stills, en plein écran.

## Hook et rétention (d'après les stats du compte)

| Règle | Seuil | Pourquoi |
|---|---|---|
| Frame 0 | héros + téléphone + enjeu lisibles en 0,5 s, hook écrit visible | « Mirror » : 74 % encore là à 1 s avec un visage proche, 61 % sur un plan large |
| Hook écrit | ≤ 8 mots, lu en ≤ 3 s (`beats.py`) | TikTok 02/12 : 3,4–5,5 s regardées en moyenne sur 24 s |
| Premier changement d'état | avant 5 s | la falaise YouTube est à 4,5–7 s |
| Rythme | un changement visible toutes les ≤ 2 s jusqu'au verdict | « des états, pas une vibe » |
| Cible | ≥ 75 % à 1 s, ≥ 55 % à 2 s (TikTok) | meilleur actuel 74 % / 51 % |
| Durée | 23–25 s | aucune différence mesurée dans cette fourchette, rien de plus long |
| Concept | un être vivant qui attend ou qui gagne (le père, le coach, la petite sœur, le chien) | les concepts « objet » font moins de vues |
| Hook de légende | une question fermée sur la vie du spectateur, à son heure (« t'as dormi à quelle heure hier ? » publié le soir) | Le sommeil : 1 287 vues Instagram contre 149–214 |

## Image (2.5D pixel art)

- Le héros fait ≥ 1/12 de la hauteur dans les plans larges ; rien ne le cache, ni son téléphone.
- Un seul rouge saturé (`#C41919`, le héros) ; décor en deux températures : froid = distraction (téléphone),
  chaud = concentration (lampe, soleil).
- Les sprites pas à pas (marche 4 dessins à 6–10 fps), tout le reste glisse (caméra, lumière, mise au point).
- Mouvements doux et monotones, jamais de rebond ; une seule chose bouge à la fois au premier plan.
- Pas de particules décoratives : poussière, pluie ou braises seulement si le décor a une source.
- Pas de scène illisible : relever les tons moyens hors du seul moment qui doit être sombre.

## Texte à l'écran

- Zone sûre : x 60–940, y 210–1480 (l'interface TikTok couvre le bas sur 430 px et la droite sur 140 px).
- Boîtes de dialogue : serif italique ≥ 58 px, une ligne par réplique (deux au plus), tapée sur ~90 % de sa durée.
- Hook : Cinzel ou la serif, ≥ 72 px. Compteur d'heure : ~76 px en haut.
- `readcheck.mjs` passe en FR **et** en EN (chaque texte reste à l'écran assez longtemps pour être lu).
- Jamais à l'écran : « HD-2D », « LemoLab », un jeu de référence, un concurrent, un chiffre absent de `facts.md`.

## Son

- Musique coupée **dans** la piste, sur les temps forts ; son drop sur le moment fort de l'image.
- Chaque bruitage sur l'image exacte de son événement (`EVENTS`), un carillon doux à chaque boîte de dialogue.
- Master −14 LUFS intégré (±1), true peak ≤ −1 dBTP (`mux.sh`), grain 0.

## Fin

- « Même X. / Deux Y. » puis « Haut ou bas ? » sur noir (1 s chacun au moins), puis l'écran de fin du client (08/12) :
  fond sombre, l'icône de l'app seule au centre (vrai logo `assets/logo-mascot.png` sur carré crème arrondi, jamais
  redessiné), ombre douce, lueur rouge légère dessous, aucun texte.
- La carte tient 2,5–3,2 s. Pas de « follow for more ».

## Revue

1. Stills de chaque beat **et 0,3 s après** (`sh video/video-N/build.sh stills`, adapter la liste des temps).
2. Note chaque plan /10 sur : lisibilité, rythme, continuité, branding, hook. Écris les notes dans `TREATMENT.md`.
3. Corrige tout ce qui est ≤ 7, ne touche pas à ce qui est ≥ 9. 2 à 4 rounds.
4. Test sans le son : la vidéo se résume en une phrase (« en haut il reste sur le banc, en bas il marque »).
   Sinon, trop de choses bougent.
5. Regarde les 3 dernières secondes du MP4 final, et le MP4 anglais en entier.

## Contrôle automatique

`python3 .claude/skills/welockin-video/scripts/preflight.py video/video-N` : fichiers présents, MP4 FR et EN en
1080×1920, 18–30 s, < 30 Mo, son présent, loudness, description (hashtags, welock.in, longueur, pas de tiret
cadratin ni de mots « IA »), mots interdits. Il doit finir sur `PASS`.
