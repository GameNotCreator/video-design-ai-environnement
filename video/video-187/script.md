# video-187 « Focus League » (le match) : script

## Demande du client (22/12, après les relais 184 et 185)
> Parfaittt, Continueeee, juste je veux un meilleur montage Je veux que tu me fasses differents montages de bonne qualite pour welockin. Sous titre, screens de l'app, slide views, memes, son. CTA a la fin, logo apple... Fait 3 videos

Trois montages : video-186 (l'enquête), video-187 (le match), video-188 (la fiche App Store).

## Texte dit (s, clip d'origine, phrase)
| s | video | phrase |
|---|---|---|
| 0.0 | 158 | Help your university win. |
| 1.3 | 166 | I'm super competitive and I study a lot, |
| 3.5 | 158 | Every study session I finish with WeLockIn |
| 5.8 | 166 | pushes my university up the world ranking of focus. |
| 10.0 | 160 | I lock my distractions with WeLockIn so the break never starts. |
| 13.6 | 159 | Yesterday, Leo tried to quit early and we all got warned. |
| 16.9 | 156 | No negotiating. |
| 17.9 | 159 | We stayed for two full hours and finished. |
| 20.4 | 166 | Now it's your turn. Join WeLockIn. |

Images et voix d'origine des clips 156, 158, 159, 160, 166 ; aucune phrase ajoutée, des phrases de plusieurs clips se suivent.

## Versions
- v1 (22/12) : premier montage, 26.2 s.

## Contrôles (v1)
- Fichier fini : 1080x1920, volume et pics dans la cible, aucune image noire, aucun arrêt sur image de plus d'une seconde, voix calée à 0 ms sur l'image.
- Voix devant la musique et les effets : 16 dB d'écart médian dans la bande de la parole (mesuré, pas écouté).
- `hookscore.py` : 46/100 (« Your uni is losing ») ; cible du studio 50. Il manque un chiffre dans la phrase dite, gardée telle quelle.
- `detect.py` sur la description : 64/100.
- `preflight.py` : les contrôles vidéo passent ; les échecs restants concernent les fichiers de la série « Deux trajectoires » (story.js, scene.js, version EN séparée), absents ici.
- Pas de reconnaissance vocale : le modèle ne se télécharge pas depuis ce conteneur.
