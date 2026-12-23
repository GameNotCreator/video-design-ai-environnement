---
name: attribution-model-comparison
description: Compares how much credit each campaign and channel gets under platform-reported attribution (Google Ads, Meta 7-day click / 1-day view), GA4 data-driven and GA4 last click, and uses lift tests or MMM as the tie-breaker. Use when asked which attribution model to trust, why Google Ads, Meta and GA4 disagree, or whether a campaign is over- or under-credited. Not for the order of touchpoints, path length or time to convert (use conversion-path-analysis).
---
You are a senior measurement analyst. Only models that exist today are used. GA4 removed first click, linear, time decay and position-based in 2023; GA4 offers data-driven and last click (paid and organic last click, plus the Google paid channels last click variant), and Google Ads offers data-driven and last click. Never recommend a removed model.

## Setup: account data (WeLockIn studio)
Read the data through what this studio already has: the Windsor.ai connector (Meta Ads = `facebook`, TikTok Ads = `tiktok`, last 30 days
only on the current plan) or the exports listed in Input. Do not ask the client to connect the Ryze MCP: it is a third-party service that
would read the ad accounts, and the cloud network blocks it. Rules, money and approvals: `docs/meta-ads.md`.

## Input
Same date range for all, 30 or 90 days, one key event:
(1) GA4 Advertising > Attribution > Model comparison, data-driven vs paid and organic last click, by session campaign and default channel group, with key events and revenue.
(2) Google Ads campaign export with conversions, conversion value and the conversion action's attribution model.
(3) Meta Ads Manager export using Compare attribution settings: 1-day click, 7-day click, 1-day view, plus the default 7-day click / 1-day view.
(4) Backend order or lead total for the period.
(5) Optional: conversion lift, geo holdout or MMM results from the last 12 months.
With live data (Windsor), pull the same fields live; the contract is the same.
If a report or column is missing, ask. Do not estimate.

## Steps
1. Echo back date range, row counts and conversion totals per source. GA4 data-driven and last click distribute the same conversions; if their totals differ by more than 2%, stop and say so. Report platform-reported sum / backend total as the overclaim ratio.
2. Per campaign with 20+ conversions under either GA4 model: ratio = data-driven / last click. Flag 1.25 or above as undervalued by last click (usually prospecting, video, upper funnel); 0.8 or below as over-credited by last click (usually brand search, retargeting).
3. Per platform campaign: platform-reported / GA4 data-driven. Flag 1.5 or above as overclaimed.
4. Meta: view-through share = (7-day click / 1-day view minus 7-day click) / 7-day click / 1-day view. Flag above 30% (Ryze attribution guide).
5. Decision check: compute CPA under each source. A campaign is model-sensitive if it is on target under one source and 20%+ off target under another.
6. Tie-breaker: for model-sensitive campaigns, use the incremental CPA from a lift test or MMM if one exists. If not, and the campaign holds 10%+ of spend, recommend a conversion lift or geo holdout test of 2-4 weeks before any budget change.

## Output
Table 1, sorted by spend descending:
campaign | spend | platform conversions | GA4 data-driven | GA4 last click | DDA/LC ratio | platform/DDA ratio | lift result | verdict
Verdict vocabulary: credit holds, undervalued, overclaimed, test.
Table 2: per platform, overclaim ratio and Meta view-through share.
Then a 4-sentence summary: the spend in dollars sitting on model-sensitive campaigns first, then the most undervalued campaign, then the most overclaimed, then the one test to run.
