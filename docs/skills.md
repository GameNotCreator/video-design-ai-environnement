# Les skills : lesquels, d'où, pour quoi

Quel skill pour quelle tâche, en deux tableaux : `docs/usine.md` §1 (le studio) et `docs/meta-ads.md` §11 (les pubs). Ici : les sources, les licences
et ce qui a été modifié. Un skill ne gagne jamais sur `docs/usine.md`, `AGENTS.md` ou `docs/meta-ads.md`.

## 29/12 : nos six skills, écrits par le studio (demande du client)

Écrits à partir de notre méthode, **sans rien de la marque** : ni nom, ni chiffres, ni design, ni accès, ni dépôts. Ils marchent hors de ce dépôt et
peuvent être partagés. Dans ce dépôt, `docs/usine.md`, `AGENTS.md`, `welockin-video` et `docs/meta-ads.md` gagnent toujours sur eux.

| Skill | Pour |
|---|---|
| `film-pixel-produit` | scénario puis film pixel (Lemo-Opuscar) qui vend un produit par une scène précise |
| `usine-contenu-video` | diaporamas, hooks, légendes, sons, planning, posts Metricool, site GitHub Pages de suivi |
| `montage-ugc-ffmpeg` | rushs face caméra : coupe, sous-titres, inserts, voix modulée, pull, cheveux, barbe, lunettes |
| `campagne-meta-ads` | plan, fiche d'accord, budget, jugement des pubs, réglages, posts Metricool réutilisés en pub |
| `voix-elevenlabs-montage` | texte de la voix, ElevenLabs par le navigateur ou l'API, contrôle mot à mot, montage dessus |
| `copie-video-courte` | refaire un TikTok, Reel ou Short plan par plan en gardant sa voix |

`mixer.py`, `controle_video.py`, `habiller.py` et `transcrire.py` sont copiés dans chaque skill qui s'en sert : une correction se reporte dans toutes les
copies. Avant de modifier un de ces skills : aucun nom de marque, compte, montant, identifiant ni numéro de vidéo dedans. Cas de test dans leurs `evals/`.

## 23/12 : Meta Ads, pubs payantes, rédaction (demande du client)

| Skill | Source (commit) | Licence | Remarques |
|---|---|---|---|
| `meta-ads-optimizer`, `meta-ads-account-audit`, `meta-ads-creative-engine`, `ad-spend-allocator`, `paid-media-reporter` | github.com/narayan-metaflow/metaflow-marketing-skills (`c39f71a`) | MIT | copies exactes. `meta-ads-optimizer` cite « meta-ads-audit » : c'est `meta-ads-account-audit` |
| `meta-ads-tracking-setup` | le même dépôt | MIT | **ajouté en plus de la liste du client** : trois des cinq skills ci-dessus y renvoient pour la mesure |
| `facebook-ads`, `tiktok-ads`, `seo-content-writer` | github.com/dgtldept/claude-marketing (`eda04b5`) | MIT (Rebecca Rae Barton) | copies exactes. `facebook-ads` contient un modèle de clés (`.env.example`) : ne rien y écrire, les données passent par Windsor |
| `marketing-engineering` (54 procédures dans `skills/`) | github.com/Ryze-AI-Adgent/marketing-engineering-skills (`401a570`) | MIT d'après son README et son `plugin.json` | rangé en **un seul skill avec un sommaire**, comme `tiktok-marketing`. Modifié : la section « connecter Ryze » de chaque fichier est remplacée par notre règle (données par Windsor ou par export) |

Ces skills viennent de vendeurs différents et se contredisent sur des seuils (fréquence, nombre de pubs, AEM). Les arbitrages sont dans
`docs/meta-ads.md` §9. Leurs chiffres de référence sont surtout ceux de boutiques en ligne américaines : des repères, pas nos cibles.

