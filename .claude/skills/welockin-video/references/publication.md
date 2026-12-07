# Description et publication

Référence complète dans le dépôt : `AGENTS.md` §8, `docs/strategie.md`, `docs/posting.md`.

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
- Premier commentaire (Instagram et Facebook) : « Haut ou bas ? Un seul mot. »
- Créneau : <jour heure>

## On-screen hook (0–3 s)
« <CAPTION FR> » / « <CAPTION EN> », <ce qu'on voit à la frame 0> / pas de voix off
```

Règles : première ligne = une raison de lire ou de répondre (pas le hook mot pour mot) ; « Tag le pote qui… » ou
« Sois honnête : … ? » marchent mieux qu'une question ouverte ; 3 à 5 hashtags (un large, une ou deux niches, un
spécifique) ; welock.in une fois ; pas de tiret cadratin ; pas de mots « IA » (leverage, streamline, unlock,
game-changer, booster, optimiser). Vérifier avec `python3 .claude/skills/ig-caption/caption.py` et
`python3 .claude/skills/ig-human/detect.py`.

## Programmer (Metricool, blogId 8360223, fuseau Europe/Zurich)

1. Lire le planning (`getScheduledPosts`, de −6 h à +10 jours, fenêtres de 2–3 jours), sauver les sorties en JSON,
   `python3 tools/check_spacing.py <fichiers>`.
2. Créneau FR : le premier libre parmi 08:00, 11:00, 14:00, 18:00, 21:00, 00:00, au moins 3 h après maintenant **et**
   à au moins 3 h de tout post non brouillon (publié ou à venir) sur TikTok, Instagram et Facebook.
3. Créneau YouTube : le premier libre parmi 02:00 et 05:00 (2 par nuit depuis le 07/12), à au moins 3 h de tout autre Short.
   Créneau LinkedIn (page WeLockIn) : le premier 11:00 du lundi au vendredi sans post LinkedIn, s'il tombe dans les 48 h ;
   sinon rien sur LinkedIn (`docs/strategie.md` §7).
4. URL du média : `https://raw.githubusercontent.com/<owner>/<repo>/<sha du commit>/video/video-N/output/<fichier>.mp4`,
   vérifiée en HTTP 200.
5. `createScheduledPost` : FR = un post sur TikTok + Facebook (Reel) + Instagram (Reel), `firstCommentText`
   « Haut ou bas ? Un seul mot. », couverture 1,5 s ; EN = un YouTube Short (titre, texte et tags en anglais).
6. Relancer `check_spacing.py` : 0 écart à venir. Noter les deux posts dans `docs/posting-log.md` (id, uuid, lien du
   planner), cocher la ligne de `docs/backlog.md`, commit + push.

Jamais : un profil LinkedIn perso ou les autres comptes perso, une ancienne vidéo, un post à moins de 3 h d'un autre sur le même compte.
