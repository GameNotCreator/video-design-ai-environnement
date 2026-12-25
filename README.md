# WeLockIn video studio

L'usine à contenu de [WeLockIn](https://welock.in) : des agents (Claude Code, Codex) y fabriquent des vidéos verticales, par le code et par le montage,
les publient sur 4 marques après l'accord du client, les mesurent, et préparent les pubs Meta.

- **Commencer ici : [`docs/usine.md`](docs/usine.md)** (la carte, les règles et les comptes du jour, où vit chaque donnée)
- **Tableau de bord** : https://gamenotcreator.github.io/video-design-ai-environnement/ ([comment il se met à jour](docs/dashboard.md))
- Règles et pipeline : [`AGENTS.md`](AGENTS.md) (lu par Codex ; `CLAUDE.md` l'importe pour Claude Code)
- Vidéos : [`video/`](video/), une par dossier `video-N/`, livrables dans `video-N/output/` ; catalogue : [`docs/registre.csv`](docs/registre.csv)
- Statuts : [`docs/validation.md`](docs/validation.md) · posts : [`docs/posting-log.md`](docs/posting-log.md) · stats et règles : [`docs/performance-notes.md`](docs/performance-notes.md)
- Pubs Meta : [`docs/meta-ads.md`](docs/meta-ads.md)
- Outils : [`tools/README.md`](tools/README.md) · skills : [`docs/skills.md`](docs/skills.md) · images : [`docs/pinterest.md`](docs/pinterest.md)
- Marque : [`brand/welockin/`](brand/welockin/) (faits autorisés, palette, logo)
- Assets fournis : [`assets/`](assets/) · musiques : [`assets/music/`](assets/music/) (skill `youtube-audio`)
- Playbook motion design (source) : [`docs/playbook-motion-design-fr.md`](docs/playbook-motion-design-fr.md)

Installation : `sh tools/setup.sh`, puis `. tools/env.sh` avant les outils de rendu. Contrôle des données : `python3 tools/usine.py`.

Skills installés : `lemo-opuscar` (MIT / CC BY-NC 4.0, voir `.claude/skills/lemo-opuscar/NOTICE.md`) et
[`tiktok-skills`](https://github.com/sergebulaev/tiktok-skills) (MIT) dans `.claude/skills/`, liés pour Codex dans `.agents/skills/`. Les autres, leurs
sources et licences : [`docs/skills.md`](docs/skills.md).