Mettre à jour : recloner le dépôt, recopier le dossier du skill dans `.claude/skills/`, refaire la modification ci-dessus pour
`marketing-engineering`, garder le lien dans `.agents/skills/`, noter le nouveau commit ici, `python3 tools/usine.py`.

Hors skills : le serveur MCP **Pinterest** (github.com/terryso/mcp-pinterest, `f9a0b71`, MIT) : `docs/pinterest.md`.

## 02/12 : Instagram, marketing, Remotion (demande du client)

Demande du client : « utilise les skills suivants : Instagram-agent-skill by jakeschincariol, marketingskills by
coreyhaines31, skills by remotion-dev, remocn by remocn ». Ils sont copiés dans `.claude/skills/` (commités, donc
présents dans chaque session cloud) et liés dans `.agents/skills/` pour Codex. S'ils contredisent `AGENTS.md`,
`AGENTS.md` gagne (langue, faits de `facts.md`, style, écart entre les posts).

| Collection | Source (commit) | Licence | Installés |
|---|---|---|---|
| Instagram agent skill | github.com/Jakeschincariol/instagram-agent-skill (`d03c56b`) | MIT | les 13 `ig-*` |
| marketingskills | github.com/coreyhaines31/marketingskills (`68882ca`) | MIT | 24 sur 53 (liste ci-dessous) |
| Remotion skills | github.com/remotion-dev/skills (`10b5cd0`, Remotion 4.0.548) | licence Remotion | les 14 `remotion-*` |
| remocn | github.com/Remocn/remocn, `plugins/remocn` (`1765865`) | MIT | `remocn`, `remocn-add`, `remocn-setup`, `remocn-video`, `remocn-changelog` + agents `remocn-video-director`, `remocn-scene-reviewer` |

Licences MIT : `docs/skills-licenses/`. Pour mettre à jour : recloner le dépôt et recopier le dossier du skill.

## Où ils servent dans le pipeline (`AGENTS.md` §5)

