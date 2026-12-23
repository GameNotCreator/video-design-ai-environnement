# Description et publication

Référence complète dans le dépôt : `AGENTS.md` §8, `docs/posting.md`, `docs/usine.md`. La légende française sert là où le français est permis ; la
légende anglaise partout ailleurs. « Free to download » / « Gratuit à télécharger », jamais « free » seul.

## La description : `output/video-N_vK_tiktok.md`

```markdown
# video-N vK — TikTok / Facebook / Instagram (FR) + YouTube (EN)

## Caption (FR : TikTok, Facebook, Instagram)
Haut ou bas ? Sois honnête : <question fermée sur la vie du spectateur> ?

Même <X>, même étudiant. En bas, il a verrouillé son téléphone <quand> et il <ce qu'il a vécu>. WeLockIn bloque les applis qui te distraient, et rien ne l'arrête avant la fin du timer. Fait par des étudiants, pour des étudiants. iOS, Windows et macOS sur welock.in

#studytok #<sujet> #etudiant #<niche> #lockin

Characters: <n> / 2200

## Caption (EN : YouTube Short, output/video-N_vK_en.mp4)
Title: Same <X>, two <Y>. Top or bottom?

Top or bottom? Be honest: <closed question>?

Same <X>, same student. Downstairs, he locked his phone <when> and <what he lived>. WeLockIn blocks the apps that distract you, and nothing turns it off before the timer ends. Built by students, for students. iOS, Windows and macOS at welock.in

#studytok #<topic> #<niche> #lockin

## Settings
- Viewer: PUBLIC_TO_EVERYONE
- Comments: on · Duet: off · Stitch: off
- Content disclosure: "Your brand" on
- Cover: <timestamp> (<ce qu'on voit>), output/video-N_vK_poster.jpg
- Sound: original audio (<piste, artiste, droits>)
- Créneau : <jour heure>

## On-screen hook (0–3 s)
« <CAPTION FR> » / « <CAPTION EN> », <ce qu'on voit à la frame 0> / pas de voix off
```

Règles : première ligne = une raison de lire ou de répondre (pas le hook mot pour mot) ; « Tag le pote qui… » ou
« Sois honnête : … ? » marchent mieux qu'une question ouverte ; 3 à 5 hashtags (un large, une ou deux niches, un
spécifique) ; welock.in une fois ; pas de tiret cadratin ; pas de mots « IA » (leverage, streamline, unlock,
game-changer, booster, optimiser). Vérifier avec `python3 .claude/skills/ig-caption/caption.py` et
`python3 .claude/skills/ig-human/detect.py`.

## Programmer

Seulement après le oui du client. La procédure complète est dans `docs/posting.md`, les marques, comptes, créneaux et langues du jour dans
`docs/usine.md` §3 et §4 : ils changent, ne pas les recopier ici. En bref : une seule marque, le premier créneau libre de cette marque,
URL brute GitHub épinglée sur le commit (HTTP 200), `check_spacing.py` avant et après, journal, registre, `python3 tools/usine.py`.
