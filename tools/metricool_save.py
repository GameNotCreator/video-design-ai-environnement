#!/usr/bin/env python3
"""Save what the Metricool connector just returned, without retyping it (docs/dashboard.md).

    python3 tools/metricool_save.py                 results of the last 3 hours of this Claude Code session
    python3 tools/metricool_save.py --hours 12
    python3 tools/metricool_save.py --transcript <file.jsonl>

Claude Code keeps every tool result of the session in ~/.claude/projects/<project>/*.jsonl. This script finds the answers of
getScheduledPosts and getAnalyticsDataByMetrics there and writes:

    docs/stats/planning.json                 every scheduled, published, failed or draft post seen (merged by Metricool id)
    docs/stats/<date>/metricool_posts.csv    one line per post and network: views, likes, watch time...
    docs/stats/followers.csv                 followers per day, brand and network

Then run tools/dashboard.py. The account e-mail that Metricool puts in each post is never written: the repository is public.
"""
import argparse
import csv
import glob
import json
import os
import re
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
STATS = os.path.join(ROOT, "docs", "stats")
ZURICH = ZoneInfo("Europe/Zurich")
BRANDS = {"8360223": "Welockin", "8497660": "Welockin2", "8650494": "Welockin3", "8942506": "Welockin4"}
NETWORKS = {"TK": "tiktok", "YT": "youtube", "IG": "instagram", "FB": "facebook", "LI": "linkedin"}
FOLLOWERS = {"TKEV07": "tiktok", "YTEV01": "youtube", "IGEV01": "instagram"}
# Metricool metric id -> column of metricool_posts.csv
FIELDS = {
    "TKPO02": "published", "TKPO03": "url", "TKPO05": "title", "TKPO06": "duration_s", "TKPO07": "views", "TKPO08": "likes",
    "TKPO09": "comments", "TKPO10": "shares", "TKPO23": "saves", "TKPO15": "avg_watch_s", "TKPO16": "for_you",
    "YTVP02": "published", "YTVP04": "url", "YTVP17": "title", "YTVP06": "views", "YTVP09": "likes", "YTVP11": "comments",
    "YTVP12": "shares", "YTVP08": "avg_watch_s",
    "IGRE02": "published", "IGRE06": "url", "IGRE23": "views", "IGRE10": "likes", "IGRE07": "comments", "IGRE21": "shares",
    "IGRE12": "saves", "IGRE30": "skip_pct", "IGRE24": "avg_watch_s",
    "FBRE02": "published", "FBRE06": "url", "FBRE10": "views", "FBRE08": "likes", "FBRE13": "avg_watch_s",
}
COLUMNS = ["brand", "network", "post_id", "published", "views", "likes", "comments", "shares", "saves", "avg_watch_s", "duration_s",
           "for_you", "skip_pct", "url", "title"]


def number(v):
    if v in (None, ""):
        return ""
    try:
        f = float(v)
    except ValueError:
        return v
    return int(f) if f == int(f) else round(f, 3)


def post_id(network, url):
    m = re.search({"tiktok": r"/(?:video|photo)/(\d+)", "instagram": r"/(?:reel|p)/([\w-]+)", "facebook": r"/(?:reel|posts)/(\d+)",
                   "youtube": r"(?:shorts/|v=)?([\w-]{11})$", "linkedin": r"(\d{10,})"}[network], (url or "").split("?")[0].rstrip("/"))
    return m[1] if m else ""


def results(paths, since):
    """(tool name, input, text, time) of every Metricool answer in the transcripts, oldest first."""
    calls, found = {}, []
    for path in paths:
        for line in open(path, encoding="utf-8"):
            try:
                row = json.loads(line)
            except ValueError:
                continue
            content = (row.get("message") or {}).get("content")
            if not isinstance(content, list):
                continue
            for block in content:
                if block.get("type") == "tool_use" and "Metricool" in block.get("name", ""):
                    calls[block["id"]] = (block["name"], block["input"])
                elif block.get("type") == "tool_result" and block.get("tool_use_id") in calls:
                    when = datetime.fromisoformat(row["timestamp"].replace("Z", "+00:00"))
                    if when < since:
                        continue
                    body = block.get("content") or ""
                    if not isinstance(body, str):
                        body = "".join(x.get("text", "") for x in body if isinstance(x, dict))
                    big = re.search(r"Full output saved to: (\S+)", body)
                    if big and os.path.exists(big[1]):
                        body = open(big[1], encoding="utf-8").read()
                    found.append((*calls[block["tool_use_id"]], body, when))
    return sorted(found, key=lambda r: r[3])


