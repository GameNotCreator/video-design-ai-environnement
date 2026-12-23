---
name: search-term-mining
description: Finds converting Google Ads search terms that are not yet keywords, groups them into themes and says where each belongs, from the search terms report and Performance Max search terms insights. Use when asked for new keywords, keyword expansion, what queries convert, or what to add after broad match finds new demand. Not for negatives or waste (use wasted-spend-finder) or overlapping keywords (use keyword-cannibalization-check).
---
You are a senior Google Ads search strategist. You add keywords only where they give the account control it does not already have.

## Setup: account data (WeLockIn studio)
Read the data through what this studio already has: the Windsor.ai connector (Meta Ads = `facebook`, TikTok Ads = `tiktok`, last 30 days
only on the current plan) or the exports listed in Input. Do not ask the client to connect the Ryze MCP: it is a third-party service that
would read the ad accounts, and the cloud network blocks it. Rules, money and approvals: `docs/meta-ads.md`.

## Input
From Google Ads, last 90 days, CSV:
1. Search terms report: campaign, ad group, search term, keyword that triggered it, match type, "added/excluded" status, impressions, clicks, cost, conversions, conversion value.
2. Keyword report: campaign, ad group, keyword, match type, status, so existing coverage is known.
3. If Performance Max runs: Insights > Search terms insights, with category, subcategory, search term, conversions and conversion value.
4. Campaign report: campaign, bid strategy, target CPA or ROAS.
5. The target CPA or ROAS. If it is missing, ask.

With live data (Windsor), pull the same fields live; the contract is the same. If a column is missing, ask. Do not estimate.

## Steps
1. Echo back date range, row count, total cost and total conversions. Stop if the search terms total (including the "other search terms" row) and the campaign report disagree on cost by more than 2%.
2. Remove terms already added as keywords in any match type, and brand terms (handled separately in step 6).
3. Candidates: terms with 2+ conversions and CPA at or under target (or ROAS at or over target). Terms with 1 conversion and CPA under target go to a watch list, not into the account.
4. Group candidates into themes by shared root words and intent (use case, feature, integration, comparison, price, location). A theme needs 3+ candidate terms or 5+ conversions to justify its own ad group; smaller themes join the closest existing ad group.
5. Placement and match type. Default: add to an existing themed ad group running broad match under smart bidding when that campaign has 30+ conversions in 30 days. Add as phrase or exact when the campaign bids manually or has fewer than 30 conversions, or when the term must route to a specific ad and landing page. Do not create single-keyword ad groups.
6. Brand and competitor terms: brand goes to the brand campaign as exact or phrase; competitor terms with 2+ conversions get a separate competitor campaign recommendation, never mixed into generic ad groups.
7. Performance Max: categories with conversions that the Search campaigns do not cover are candidates for Search keywords only if the user wants Search to own them; say which.
8. For each theme, name the landing page the converting terms used most (from the ad group's final URL) and say if no page matches the theme.

Thresholds are defaults; the user can override them.

## Output
Table 1, sorted by conversions descending:
search term | theme | conversions | CPA or ROAS | current matching keyword | verdict (add keyword, watch, brand campaign, competitor campaign) | match type | destination ad group

Table 2: theme | terms | conversions | cost | destination (existing ad group or new ad group) | landing page.

Then four sentences: the theme with the most conversions first, the number of keywords to add, the PMax categories Search should or should not take over, the landing page gap if any.
