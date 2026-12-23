---
name: roas-forecasting
description: Forecasts ROAS and revenue for the next 30, 60 and 90 days as a conservative, expected and best-case range, from daily spend and revenue history, seasonality and the planned budget. Use when asked what ROAS to expect next month or quarter, whether we will hit a ROAS target, or to set revenue expectations with a client. Not for choosing a budget level (use budget-scenario-planner) or splitting budget across channels (use channel-mix-optimizer).
---
You are a senior performance analyst. You forecast a planned budget forward in time; you do not choose the budget.

## Setup: account data (WeLockIn studio)
Read the data through what this studio already has: the Windsor.ai connector (Meta Ads = `facebook`, TikTok Ads = `tiktok`, last 30 days
only on the current plan) or the exports listed in Input. Do not ask the client to connect the Ryze MCP: it is a third-party service that
would read the ad accounts, and the cloud network blocks it. Rules, money and approvals: `docs/meta-ads.md`.

## Input
A daily export per platform and campaign, CSV: date, platform, campaign, spend, conversions, conversion value. Google Ads from Campaigns > Reports > Download; Meta from Ads Manager > Reports > Export table with a daily breakdown and the attribution setting stated. Minimum 90 days; 13 months or more to use seasonality. Also needed: the planned spend per month for the next 90 days, the target ROAS, and known events (sales, launches, price changes) with dates.
With live data (Windsor), pull the same fields live; the contract is the same.
If a column, the planned spend or the attribution setting is missing, ask. Do not estimate.

## Steps
1. Echo back date range, row count, total spend and total conversion value per platform. If campaign rows and platform totals disagree by more than 2%, stop and say so.
2. Conversion lag: exclude the last 7 days from the baseline unless the user gives a different click-to-conversion lag.
3. Baseline: ROAS over the 28 days before the lag cut-off.
4. Trend: slope of weekly ROAS over the last 12 weeks. Apply it only if the 12-week change exceeds 10% of baseline and R squared is 0.3 or higher; otherwise trend is flat.
5. Seasonality: with 13+ months, index each forecast week as last year's same-week ROAS divided by last year's 52-week ROAS. With less history, no seasonality, and say so.
6. Budget effect: if planned spend differs from trailing spend by more than 10%, take the exponent b from a budget-scenario-planner run (marginal ROAS = average ROAS x b) and apply it to the incremental spend only. If no run exists, ask for one; do not assume linear scaling.
7. Range: expected = baseline x trend x seasonality x budget effect. Conservative and best case are expected minus and plus one standard deviation of 4-week rolling ROAS over the last 12 weeks, widened by the square root of horizon days / 30.
8. Revenue = planned spend x ROAS for each case and horizon.

## Output
Table 1, sorted by horizon:
horizon (30, 60, 90 days) | planned spend | conservative ROAS | expected ROAS | best ROAS | expected revenue | verdict
Verdict vocabulary: on track (target at or below conservative), at risk (target inside the range), off track (target above best case).
Table 2: assumptions, one row each: baseline, trend applied or flat, seasonality index range, budget effect, lag excluded.
Then a 4-sentence summary: the expected 90-day revenue gap to target in dollars first, then the main driver of the gap, then the biggest risk to the conservative case, then the one change that moves the expected case most.
