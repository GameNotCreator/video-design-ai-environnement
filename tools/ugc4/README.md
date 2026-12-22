# ugc4 : une prise, quatre montages (video-172 à 175)

Code des montages : `tools/remotion/src/ugc4/` (`kit4.tsx` commun, un fichier par vidéo). Images : `tools/remotion/public/ugc4/`.

| Étape | Commande | Produit |
|---|---|---|
| 1. ordre des phrases | `python3 tools/ugc4/timeline.py video/video-172/assets/take.mp4 tools/ugc4/words.json` | `timeline.json`, `voice.wav` de chaque vidéo |
| 2. images | `sh video/video-172/build.sh frames` (environ 30 min sur 4 cœurs, une fois pour les quatre) | prise stabilisée et détourée, pop-corn simulé |
| 3. rendu | `sh video/video-N/build.sh master` puis `deliver 1` | `output/video-N_v1.mp4` |

À reprendre pour une autre prise :
- `kit4.tsx` : écrans de l'app redessinés nets (`LockIn`, `SelectApps`, `Blocked`, `Laptop`), fil vidéo, icônes d'apps, cadenas ;
- `board.py` et `desk.py` : remplacer le mur par un tableau noir en gardant le bureau (caméra fixe obligatoire) ;
- `gilt.py` : un cadre doré de n'importe quelle taille à partir d'une seule photo ;
- `popcorn.py` : objets détourés, simulés devant et derrière la personne.

Mèmes : images du domaine public (PD12M, Hugging Face), cherchées par légende dans les fichiers `metadata/*.parquet`.
Règles du client : vitesse naturelle, pas de changement de peau ni de voix, une vidéo = un seul univers.
