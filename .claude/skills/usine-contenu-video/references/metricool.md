# Programmer avec Metricool (connecteur MCP)

Les noms d'outils commencent par `mcp__…Metricool…__`. Le schéma affiché par le connecteur fait foi s'il contredit cette page.

## Suite d'appels
1. `getBrandSettings` : identifiant de la marque (`blogId`), fuseau, réseaux reliés. Ne jamais deviner un identifiant.
2. `getScheduledPosts` par fenêtres de 2 à 3 jours, enregistrer la réponse, `planning.py --metricool`.
3. `metricool_post.py` : donne `date` et `info` (chaîne JSON). `createScheduledPost` avec `blogId`.
4. **Relire** avec `getScheduledPosts` : heure locale, compte, texte entier, média. Noter `id` et `plannerUrl` dans `posts.csv`.
5. Après l'heure : statut par réseau. Un réseau peut échouer quand les autres passent.

Si un appel dépasse le délai : relire la file **avant** de recommencer.

## Champs par réseau

| Réseau | À savoir |
|---|---|
| TikTok | `title` attendu ; `privacyOption: PUBLIC_TO_EVERYONE` ; `commercialContentOwnBrand: true` quand on parle de son produit ; `isAigc` pour les vidéos seulement (ignoré sur photos) ; diaporama : `autoAddMusic: true` (booléen), JPEG ou WebP |
| Instagram | `type: REEL` ou `POST` ; `showReelOnFeed` ; `isAiGenerated` ; pas de musique sur un diaporama programmé ; `audioConfiguration` seulement pour un Reel d'un compte professionnel relié à une page |
| YouTube | `type: short`, `title`, `madeForKids` obligatoires ; `isAiGeneratedContent` ; miniature de Short selon le compte |
| Facebook | `type: REEL` pour une vidéo verticale |
| Tous | `videoCoverMilliseconds` choisit l'image de couverture ; `draft: true` retire de la file sans supprimer |

Sur un compte TikTok personnel, la couverture personnalisée est ignorée en silence : la vérifier après publication.

## Modifier
`updateScheduledPost` **remplace tout le post** : partir de la version relue, garder tous les champs, y compris ceux qu'on ne
change pas. L'identifiant change : mettre `posts.csv` à jour. Pour suspendre, passer en brouillon plutôt que supprimer.

## Chanson précise sur un diaporama TikTok
Le connecteur ne sait pas la nommer ; le site Metricool, si. Demander à l'utilisateur (ou piloter son navigateur avec son
accord) : ouvrir le post, couper « musique aléatoire », ajouter la musique, enregistrer, rouvrir pour vérifier. Ensuite, ne plus
modifier ce post par le connecteur : il effacerait le choix.

## Médias
- Lien `https` public. Pour GitHub : `https://raw.githubusercontent.com/<compte>/<depot>/<commit de 40 caractères>/<chemin>`.
- Le script vérifie que le lien répond. Un dépôt privé ne répond pas : héberger ailleurs ou passer par Drive relié à Metricool.
- Vidéo : H.264, AAC, 1080×1920. Image : JPEG.

## Mesures (noms côté utilisateur)
- **Trois premières secondes** : taux de passage, % regardé en entier. Mauvais = refaire hook et première image.
- **Milieu** : durée moyenne regardée. Mauvais = trop long, ou une attente sans rien de neuf.
- **Distribution** : part venue de « Pour toi ». Faible = sujet trop étroit ou compte froid.
- **Valeur** : partages et enregistrements comptent plus que les mentions « j'aime ».
