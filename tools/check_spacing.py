#!/usr/bin/env python3
"""Check the client's rules: at least 3 h between two posts on the same account (AGENTS.md §8, 02/12), and at most
3 posts a day on TikTok, Facebook and Instagram (docs/strategie.md §0b, 09/12).

Input: one or more JSON files saved from Metricool `getScheduledPosts` (blogId 8360223, Europe/Zurich),
one brand per run (blogIds: docs/usine.md §4), either the raw `{"data": [...]}` or a tool-result wrapper that contains it. Drafts are ignored.

    python3 tools/check_spacing.py sched1.json sched2.json [--hours 3] [--per-day 3] [--per-day-weekend 4] [--from 2026-12-02T13:00]

Since 24/12 (evening, docs/usine.md §3), one brand per run: Welockin2, 3 and 4 post one video a day at 10:00 (--per-day 1);
Welockin posts one video every 3 days at 10:00 (--per-day 1 --hours 60: 60 h leaves room for the first gap, 24/12 17:00 to
27/12 10:00, which the client chose). --hours measures the gap between videos only: the 18:00 slideshow has its own check below.

Prints every non-draft post per network and each pair closer than the limit. Exit 1 if a pair is too
close and its later post is still to come (after --from, default now in Europe/Zurich): that one must
be moved or drafted before it goes out. Pairs where both posts are already published only get listed.
Also exit 1 if a day (Europe/Zurich, 00:00-23:59) still to come has more than --per-day posts on TikTok, Facebook or
Instagram (published posts of that day count), and if a photo or carousel post is still to come: the client allows none
without his yes (23/12, docs/usine.md §3); --photo-ok <id> for one he accepted.

Since 24/12, 18:00 (Europe/Zurich) is kept for each brand's one slideshow of the day, made and scheduled by Codex
(docs/usine.md §3). A photo post exactly at --slideshow (default 18:00) is that slideshow: it is listed, never to draft,
and left out of the daily video cap. A video less than --slideshow-gap hours (default 3; 4 is the target) from 18:00 is
flagged: propose the move to the client, and move it only after his yes (24/12). --slideshow none turns this off.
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
    ap.add_argument("--slideshow", default="18:00", help="daily slot of the brand's one slideshow (24/12), or 'none'")
    ap.add_argument("--slideshow-gap", type=float, default=3.0, help="min hours between a video and the slideshow slot")
    a = ap.parse_args()
    weekend_cap = a.per_day if a.per_day_weekend is None else a.per_day_weekend
    tz = ZoneInfo("Europe/Zurich")
    now = datetime.fromisoformat(a.start).replace(tzinfo=tz) if a.start else datetime.now(tz)
    limit = timedelta(hours=a.hours)
    slot = None if a.slideshow.lower() == "none" else datetime.strptime(a.slideshow, "%H:%M").time()

    def from_slot(when):
        """Hours between `when` and the nearest slideshow slot (that day, the day before or the day after)."""
        days = (when.date() + timedelta(days=d) for d in (-1, 0, 1))
        return min(abs((when - datetime.combine(d, slot, tz)).total_seconds()) / 3600 for d in days)

    seen, per_net, photos, slides, near = set(), {}, [], [], []
    for f in a.files:
        for p in load_posts(f):
            if p.get("draft") or p["id"] in seen:
                continue
            seen.add(p["id"])
            when = datetime.fromisoformat(p["publicationDate"]["dateTime"]).replace(tzinfo=tz)
            label = (p.get("text") or "").split("\n")[0][:60]
            is_photo = any(re.search(r"\.(png|jpe?g|webp|gif)(\?|$)", m or "", re.I) for m in p.get("media") or [])
            nets = "+".join(x["network"] for x in p.get("providers", []))
            is_slide = is_photo and slot is not None and when.time() == slot
            if is_slide and when > now:
                slides.append(f"{when:%d/%m %H:%M} {nets} {p['id']}  {label}")
            elif is_photo and when > now and str(p["id"]) not in a.photo_ok:
                photos.append(f"{when:%d/%m %H:%M} {nets} {p['id']}  {label}")
            if slot is not None and not is_photo and when > now and from_slot(when) < 4:
                near.append((from_slot(when), f"{when:%d/%m %H:%M} {nets} {p['id']}  {label}"))
            for prov in p.get("providers", []):
                if prov.get("status") == "ERROR":
                    print(f"not published (ERROR), not counted: {prov['network']} {when:%d/%m %H:%M} {p['id']}  {label}")
                    continue
                per_net.setdefault(prov["network"], []).append((when, p["id"], prov.get("status", "?"), label, is_slide))

    bad_future = 0
    for net, posts in sorted(per_net.items()):
        posts.sort()
        print(f"== {net}: {len(posts)} posts")
        prev = None  # the last video: the 18:00 slideshow is checked against --slideshow-gap, not --hours (24/12)
        for when, pid, status, label, slide in posts:
            gap = "" if prev is None or slide else f"+{(when - prev).total_seconds() / 3600:.1f} h"
            flag = "  (slideshow)" if slide else ""
            if not slide and prev is not None and when - prev < limit:
                future = when > now
                bad_future += future
                flag = "  <-- TOO CLOSE" + (" (to fix)" if future else " (already out)")
            if not slide:
                prev = when
            print(f"  {when:%d/%m %H:%M}  {gap:>8}  {status:<9} {pid}  {label}{flag}")
    print(f"\n{bad_future} upcoming video(s) closer than {a.hours:g} h to the previous video on the same network.")
    bad_days = 0
    for net in ("tiktok", "facebook", "instagram"):
        days = {}
        for when, pid, status, label, is_slide in per_net.get(net, []):
            if not is_slide:  # the 18:00 slideshow comes on top of the day's videos (24/12)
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
    too_near = 0
    if slot is not None:
        for line in slides:
            print(f"  {line}  <-- slideshow of the day (Codex): never move or draft it")
        for hours, line in sorted(near, key=lambda x: x[1]):
            bad = hours < a.slideshow_gap
            too_near += bad
            note = "TOO CLOSE (propose a move to the client, move only after his yes)" if bad else "ok, but 4 h is the target"
            print(f"  {line}  <-- {hours:.1f} h from the {a.slideshow} slideshow: {note}")
        print(f"{too_near} upcoming video(s) less than {a.slideshow_gap:g} h from the {a.slideshow} slideshow slot.")
    return 1 if bad_future or bad_days or photos or too_near else 0


if __name__ == "__main__":
    sys.exit(main())
