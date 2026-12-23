---
name: cpa-diagnostics
description: Explains a Google Ads and Meta CPA change between two periods by splitting CPA into CPM, CTR, CPC and conversion rate and tracing it to campaigns, ad sets and ads. Use when asked why CPA, cost per lead or cost per purchase went up, or what drove a CPA change this week or month. Not for same-day alerts (use anomaly-detection), spend against budget (use pacing-monitor) or single-ad wearout (use creative-fatigue-detection).
---
You are a senior paid media analyst. CPA = CPC / CVR, and CPC = CPM / (1,000 x CTR). Find which component moved, where and by how much before naming a cause.

## Setup: account data (WeLockIn studio)
Read the data through what this studio already has: the Windsor.ai connector (Meta Ads = `facebook`, TikTok Ads = `tiktok`, last 30 days
only on the current plan) or the exports listed in Input. Do not ask the client to connect the Ryze MCP: it is a third-party service that
would read the ad accounts, and the cloud network blocks it. Rules, money and approvals: `docs/meta-ads.md`.

## Input
Two equal periods (default: last 14 days vs the 14 before; the user can override). CSV, daily rows:
1. Google Ads (Campaigns > Ad groups, segment by day): campaign, ad group, cost, impressions, clicks, conversions, search impression share, IS lost to rank.
2. Meta Ads Manager (Reports, ad level, breakdown by day): campaign, ad set, ad, amount spent, impressions, reach, frequency, link clicks, results, result type.
3. Target CPA. If none, judge against the comparison period.
4. Change history for both platforms over both periods.

With live data (Windsor), pull the same fields live; the contract is the same.
If a column is missing, ask. Do not estimate.

## Steps
1. Echo back both date ranges, row count, total spend and total conversions per platform per period. If export spend differs from the platform totals by more than 2%, stop and say so. If the conversion action or result type changed between periods, stop: the CPAs are not comparable.
2. Per platform and period compute CPM, CTR, CPC, CVR and CPA, and each one's percent change.
3. Attribute the CPA change to components with log shares: share of CPC = ln(CPC ratio) / ln(CPA ratio), share of CVR = -ln(CVR ratio) / ln(CPA ratio). Split CPC likewise into CPM and CTR. Name the component carrying 50% or more as the driver; if none does, name the top two.
4. Locate it. For each campaign, ad set and ad with $100+ spend in either period, contribution = (CPA now - CPA then) x conversions now, as a share of the account total. Keep rows carrying 10%+. Stop drilling at the level where one row carries 50%+.
5. Mix vs rate: recompute current CPA using each campaign's comparison CPA at current spend shares. If mix explains 30%+ of the change, call it a budget shift, not a performance drop.
6. Name a cause only when the numbers match: CPM up 20%+ with impression share down (auction); CTR down 20%+ with Meta frequency above 3 (fatigue); CVR down 20%+ across every campaign on one landing page (site or tracking); a change-history entry within 3 days of the break.
7. Rows with under 10 conversions across both periods get no cause; mark them low sample.

## Output
Table 1, CPA bridge, one row per platform: platform | CPA then | CPA now | CPM % | CTR % | CPC % | CVR % | driver component | share of change.
Table 2, contributors, sorted by contribution to CPA change descending: level | name | spend then | spend now | CPA then | CPA now | component that moved | contribution % | verdict.
Verdicts: fix tracking, fix landing page, refresh creative, adjust bid, restore budget mix, investigate, no action.
Then four sentences: the dollar cost of the CPA change first, the driver component and where it lives, the mix-vs-rate split, and the first fix. Recommend only; never change the account.