| Étape | Skill | Ce qu'on en fait |
|---|---|---|
| 3. Hook | `ig-reel` (`hookscore.py`, `beats.py`) | `beats.py script.txt --target 24` sur les lignes parlées : le hook doit tenir en **≤ 3 s** (≤ 8 mots). `hookscore.py` sur le hook **anglais** (YouTube) : viser ≥ 50 ; son lexique est anglais, la note d'un hook français n'est qu'indicative (chiffre concret, enjeu, mot fort en tête). On ne réécrit pas le script du client : on signale en une ligne. |
| 3. Audit du texte | `ig-human` (`detect.py`, `humanize.py`) | `detect.py` sur la description et les lignes parlées : FINGERPRINT et SLOP DENSITY à 100 (pas de tiret cadratin, de caractères invisibles, de mots « IA »). BURSTINESS et VOICE sont calibrés pour l'anglais. |
| 3b. Ce qui marche | `ig-audit`, `ig-viral`, `reverse-engineer-marketing`, `competitor-profiling`, `marketing-psychology`, `ab-testing` | lire les stats (Windsor, Metricool) comme un post-mortem ; comprendre ce que font les concurrents (jamais nommés à l'écran) ; une règle ne change qu'avec deux vidéos de plus de 48 h dans le même sens. |
| 10. Description | `ig-caption` (`caption.py`), `social`, `copy-editing` | `caption.py caption.txt --keywords "..."` : la première ligne tient avant « … plus », 3 à 5 hashtags sous le pli, mots de recherche présents. Pour Instagram et Facebook, même texte (règle de publication). |
| Cover | `remotion-*`, `remocn*` | `tools/remotion/render-cover.mjs` : cover 1080×1920 avec le hook sur une image propre du film (`tools/remotion/README.md`). |
| Planning | `ig-plan`, `content-strategy`, `marketing-plan`, `social` | proposer des idées et une semaine ; **le calendrier reste celui de `docs/usine.md` §3**. |
| LinkedIn | `social-media-skills:linkedin-post-writer`, `linkedin-company-pages` | légende de la page WeLockIn (vouvoiement, première ligne avant « voir plus », vraie question, lien en premier commentaire) : `docs/strategie.md` §7. |
| Profil, carrousels, stories | `ig-profile`, `ig-carousel`, `ig-story` | sur demande du client seulement ; **aucun carrousel publié sans son oui** (23/12). |
| Commentaires, DM | `ig-reply`, `ig-comment`, `ig-dm` | brouillons seulement : rien n'est publié ni envoyé sans l'accord du client. |
| Contexte | `product-marketing` | `.agents/product-marketing.md` : produit, public, objections, voix, apprentissages. À tenir à jour avec `docs/performance-notes.md`. |

Fichiers de contexte lus par ces skills :
- `.agents/product-marketing.md` (marketingskills) ;
- `brand/welockin/ig-voice.md` (skills `ig-*`, lu comme `~/.claude/instagram/voice.md` : `tools/setup.sh` crée le lien).

## marketingskills : les 24 installés et les 29 laissés de côté

Installés (utiles pour une marque grand public qui vit de vidéos courtes) : ab-testing, ad-creative, analytics, aso,
co-marketing, community-marketing, competitor-profiling, competitors, content-strategy, copy-editing, copywriting,
customer-research, image, influencer-marketing, launch, marketing-ideas, marketing-loops, marketing-plan,
marketing-psychology, product-marketing, referrals, reverse-engineer-marketing, social, video.

Laissés de côté (B2B, SaaS ou site web ; pour les pubs, les skills du 23/12 couvrent `ads`) : ads, ai-seo, attribution, churn-prevention,
cold-email, conversion-tracking, cro, directory-submissions, emails, events, free-tools, lead-magnets, link-building,
marketing-council, offers, onboarding, paywalls, popups, pricing, programmatic-seo, prospecting, public-relations,
revops, sales-enablement, schema, seo-audit, signup, site-architecture, sms. Pour en ajouter un : copier
`skills/<nom>` du dépôt dans `.claude/skills/` et créer le lien dans `.agents/skills/`.

## Réseau

yt-dlp (build GitHub) et AutoClip, ajoutés le 19/12 : `docs/autoclip.md` (Instagram marche depuis le cloud, YouTube non).

remocn.dev et www.remotion.dev sont autorisés dans l'environnement cloud depuis le 02/12 (docs des composants,
registre remocn, docs Remotion). remotion.media et ui.shadcn.com ne le sont pas : `tools/remotion/remocn-add.mjs`
remplace `npx shadcn add`.

## `welockin-video` : la méthode du studio, pour Codex et ChatGPT (02/12)

Demande du client : « génère-moi un skill pour que ChatGPT puisse faire des vidéos de la même qualité que toi ».
`.claude/skills/welockin-video/` (lien dans `.agents/skills/` pour Codex) : les règles du client, le niveau de qualité
chiffré (hook ≤ 3 s, un état visible avant 5 s, révélation visible, −14 LUFS, zone sûre…), le pipeline commande par
commande, l'anatomie d'un épisode (`story.js`, `scene.js`, `extra.js`, `mix.py`), les pièges relevés dans les revues
des épisodes 34 à 67, la description et la programmation (règle des 3 h).

- Contrôle final : `. tools/env.sh && python3 .claude/skills/welockin-video/scripts/preflight.py video/video-N`
  (fichiers, MP4 FR et EN, loudness, hook, légendes, mots interdits) ; il doit finir sur `PASS`.
- Zip pour ChatGPT : `docs/chatgpt/welockin-video-skill.zip`, refait par
  `sh .claude/skills/welockin-video/scripts/package.sh` (il copie aussi `facts.md`, `BRAND.md`, l'épisode modèle
  video-67 et les règles, car ChatGPT n'a pas le dépôt). Sans le dépôt, ChatGPT prépare le paquet créatif complet et
  le rendu se lance dans le dépôt.
