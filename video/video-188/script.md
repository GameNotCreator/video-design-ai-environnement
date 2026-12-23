# video-188 « Did you check this new app? » (la fiche App Store) : script

## Demande du client (22/12, après les relais 184 et 185)
> Parfaittt, Continueeee, juste je veux un meilleur montage Je veux que tu me fasses differents montages de bonne qualite pour welockin. Sous titre, screens de l'app, slide views, memes, son. CTA a la fin, logo apple... Fait 3 videos

Trois montages : video-186 (l'enquête), video-187 (le match), video-188 (la fiche App Store).

## Texte dit (s, clip d'origine, phrase)
| s | video | phrase |
|---|---|---|
| 0.0 | 166 | Did you check this new app? |
| 1.2 | 161 | WeLockIn locks my apps until the timer ends. |
| 3.8 | 155 | You can't open them, and you can't switch the lock off. |
| 6.3 | 156 | When the time comes, my distractions block themselves. |
| 8.7 | 159 | Same timer, everyone's distractions blocked. |
| 11.0 | 165 | protected by a code I gave to my best friend, I can't cheat it, |
| 14.4 | 164 | It even has ambient sounds, |
| 16.1 | 155 | My evenings are mine again. |
| 17.5 | 161 | Get WeLockIn on the App Store. |

Images et voix d'origine des clips 155, 156, 159, 161, 164, 165, 166 ; aucune phrase ajoutée, des phrases de plusieurs clips se suivent.

## Versions
- v1 (22/12) : premier montage, 22.4 s.

## Contrôles (v1)
- Fichier fini : 1080x1920, volume et pics dans la cible, aucune image noire, aucun arrêt sur image de plus d'une seconde, voix calée à 0 ms sur l'image.
- Voix devant la musique et les effets : 20 dB d'écart médian dans la bande de la parole (mesuré, pas écouté).
- `hookscore.py` : 28/100 (« Did you check this new app? »), 38/100 pour le texte à l'écran ; cible du studio 50. Il manque un chiffre dans la phrase dite, gardée telle quelle.
- `detect.py` sur la description : 48/100.
- `preflight.py` : les contrôles vidéo passent ; les échecs restants concernent les fichiers de la série « Deux trajectoires » (story.js, scene.js, version EN séparée), absents ici.
- Pas de reconnaissance vocale : le modèle ne se télécharge pas depuis ce conteneur.
