#!/usr/bin/env python3
"""Check the client's rules: at least 3 h between two posts on the same account (AGENTS.md §8, 02/12), and at most
3 posts a day on TikTok, Facebook and Instagram (docs/strategie.md §0b, 09/12).

Input: one or more JSON files saved from Metricool `getScheduledPosts` (blogId 8360223, Europe/Zurich),
one brand per run (blogIds: docs/usine.md §4), either the raw `{"data": [...]}` or a tool-result wrapper that contains it. Drafts are ignored.

    python3 tools/check_spacing.py sched1.json sched2.json [--hours 3] [--per-day 3] [--per-day-weekend 4] [--from 2026-12-02T13:00]

Since 23/12 each brand posts 3 times a day, 8 h apart (docs/usine.md §3): check one brand per run with --hours 8 --per-day 3.

Prints every non-draft post per network and each pair closer than the limit. Exit 1 if a pair is too
close and its later post is still to come (after --from, default now in Europe/Zurich): that one must
be moved or drafted before it goes out. Pairs where both posts are already published only get listed.
Also exit 1 if a day (Europe/Zurich, 00:00-23:59) still to come has more than --per-day posts on TikTok, Facebook or
Instagram (published posts of that day count), and if a photo or carousel post is still to come: the client allows none
without his yes (23/12, docs/usine.md §3); --photo-ok <id> for one he accepted.
"""
import argparse
import json
import re
import sys
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo


def load_posts(path):
    text = open(path, encoding="utf-8").read()
    try:
        doc = json.loads(text)
    except json.JSONDecodeError:
        m = re.search(r'\{"data":\s*\[.*\]\}', text, re.S)
        if not m:
            sys.exit(f"{path}: no Metricool JSON found")
        doc = json.loads(m.group(0))
    while isinstance(doc, list) and doc and isinstance(doc[0], dict) and "text" in doc[0] and "data" not in doc[0]:
        doc = json.loads(doc[0]["text"])  # MCP tool-result wrapper
    if isinstance(doc, dict) and isinstance(doc.get("data"), list):
        return doc["data"]
    sys.exit(f"{path}: unexpected format")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("files", nargs="+")
    ap.add_argument("--hours", type=float, default=3.0)
    ap.add_argument("--per-day", type=int, default=3, help="max posts a day on tiktok, facebook, instagram (09/12)")
    ap.add_argument("--per-day-weekend", type=int, help="max posts on Saturday and Sunday (20/12); default: --per-day")
    ap.add_argument("--from", dest="start", help="ISO local time (Europe/Zurich); default: now")
    ap.add_argument("--photo-ok", nargs="*", default=[], help="ids of photo or carousel posts the client said yes to")
    a = ap.parse_args()
    weekend_cap = a.per_day if a.per_day_weekend is None else a.per_day_weekend
    tz = ZoneInfo("Europe/Zurich")
    now = datetime.fromisoformat(a.start).replace(tzinfo=tz) if a.start else datetime.now(tz)
    limit = timedelta(hours=a.hours)

    seen, per_net, photos = set(), {}, []
    for f in a.files:
        for p in load_posts(f):
            if p.get("draft") or p["id"] in seen:
                continue
            seen.add(p["id"])
            when = datetime.fromisoformat(p["publicationDate"]["dateTime"]).replace(tzinfo=tz)
            label = (p.get("text") or "").split("\n")[0][:60]
            is_photo = any(re.search(r"\.(png|jpe?g|webp|gif)(\?|$)", m or "", re.I) for m in p.get("media") or [])
            if is_photo and when > now and str(p["id"]) not in a.photo_ok:
                photos.append(f"{when:%d/%m %H:%M} {'+'.join(x['network'] for x in p.get('providers', []))} {p['id']}  {label}")
            for prov in p.get("providers", []):
                if prov.get("status") == "ERROR":
                    print(f"not published (ERROR), not counted: {prov['network']} {when:%d/%m %H:%M} {p['id']}  {label}")
                    continue
                per_net.setdefault(prov["network"], []).append((when, p["id"], prov.get("status", "?"), label))

    bad_future = 0
    for net, posts in sorted(per_net.items()):
        posts.sort()
        print(f"== {net}: {len(posts)} posts")
        for i, (when, pid, status, label) in enumerate(posts):
            gap = "" if i == 0 else f"+{(when - posts[i - 1][0]).total_seconds() / 3600:.1f} h"
            flag = ""
            if i and when - posts[i - 1][0] < limit:
                future = when > now
                bad_future += future
                flag = "  <-- TOO CLOSE" + (" (to fix)" if future else " (already out)")
            print(f"  {when:%d/%m %H:%M}  {gap:>8}  {status:<9} {pid}  {label}{flag}")
    print(f"\n{bad_future} upcoming post(s) closer than {a.hours:g} h to the previous one on the same network.")
    bad_days = 0
    for net in ("tiktok", "facebook", "instagram"):
        days = {}
        for when, pid, status, label in per_net.get(net, []):
            days.setdefault(when.date(), []).append(when)
        for day, whens in sorted(days.items()):
            cap = weekend_cap if day.weekday() >= 5 else a.per_day
            if len(whens) > cap and max(whens) > now:
                bad_days += 1
                print(f"  {net} {day:%d/%m}: {len(whens)} posts ({', '.join(f'{w:%H:%M}' for w in sorted(whens))})  <-- MORE THAN {cap} A DAY (to fix)")
    print(f"{bad_days} upcoming day(s) over {a.per_day} posts ({weekend_cap} on Saturday and Sunday) on TikTok, Facebook or Instagram.")
    for line in photos:
        print(f"  {line}  <-- PHOTO OR CAROUSEL (to draft: the client allows none without his yes, 23/12)")
    print(f"{len(photos)} upcoming photo or carousel post(s) without the client's yes.")
    return 1 if bad_future or bad_days or photos else 0


if __name__ == "__main__":
    sys.exit(main())
