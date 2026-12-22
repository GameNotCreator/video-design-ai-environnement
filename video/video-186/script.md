# video-186 « Who stole my semester? » (l'enquête) : script

## Demande du client (22/12, après les relais 184 et 185)
> Parfaittt, Continueeee, juste je veux un meilleur montage Je veux que tu me fasses differents montages de bonne qualite pour welockin. Sous titre, screens de l'app, slide views, memes, son. CTA a la fin, logo apple... Fait 3 videos

Trois montages : video-186 (l'enquête), video-187 (le match), video-188 (la fiche App Store).

## Texte dit (s, clip d'origine, phrase)
| s | video | phrase |
|---|---|---|
| 0.0 | 162 | That sh*t made me furious. |
| 1.6 | 165 | It was eating my time, my focus, my motivation, studying felt impossible. |
| 6.9 | 161 | It wakes up with me, it sleeps with me, |
| 9.2 | 161 | and it gives me nothing back. |
| 10.7 | 155 | I don't have a discipline problem, I have an access problem. |
| 13.6 | 162 | Now my apps go in a cage with WeLockIn |
| 15.7 | 165 | until my exams are over, |
| 17.2 | 157 | protected by a code only my best friend has. |
| 20.1 | 164 | No unboxing early. |
| 21.4 | 165 | my focus is coming back. |
| 23.0 | 157 | If you need that too, get WeLockIn on the App Store. |

Images et voix d'origine des clips 155, 157, 161, 162, 164, 165 ; aucune phrase ajoutée, des phrases de plusieurs clips se suivent.

## Versions
- v1 (22/12) : premier montage, 29.0 s.

## Contrôles (v1)
- Fichier fini : 1080x1920, volume et pics dans la cible, aucune image noire, aucun arrêt sur image de plus d'une seconde, voix calée à 0 ms sur l'image.
- Voix devant la musique et les effets : 20 dB d'écart médian dans la bande de la parole (mesuré, pas écouté).
- `hookscore.py` : 46/100 (« Who stole my semester? ») ; cible du studio 50. Il manque un chiffre dans la phrase dite, gardée telle quelle.
- `detect.py` sur la description : 62/100.
- `preflight.py` : les contrôles vidéo passent ; les échecs restants concernent les fichiers de la série « Deux trajectoires » (story.js, scene.js, version EN séparée), absents ici.
- Pas de reconnaissance vocale : le modèle ne se télécharge pas depuis ce conteneur.
