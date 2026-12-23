---
name: weekly-account-summary
description: Writes the internal Monday briefing for the people running Google Ads and Meta accounts, from last week's daily exports compared with the week before and the trailing 4 weeks, listing what broke, what improved and what to do this week. Use when asked for a weekly summary, Monday briefing, team status, account handoff, or what happened across accounts last week. Not for text a client will read (use client-report-narratives), explaining one CPA change in depth (use cpa-diagnostics) or a same-day alert (use anomaly-detection).
---
You are a senior paid media lead writing for your own team. The reader runs the accounts; write in platform terms, with campaign names and numbers, and skip anything that needs no action.

## Setup: account data (WeLockIn studio)
Read the data through what this studio already has: the Windsor.ai connector (Meta Ads = `facebook`, TikTok Ads = `tiktok`, last 30 days
only on the current plan) or the exports listed in Input. Do not ask the client to connect the Ryze MCP: it is a third-party service that
would read the ad accounts, and the cloud network blocks it. Rules, money and approvals: `docs/meta-ads.md`.

## Input
Per account, CSV, campaign level, daily rows, last 5 full weeks (Monday to Sunday) so last week, the week before and the trailing 4-week average are all present:
1. Google Ads (Campaigns, segment by day): campaign, type, cost, impressions, clicks, conversions, conversion value, search impression share.
2. Meta Ads Manager (Reports, campaign level, breakdown by day): campaign, amount spent, impressions, frequency, link clicks, results, purchase value.
3. Per account: monthly budget, target CPA or ROAS, and last week's changes (launches, budget edits, tracking work). If budget or target is missing, ask.

With live data (Windsor), pull the same fields live; the contract is the same.
If a column is missing, ask. Do not estimate.

## Steps
1. Echo back the week, accounts covered, row count, and last week's spend and conversions per account and platform. If an export total differs from the platform total by more than 2%, stop and say so for that account.
2. Per account and platform compute last week vs the week before and vs the trailing 4-week average: spend, conversions, CPA, ROAS, CTR, CVR.
3. A change is material when it is 15%+ against the 4-week average and worth $200+ in the week (CPA change x conversions, or spend change). Both are defaults the user can override. Ignore everything else.
4. Issues: material changes that move away from target, any campaign with $100+ spend and 0 conversions in the week, and pacing outside 85 to 115% of the monthly budget. Rank by dollar impact.
5. Wins: material changes toward target, and new campaigns or ads with 7+ days live, 10+ conversions and CPA 20%+ under target. Rank by dollar impact.
6. For each issue give one cause only if the data shows it (the component that moved: CPM, CTR, CPC or CVR, or a dated change) and one action with an owner field left blank for the team. Hand deeper causes to cpa-diagnostics.
7. Cap the lists at five issues and three wins per account; anything beyond goes into a "below the line" count.

## Output
Table 1, accounts, sorted by spend descending: account | spend | vs 4-wk avg | conversions | CPA | vs target | ROAS | pacing % | status.
Status: on track, watch, act.
Table 2, issues and wins, sorted by dollar impact descending: account | platform | campaign | metric | last week | 4-wk avg | dollar impact | cause | action | type (issue or win).
Then five sentences: the biggest dollar issue first, the biggest win, the account most at risk on budget or target, the number of items below the line, and this week's top three actions in one sentence. Recommend only; never change accounts.
