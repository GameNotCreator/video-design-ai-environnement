# Pinterest : chercher et récupérer des images

Demande du client (23/12/2026) : « ajoute ça pour récupérer des images : github.com/terryso/mcp-pinterest ».

- **Quoi** : un serveur MCP (licence MIT) qui ouvre une recherche Pinterest dans un Chrome sans fenêtre et télécharge les images (736 px de large le plus
  souvent : Pinterest refuse la taille d'origine depuis l'extérieur).
- **Où** : `tools/mcp-pinterest.sh` le construit depuis GitHub au premier usage (environ 10 s, version épinglée au commit `f9a0b71`) dans
  `.tools/mcp-pinterest`. `.mcp.json` le déclare : Claude Code le propose au démarrage d'une **nouvelle** session, sous le nom `pinterest`.
- **Modifié ici**, à l'installation : le chemin de Chrome (l'original ne connaît que `/usr/bin/google-chrome` et rend une liste vide sans le dire),
  la langue (l'original demande des résultats en chinois), une version récente d'axios (sinon erreur 405 derrière le proxy du cloud), et un
  second essai en 736 px quand la taille d'origine est refusée (403).
- **Testé le 23/12** : recherche « exam season desk aesthetic », 4 images trouvées, 4 téléchargées. Ses messages sont en partie en chinois.
- **Codex** : ajouter à sa configuration
  `[mcp_servers.pinterest]`, `command = "sh"`, `args = ["tools/mcp-pinterest.sh"]`.

## Les outils

| Outil | Ce qu'il fait | Réglages |
|---|---|---|
| `pinterest_search` | cherche, rend titre, lien de l'image et lien de l'épingle | `keyword`, `limit` (10) |
| `pinterest_get_image_info` | détaille une image | `image_url` |
| `pinterest_search_and_download` | cherche et télécharge dans `.tools/pinterest/` (ignoré par git) | `keyword`, `limit` (10) |

Une liste vide = le plus souvent un blocage (réseau, page de connexion), pas « aucun résultat » : le serveur ne remonte pas ses erreurs.
Chercher en anglais, 3 à 5 mots concrets (« messy student desk night »), 10 à 20 images à la fois.

**Réseau du cloud** : `www.pinterest.com`, `i.pinimg.com`, `s.pinimg.com` et `s1.pinimg.com` doivent être dans les hôtes autorisés de l'environnement
(demandés au client le 23/12). Recherche vide : réessayer une fois, puis regarder quel hôte est refusé.

## À quoi elles servent, à quoi non

Une image trouvée sur Pinterest **appartient à quelqu'un d'autre**, et Pinterest ne donne aucun droit dessus.

| Usage | Permis ? |
|---|---|
| Planche d'inspiration : cadrage, lumière, décor, format de pub à redessiner | oui |
| Modèle pour une image refaite par nous (dessin, code, génération), sans copie reconnaissable | oui |
| L'image elle-même dans une vidéo publiée | seulement si l'auteur ou la licence est retrouvé et l'autorise ; ligne dans `CREDITS` |
| L'image elle-même dans une **pub** | non |
| Une photo où l'on reconnaît une personne | non |

Pour une image à montrer telle quelle, préférer le domaine public déjà utilisé ici (PD12M, CC0 : `tools/pop176/find_memes.py`).

Méthode : chercher → garder 3 à 6 images dans `video/video-N/stills/` (ignoré par git) → noter dans `TREATMENT.md` ce qu'on en retient et le lien
de l'épingle → refaire. Ne jamais commiter les images : le dépôt est public.
