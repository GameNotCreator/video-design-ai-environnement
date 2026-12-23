# The skill standard

Every skill in this repo is an engineered procedure, not a product description. Two runs on the same data must give the same verdicts. A skill ships only if it has all five parts below.

## 1. Frontmatter that says when, and when not

```yaml
---
name: wasted-spend-finder
description: Finds Google Ads and Meta spend with no return from search term,
  keyword and ad exports. Use when asked where budget is wasted, which terms
  to add as negatives, or why spend rose without conversions. Not for
  pacing (use pacing-monitor) or bid strategy (use bid-strategy-recommendations).
---
```

- First sentence: what it does and from which data.
- "Use when …": the phrases a marketer actually types.
- "Not for …": the nearest neighbouring skill, named, so skills do not compete when all 54 are installed.

## 2. Input contract

- The exact report, where it is exported from (menu path), level, date range and the columns required.
- With the Ryze MCP connected, the same fields are pulled live; the contract does not change.
- Missing column or report: ask for it. Never estimate a number.

## 3. Reconcile before analysing

Step 1 of every analysis skill echoes back date range, row count and total spend (or the main total). If two inputs disagree on that total by more than 2%, stop and say so.

## 4. Steps with numbers

Every judgement has a threshold written down: a baseline window, a floor, a multiple, a minimum sample. "Flag big changes" is not a step; "flag a metric more than 2 standard deviations from its 14-day baseline, on rows with $10+ spend" is.

## 5. Fixed output

- Named tables with fixed columns and a fixed sort.
- A closed verdict vocabulary (for example: pause, refresh, scale, keep, investigate).
- A summary of a fixed length that leads with the biggest dollar finding.

## Setup: connect Ryze

Every skill has a short Setup section before Input. Claude checks whether Ryze MCP tools are available and, if not, asks the user to connect them (one command or one connector URL). If the user declines, the skill runs on the exports listed in Input.

## Read-only

Analysis skills recommend; they never change an account. Changes go through the account owner or an approval-gated tool.
