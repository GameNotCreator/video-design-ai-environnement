---
name: marketing-engineering
description: >
  Router for 54 step-by-step paid-media procedures (Ryze AI, MIT), Meta Ads first: account audit, creative fatigue, audience
  overlap, frequency, retargeting windows, competitor ads; plus CPA diagnostics, pacing, budget scenarios, A/B test analysis,
  UTM and naming, landing-page audit, ad copy variants, UGC ads, TikTok Ads audit. Each one has an input contract, written
  thresholds and a fixed output. Use when ad numbers must be judged the same way every time from an export or a Windsor pull,
  or when asked for one of these jobs by name. For Meta strategy and WeLockIn's rules read docs/meta-ads.md first; for a guided
  plan use meta-ads-creative-engine or meta-ads-optimizer.
---

# marketing-engineering : 54 procédures, une par fichier

Ce skill ne fait rien seul : il dit **quel fichier ouvrir**. Chaque procédure est dans `skills/<nom>/SKILL.md` (chemins relatifs
à ce dossier) et suit `SKILL-STANDARD.md` : données demandées, contrôle des totaux, seuils écrits, sortie fixe.

## Règles du studio (elles gagnent sur les fichiers)

1. Lire `docs/meta-ads.md` avant toute question Meta : décisions, argent, accord du client, créations autorisées.
2. **Lecture seule.** Une procédure recommande ; rien n'est créé, activé ni modifié dans un compte sans le oui du client.
3. Données : Windsor.ai (`facebook` pour Meta Ads, `tiktok` pour TikTok Ads, 30 derniers jours) ou l'export demandé dans « Input ».
   Une colonne manque : la demander, ne jamais l'estimer. Ne pas demander au client de connecter le MCP de Ryze.
4. « Purchase », « ROAS » et « revenue » : seulement quand le client a donné ses prix et que les paiements sont mesurés. Sinon, prendre le
   dernier maillon mesuré (essai, première session terminée, installation, clic) et le dire (`docs/meta-ads.md` §7).
5. Moins de données que le seuil du fichier : répondre « trop tôt », pas un verdict.

## Quel fichier ouvrir

| Besoin | Fichiers |
|---|---|
| **Meta** | `meta-ads-audit`, `creative-fatigue-detection`, `audience-overlap-analysis`, `frequency-cap-recommendations`, `retargeting-window-analysis`, `competitor-creative-analysis` |
| **Créations et tests** | `ad-copy-variant-generator`, `ugc-ad-producer`, `ab-test-analyzer`, `customer-message-tester`, `competitor-teardown`, `icp-research-assistant`, `content-repurposer`, `email-sequence-writer` |
| **Page d'arrivée** | `landing-page-audit`, `conversion-path-analysis` |
| **Diagnostic et suivi** | `cpa-diagnostics`, `anomaly-detection`, `pacing-monitor`, `weekly-account-summary`, `day-hour-performance-breakdown`, `geo-performance-analysis`, `device-performance-split`, `client-report-narratives` |
| **Budget et mesure** | `budget-scenario-planner`, `roas-forecasting`, `channel-mix-optimizer`, `ad-spend-allocator` (même nom qu'un autre skill : celui-ci est la version courte), `attribution-model-comparison`, `performance-benchmarking`, `utm-tracking-generator`, `campaign-naming-convention-builder`, `account-structure-review` |
| **TikTok et autres régies** | `tiktok-ads-audit`, `linkedin-ads-audit`, `reddit-ads-audit`, `microsoft-ads-search-audit` |
| **Créateurs et social** | `small-creator-finder` (avec un script), `linkedin-lead-magnet` |
| **Google Ads** | `google-ads-audit`, `search-term-mining`, `wasted-spend-finder`, `quality-score-breakdown`, `keyword-cannibalization-check`, `ad-extension-audit`, `bid-strategy-recommendations` |
| **SEO et moteurs IA** (site welock.in) | `e2e-seo-assistant`, `programmatic-seo-builder`, `programmatic-seo-playbook`, `ai-visibility-audit`, `citation-source-gap-finder`, `content-aeo-optimizer`, `brand-answer-monitoring`, `agent-storefront-builder` (boutiques seulement) |

## Source

github.com/Ryze-AI-Adgent/marketing-engineering-skills (commit `401a570`, 23/12/2026), licence MIT d'après son README et son
`plugin.json` (le dépôt n'a pas de fichier LICENSE). **Modifié ici** : la section « Setup: connect Ryze » de chaque fichier est
remplacée par la règle du studio ; le reste est l'original. Mise à jour : `docs/skills.md`.
