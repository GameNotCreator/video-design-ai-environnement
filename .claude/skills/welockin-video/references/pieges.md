# Pièges connus (tirés des revues des épisodes 34 à 67)

Chacun a coûté au moins un round de revue ou un rendu. Les vérifier **sur les stills, avant le rendu**.

## Image

| Symptôme | Cause | Correction |
|---|---|---|
| Rendu WebGL tout noir | pas de GPU (VM cloud) | `. tools/env.sh` exporte `LEMO_ANGLE=swiftshader` : toujours le sourcer dans la commande qui rend |
| Un personnage est une silhouette noire | les sprites ne reçoivent la lumière que de face | une `PointLight` **devant** les personnages de chaque étage (~0,5–1 m vers la caméra) |
| Le visage du héros brûle sous la lampe | lumière trop proche | la monter, l'adoucir, ou la reculer de ~0,45 m vers la caméra |
| La scène du soir est illisible | trop sombre partout | relever ambiance et remplissage, ne garder sombre que le beat qui doit l'être |
| Cinq personnages remplissent l'étage et cachent l'action | échelle de série trop grande | `root.scale.setScalar(.82)` (0,65 pour un enfant), écarter les positions |
| Quelqu'un cache le héros, son téléphone, l'objet clé | positions en profondeur mal choisies | décaler à droite/gauche ; l'objet de la révélation toujours dégagé |
| La carte « Verrouillé » ou une lettre couvre la tête du héros | carte posée au centre | coin haut droit de l'étage du bas (x ≈ 540–940), plus petite (0,85) |
| La sœur a l'air d'une adulte barbue | cheveux longs sombres + grande échelle | cheveux clairs, échelle 0,65 |
| Un lit vu de face devient une boîte, le dormeur un rocher | angle de lecture | le lit le long du mur du fond, oreiller à gauche, couette claire |
| Deux personnages se confondent au verdict | même pose, même place | un état visible en plus (il éteint la lampe, la chaise est vide) |
| Le tabouret vide, l'image clé, disparaît dans le mur | même valeur que le fond | bois clair, une lumière chaude sur la place vide |
| Carreaux gris = salle de bains | couleur du décor | beige chaud pour une cuisine |
| Le flash photo brûle les personnages | intensité | la moitié |
| Une pose « idle » se lit comme l'arrière de la tête | clignement sur visage sombre | pose assise neutre |

## Texte

| Symptôme | Correction |
|---|---|
| `readcheck` échoue d'un dixième de seconde | allonger la fenêtre `a`–`b` de la réplique ou décaler la suivante |
| La version anglaise déborde de la boîte | réplique EN plus courte (même sens), ou `y` de la boîte ; relancer readcheck EN |
| Le hook dépasse 3 s | le texte du client reste ; dériver un `CAPTION` plus court à l'écran et le signaler |

## Son

| Symptôme | Correction |
|---|---|
| `mix.py` plante après 10 min de rendu | le lancer seul dès qu'il est écrit (`. tools/env.sh && "$LIB/.venv/bin/python" mix.py`) ; il a besoin de `events.json` (`node core/render/events.mjs`) |
| Le drop tombe à côté du moment fort | `place(mix, mus, DROP - e('goal'), ...)` : le temps du drop dans la piste moins le temps de l'événement dans le film |
| La même piste deux jours de suite | lire « Utilisée dans » du catalogue `assets/music/README.md` |

## Production et publication

| Symptôme | Correction |
|---|---|
| Deux agents prennent le même numéro | committer et pousser le `CLAIM` juste après `new-video.sh` |
| Un rendu lancé pendant un autre | `render.sh` prend un verrou : le lancer en arrière-plan, ne jamais tuer un rendu qu'on n'a pas lancé |
| Metricool refuse l'URL de la vidéo | URL brute GitHub **épinglée sur le commit** (pas la branche), vérifiée en 200 avant de programmer |
| Deux posts à 1 h 30 d'écart, les vues tombent à 0–63 (02/12) | `python3 tools/check_spacing.py` avant et après chaque programmation ; ≥ 3 h, carrousels de l'autre agent compris |
| `updateScheduledPost` change l'id du post | relire le planning après chaque modification, garder l'uuid |
| Une réponse de `getScheduledPosts` trop grosse | fenêtres de 2–3 jours |