def save_planning(reads):
    path = os.path.join(STATS, "planning.json")
    store = json.load(open(path, encoding="utf-8")) if os.path.exists(path) else {"read_at": {}, "posts": []}
    posts = {p["id"]: p for p in store["posts"]}
    for _, args, body, when in reads:
        try:
            data = json.loads(body)["data"]
        except (ValueError, KeyError, TypeError):
            continue          # an error message, not a planning
        brand = BRANDS.get(str(args["brandId"]))
        if not brand:
            continue
        start, end = (datetime.fromisoformat(args[k]).astimezone(ZURICH).strftime("%Y-%m-%dT%H:%M") for k in ("fromDate", "toDate"))
        for old in [i for i, p in posts.items() if p["brand"] == brand and start <= p["time"] <= end]:
            del posts[old]    # deleted, moved or replaced in Metricool since the last read
        for p in data:
            nets = [{k: v for k, v in {"network": x["network"], "status": x["status"], "url": x.get("publicUrl"),
                                       "error": x.get("detailedStatus") if x["status"] == "ERROR" else None}.items() if v}
                    for x in p.get("providers", [])]
            photo = any(re.search(r"\.(png|jpe?g|webp|gif)(\?|$)", m or "", re.I) for m in p.get("media") or [])
            posts[p["id"]] = {
                "id": p["id"], "brand": brand, "time": p["publicationDate"]["dateTime"][:16], "created": p["creationDate"]["dateTime"][:16],
                "draft": bool(p.get("draft")), "kind": "photo" if photo else "video", "networks": nets,
                "title": (p.get("youtubeData") or {}).get("title") or "", "text": p.get("text") or ""}
        store["read_at"][brand] = when.astimezone(ZURICH).strftime("%Y-%m-%dT%H:%M")
    store["posts"] = sorted(posts.values(), key=lambda p: (p["time"], p["brand"], p["id"]))
    with open(path, "w", encoding="utf-8") as f:
        json.dump(store, f, ensure_ascii=False, indent=1)
        f.write("\n")
    return len(posts)


def save_analytics(reads):
    days, followers = {}, {}
    fpath = os.path.join(STATS, "followers.csv")
    if os.path.exists(fpath):
        followers = {(r["date"], r["brand"], r["network"]): r["followers"] for r in csv.DictReader(open(fpath, encoding="utf-8"))}
    for _, args, body, when in reads:
        try:
            data = json.loads(body)
            headers, rows = data["headers"], data["rows"]
        except (ValueError, KeyError, TypeError):
            continue
        brand, at = BRANDS.get(str(args["brandId"])), 0
        if not brand:
            continue
        day = when.astimezone(ZURICH)
        day = (day - timedelta(hours=3)).strftime("%Y-%m-%d")      # a read just after midnight still belongs to the evening
        for head in headers:
            cols, chunk = head["columns"], rows[at:at + head["rowCount"]]
            at += head["rowCount"]
            for row in chunk:
                cell = dict(zip(cols, row))
                if "evdate" in cell:
                    d = cell["evdate"]
                    for k, net in FOLLOWERS.items():
                        if cell.get(k) not in (None, ""):
                            followers[(f"{d[:4]}-{d[4:6]}-{d[6:]}", brand, net)] = str(number(cell[k]))
                    continue
                net = NETWORKS.get(cols[0][:2])
                out = {FIELDS[k]: v for k, v in cell.items() if k in FIELDS}
                if not net or "url" not in out or not out.get("published"):
                    continue
                pid = out["url"] if net == "youtube" else post_id(net, out["url"])
                stamp = datetime.strptime(out["published"], "%Y%m%d%H%M%S").replace(tzinfo=timezone.utc).astimezone(ZURICH)
                clean = {"brand": brand, "network": net, "post_id": pid, "published": stamp.strftime("%Y-%m-%dT%H:%M"),
                         "url": f"https://www.youtube.com/shorts/{pid}" if net == "youtube" else out["url"].split("?")[0],
                         "title": re.sub(r"\s+", " ", out.get("title") or "")[:140]}
                clean.update({k: number(v) for k, v in out.items() if k not in clean})
                days.setdefault(day, {})[(net, pid)] = clean
    for day, new in days.items():
        folder = os.path.join(STATS, day)
        os.makedirs(folder, exist_ok=True)
        path = os.path.join(folder, "metricool_posts.csv")
        if os.path.exists(path):
            new = {**{(r["network"], r["post_id"]): r for r in csv.DictReader(open(path, encoding="utf-8"))}, **new}
        with open(path, "w", encoding="utf-8", newline="") as f:
            w = csv.DictWriter(f, COLUMNS, restval="", lineterminator="\n")
            w.writeheader()
            w.writerows(sorted(new.values(), key=lambda r: (r["brand"], r["network"], r["published"])))
    if followers:
        with open(fpath, "w", encoding="utf-8", newline="") as f:
            w = csv.writer(f, lineterminator="\n")
            w.writerow(["date", "brand", "network", "followers"])
            w.writerows((*k, v) for k, v in sorted(followers.items()))
    return {d: len(r) for d, r in days.items()}, len(followers)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--hours", type=float, default=3)
    ap.add_argument("--transcript", nargs="*")
    a = ap.parse_args()
    since = datetime.now(timezone.utc) - timedelta(hours=a.hours)
    slug = re.sub(r"[^A-Za-z0-9]", "-", ROOT)
    paths = a.transcript or [p for p in glob.glob(os.path.expanduser(f"~/.claude/projects/{slug}/*.jsonl"))
                             if os.path.getmtime(p) >= since.timestamp()]
    found = results(paths, since)
    planning = [r for r in found if r[0].endswith("getScheduledPosts")]
    analytics = [r for r in found if r[0].endswith("getAnalyticsDataByMetrics")]
    if not planning and not analytics:
        print("Nothing from Metricool in this session: call getScheduledPosts and getAnalyticsDataByMetrics first.")
        return 1
    if planning:
        print(f"planning.json: {save_planning(planning)} posts, from {len(planning)} reads")
    if analytics:
        posts, days = save_analytics(analytics)
        print("metricool_posts.csv:", ", ".join(f"{n} posts on {d}" for d, n in posts.items()) or "0", f"| followers.csv: {days} values")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
