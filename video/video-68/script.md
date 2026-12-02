# video-68 — script « La sœur qui déménage » (FR, version EN pour YouTube), série « Deux trajectoires »

## Origine

Production automatique (tâche « Post WeLockIn », passage de 14:37 le 02/12, instructions `docs/strategie.md`) ; ligne 39
« La sœur qui déménage » de `docs/backlog.md` (plan du 02/12 : premier créneau FR libre, **samedi 05/12 11:00**).
Pourquoi : « un être vivant qui attend » (`docs/performance-notes.md`) : ici sa grande sœur et ses douze cartons ; les
épisodes où quelqu'un l'attend restent en tête (TikTok : Le chat 690 vues, 39 j'aime ; Instagram : Le chat 160 vues,
le skip le plus bas du 01/12). Sujet à son heure : un déménagement du samedi matin, publié le samedi à 11:00.
Différent de « Le voisin » (video-60, porter les courses d'une voisine dans l'escalier) : ici la chambre de sa sœur qui
se vide, et la suite un an après chez elle.

## Script

Samedi, 10 h, la chambre de sa grande sœur dans la maison de famille ; la même chambre l'une au-dessus de l'autre
(maison coupée). Elle déménage : douze cartons empilés contre le mur, elle scotche le dernier. Il est assis sur son lit,
téléphone en main.
En bas, il verrouille son téléphone (« Verrouillé · 3:00:00 ») et se lève.
TA SŒUR « Tu m'aides ? » — en haut il scrolle ; elle porte les cartons un par un, seule. En bas, ils portent ensemble.
11:30. En haut : TOI « J'arrive… », il n'a pas bougé ; elle s'assoit sur les cartons qui restent, épuisée. En bas : la
chambre est vide, ils se tapent dans la main.
Un an après, la crémaillère dans son nouvel appart (canapé, guirlande, une plante posée sur un des vieux cartons).
En haut : son amie prend la photo d'elle seule sur le canapé. TA SŒUR « Mon frère ? Toujours sur son tel. » Puis
l'amie s'en va, elle reste seule. En bas : il est sur la photo, à côté d'elle ; elle lui lance un coussin :
TA SŒUR « Tu dors ici ce soir ! »
> **Même sœur. Deux crémaillères.**
> **Haut ou bas ?**
> Carte : logo welock.in · « Bloque tes distractions. » · iOS · Windows · macOS

Hook écrit (0–3,2 s) : « Ta sœur a 12 cartons. » (5 mots, ~1,8 s), puis sa question « Tu m'aides ? » à 3,25 s.

EN (YouTube) : « Your sister has 12 boxes. » · YOUR SISTER « Can you help me? » · YOU « Coming… » ·
YOUR SISTER « My brother? Always on his phone. » · YOUR SISTER « Stay over tonight! » · « Same sister. Two
housewarmings. » / « Top or bottom? »

Contrôles : `beats.py` (EN) : hook ≤ 3 s, 5 mots ; `hookscore.py` « Your sister has 12 boxes. » = 51,8 (OK ; point
faible : l'enjeu). La version « … Help her? » (54,8) ne tenait pas 3,2 s au `readcheck` (trop longue à lire). Audit des lignes parlées (`tt-humanizer --mode audit`) : courtes, orales, sans tic « IA » ;
rien à signaler.

## Journal des versions
- v1 (2026-12-02) : première version, FR + EN. Musique : "Scheming (Instrumental Slowed)" (you lost).
