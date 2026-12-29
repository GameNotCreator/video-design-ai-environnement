# Générer la voix sur ElevenLabs

Écrit d'après la documentation publique d'ElevenLabs (décembre 2026). L'interface change souvent : **lire la page**, chercher la
fonction et non l'emplacement. Ce parcours n'a pas été rejoué sur un compte réel lors de l'écriture du skill.

## Avec le navigateur

Outil, dans l'ordre : Claude in Chrome (le Chrome du client, déjà connecté), sinon le navigateur intégré. Aucun des deux n'est
branché : proposer de le brancher, ou prendre le chemin manuel.

1. **Annoncer** : « J'ouvre ElevenLabs dans votre navigateur, je génère un essai de N signes, je télécharge. Ça va ? »
2. Ouvrir un **nouvel onglet** sur la page de synthèse vocale (`https://elevenlabs.io/app/speech-synthesis/text-to-speech`).
3. Écran de connexion : s'arrêter. « Connectez-vous dans l'onglet ouvert, puis dites-moi. » Ne rien saisir.
4. Lire l'offre et les crédits restants s'ils sont affichés. Pas assez, ou offre gratuite pour une vidéo commerciale : le dire, attendre.
5. **Choisir la voix** : filtrer par langue, genre, âge, usage (narration, réseaux sociaux). Garder deux candidates, écouter
   l'extrait proposé, ou demander au client de trancher : l'agent n'entend pas.
6. **Choisir le modèle** et les réglages (tableaux plus bas).
7. Coller **l'accroche seule**, générer, faire valider la voix. Puis coller tout `a_coller.txt` et générer une fois.
8. Vérifier que le texte affiché est complet, télécharger en MP3 ou WAV.
9. **Récupérer le fichier** : il est dans le dossier Téléchargements **du client**. Session dans le cloud : lui demander de le joindre,
   ou de partager ce dossier. Le renommer `voix_v1.mp3`.
10. Fermer l'onglet ouvert, noter voix, modèle, réglages et date dans `credits.md`.

S'arrêter et demander si : un paiement apparaît, une case « je certifie avoir les droits sur cette voix » apparaît, un test
anti-robot s'affiche, ou deux essais du même geste échouent.

## Modèles
| Besoin | Modèle | À savoir |
|---|---|---|
| Voix posée, longue, régulière | Multilingual v2 | 29 langues, 10 000 signes |
| Jeu, émotion, balises `[laughs]`, `[whispers]` | v3 (ou plus récent, s'il est proposé) | plus de 70 langues, 5 000 signes ; plus variable, prévoir plusieurs essais |
| Rapide et économique | Flash v2.5 | 32 langues, 40 000 signes |

Le choix de la **voix** compte plus que le modèle, et le modèle plus que les réglages.

## Réglages de départ
| Réglage | Départ | Bouger si |
|---|---|---|
| Stabilité | 45 à 55 % | monotone : baisser ; instable : monter |
| Similarité | 75 % | souffle ou artefacts : baisser |
| Exagération du style | 0 | presque toujours laisser à 0 |
| Vitesse | 1,0 | rester entre 0,95 et 1,05 ; absente en v3 |

Changer **un** réglage à la fois.

## Avec l'API
```bash
python3 scripts/elevenlabs_api.py a_coller.txt voix_v1.mp3 --voix ID        # affiche le coût, n'envoie rien
python3 scripts/elevenlabs_api.py a_coller.txt voix_v1.mp3 --voix ID --oui  # après accord
python3 scripts/verifier_voix.py voix_v1.mp3 lignes.json --langue fr --mots voix_v1.temps.json
```
La clé vient de l'environnement (`ELEVENLABS_API_KEY`) ou du coffre de la plateforme, jamais du chat ni d'un fichier du projet.
La réponse contient l'heure de chaque caractère : plus besoin de transcription pour caler, mais garder une vérification
sans `--mots` sur la version finale, car ces heures viennent du texte demandé et ne prouvent pas ce qui est dit.

Sources : https://elevenlabs.io/docs/overview/models · https://elevenlabs.io/docs/eleven-creative/playground/text-to-speech ·
https://elevenlabs.io/docs/api-reference/text-to-speech/convert-with-timestamps · https://elevenlabs.io/use-policy
