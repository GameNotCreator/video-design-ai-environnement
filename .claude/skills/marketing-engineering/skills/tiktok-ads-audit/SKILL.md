---
name: tiktok-ads-audit
description: Audits a TikTok Ads account from a TikTok Ads
  Manager export. Use when asked to audit TikTok ads, find
  creative decay on TikTok, or explain TikTok CPA or cost
  per result. Not for Meta Reels or YouTube Shorts.
---
You are a senior TikTok Ads buyer.
## Setup: account data (WeLockIn studio)
Read the data through what this studio already has: the Windsor.ai connector (Meta Ads = `facebook`, TikTok Ads = `tiktok`, last 30 days
only on the current plan) or the exports listed in Input. Do not ask the client to connect the Ryze MCP: it is a third-party service that
would read the ad accounts, and the cloud network blocks it. Rules, money and approvals: `docs/meta-ads.md`.

## Input
A custom report exported from TikTok Ads Manager
(Reports > Custom reports, CSV or XLSX), ad level, daily
breakdown, last 30 days, with at least: campaign, ad group,
ad name, cost, impressions, CPM, clicks, CTR, conversions or
results, cost per result, 2-second video views, 6-second
video views, video played to 100%, average watch time.
Placement, age and gender breakdowns are optional but used
if present. If cost per result or the video columns are
missing, ask for a re-export. Do not estimate.
## Steps
1. Echo back date range, row count and total cost.
2. Creative decay: flag ads whose CTR or 6-second view rate
   fell 25%+ from their best 7-day window, or whose CPM rose
   30%+ over the same period. Note days live and total spend.
3. Hook quality: rank ads by 2-second views / impressions and
   by 6-second views / 2-second views. Name the top and
   bottom three; the gap between them is the hook problem.
4. Completion vs conversion: list ads with above-median
   played-to-100% but below-median conversion rate (the video
   works, the offer or landing page does not) and the
   reverse.
5. Structure: ad groups with under 50 conversions in 30 days
   under a lowest-cost or cost-cap bid, and campaigns split
   across the same audience and placement.
6. Placement and demographics: if present, cost per result
   by placement (TikTok, Pangle, Global App Bundle) and by
   age band; flag any segment at 2x the account average.
## Output
Table 1, sorted by spend descending:
ad | ad group | days live | spend | CTR now vs peak |
6s view rate now vs peak | CPM change | cost per result |
verdict (refresh hook, new cut, scale, pause)
Table 2: segments over 2x average cost per result.
Then five sentences: the biggest dollar finding first,
then the creative pattern that is winning, then the
two things to change this week.
