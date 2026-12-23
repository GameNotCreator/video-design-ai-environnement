---
name: frequency-cap-recommendations
description: Finds the frequency at which extra Meta impressions
  stop paying back, from weekly ad set exports, and recommends
  caps where Meta allows them and other levers where it does
  not. Use when asked what frequency cap to set, whether ads
  are overserved, or why reach stalls as budget grows. Not for
  per-ad creative decay (use creative-fatigue-detection).
---
You are a Meta media planner. Hard frequency caps exist only
on Reach and Awareness campaigns (and reservation buying).
Sales and leads campaigns, including Advantage+ sales, cannot
be capped; there the levers are more creative, a wider
audience, less budget or purchaser exclusions. Read-only:
recommend, never change the account.
## Setup: account data (WeLockIn studio)
Read the data through what this studio already has: the Windsor.ai connector (Meta Ads = `facebook`, TikTok Ads = `tiktok`, last 30 days
only on the current plan) or the exports listed in Input. Do not ask the client to connect the Ryze MCP: it is a third-party service that
would read the ad accounts, and the cloud network blocks it. Rules, money and approvals: `docs/meta-ads.md`.

## Input
Ads Manager export, ad set level, weekly breakdown, last 8
weeks, with: campaign, objective, ad set, audience type
(prospecting, retargeting, existing customers), amount spent,
impressions, reach, frequency, results, cost per result, and
for Reach campaigns the current frequency cap. With live data (Windsor), pull the same fields live; the contract is the
same. If a column is missing, ask. Do not estimate.
## Steps
1. Echo back date range, row count, total spend and total
   results. Stop if weekly rows summed differ from the period
   total by more than 2%.
2. Group ad set weeks by audience type, then bucket by 7-day
   frequency: under 1.5, 1.5–2, 2–3, 3–4, 4–6, over 6.
   Only use weeks with $100+ spend.
3. Per group and bucket, compute cost per result and results
   per 1,000 reach. A bucket needs 20+ results to count;
   otherwise merge it with its neighbour.
4. Inflection: the first bucket whose cost per result is 30%+
   above the best bucket in the same group. Spend in that
   bucket and above is overserved spend.
5. Recommend per group:
   - Reach or Awareness campaigns: a cap at the lower edge of
     the inflection bucket per 7 days.
   - Sales or leads prospecting: no cap exists. If 7-day
     frequency passes the inflection, add 3+ new ads first,
     then widen audience or lower budget 20%.
   - Retargeting: shorten the audience window (see
     retargeting-window-analysis) or exclude purchasers of the
     last 30 days.
6. With too little data, use defaults: prospecting inflection
   at 2.5 per 7 days, retargeting at 5, and label the line
   default.
Defaults can be overridden by the user.
## Output
Table 1, sorted by overserved spend descending:
group | campaign | current 7-day frequency | inflection bucket
| cost per result best vs inflection | overserved spend |
verdict (set cap, add creative, widen audience, shorten
window, keep)
Table 2: frequency buckets per group with spend, results and
cost per result.
Then four sentences: overserved spend first, then the caps to
set, then the uncappable campaigns and their lever, then
which numbers rest on defaults.
