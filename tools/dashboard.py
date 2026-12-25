#!/usr/bin/env python3
"""Rebuild the data of the public dashboard (docs/dashboard.md).

    python3 tools/dashboard.py                       rewrite docs/dashboard/data.js (and the missing thumbnails)
    python3 tools/dashboard.py --single page.html    also write the whole page in one file, to send or open offline

The page is docs/index.html, served by GitHub Pages from the docs/ folder of main. It holds no figure of its own: everything comes from
the files of the factory (docs/usine.md §7), read again at each run. Nothing here talks to a network.

    video/, docs/registre.csv      videos, versions, status       docs/strategie.md, validation.md   the client's decisions
    docs/stats/planning.json       posts seen in Metricool         docs/usine.md                      rules, accounts, automations
    docs/stats/<date>/             figures of each post            docs/backlog.md, performance-notes.md   ideas, lessons
    docs/posting-log.md            which post is which video       git                                activity
"""
import argparse
import base64
import collections
import csv
import datetime as dt
import glob
import html
import json
import os
import re
import shutil
import subprocess
import sys
from zoneinfo import ZoneInfo

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
OUT = os.path.join(ROOT, "docs", "dashboard")
REPO = "https://github.com/GameNotCreator/video-design-ai-environnement"
BLOB = REPO + "/blob/main/"
RAW = "https://raw.githubusercontent.com/GameNotCreator/video-design-ai-environnement/main/"
BRANDS = ["Welockin", "Welockin2", "Welockin3", "Welockin4"]
NETS = ["tiktok", "youtube", "instagram", "facebook", "linkedin"]
# the page is public: no personal name, no address
REDACT = [(re.compile(r"[\w.+-]+@[\w-]+\.(?:com|ch|fr|org|net)\b"), "(adresse masquée)"),
          (re.compile(r"«\s*Hedi Fourati\s*»|\"Hedi Fourati\"|Hedi Fourati|\bHedi\b"), "(compte personnel)")]
warnings = []


def path(*p):
    return os.path.join(ROOT, *p)


def read(*p):
    with open(path(*p), encoding="utf-8") as f:
        return redact(f.read())


def redact(text):
    for rx, to in REDACT:
        text = rx.sub(to, text)
    return text


def plain(title):
    """The title without the maker's note: « The code (EN, UGC, addiction : sujet sensible) » -> « The code »."""
    return re.sub(r"\s*\((?:EN|FR|ES|UGC)\b[^()]*\)", "", redact(title)).strip()


def table(*p):
    if not os.path.exists(path(*p)):
        return []
    with open(path(*p), encoding="utf-8") as f:
        return list(csv.DictReader(line for line in f if not line.startswith("#")))


def num(v):
    try:
        f = float(v)
    except (TypeError, ValueError):
        return None
    return int(f) if f == int(f) else round(f, 3)


# ---------------------------------------------------------------- Markdown -> HTML (only what our documents use)
def inline(s):
    keep = []

    def hold(h):
        keep.append(h)
        return f"\0{len(keep) - 1}\0"

    def code(m):
        t = m[1]
        link = re.fullmatch(r"((?:docs|tools|brand|video|assets|widget-posts|\.agents)/[\w./-]+|AGENTS\.md|CLAUDE\.md)", t)
        if link and os.path.exists(path(link[1])):
            return hold(f'<a href="{BLOB}{link[1]}"><code>{html.escape(t)}</code></a>')
        return hold(f"<code>{html.escape(t)}</code>")
    s = re.sub(r"`([^`]+)`", code, s)
    s = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+)\)", lambda m: hold(f'<a href="{html.escape(m[2])}">{html.escape(m[1])}</a>'), s)
    s = re.sub(r"https?://[^\s<>|,;)]+", lambda m: hold(f'<a href="{html.escape(m[0])}">{html.escape(re.sub(r"^https?://(www[.])?", "", m[0])[:46])}</a>'), s)
    s = html.escape(s, quote=False)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"~~(.+?)~~", r"<del>\1</del>", s)
    s = re.sub(r"(?<![\w*])\*(?!\s)([^*]+?)\*(?![\w*])", r"<em>\1</em>", s)
    while "\0" in s:
        s = re.sub(r"\0(\d+)\0", lambda m: keep[int(m[1])], s)
    return s


def cells(line):
    return [c.strip() for c in re.split(r"(?<!\\)\|", line.strip().strip("|"))]


def md(text):
    out, lines, i = [], text.strip("\n").split("\n"), 0
    while i < len(lines):
        ln = lines[i]
        if not ln.strip() or re.fullmatch(r"-{3,}", ln.strip()):
            i += 1
        elif ln.startswith("```"):
            j = i + 1
            while j < len(lines) and not lines[j].startswith("```"):
                j += 1
            out.append("<pre>" + html.escape("\n".join(lines[i + 1:j])) + "</pre>")
            i = j + 1
        elif re.match(r"#{1,6} ", ln):
            out.append(f"<h4>{inline(ln.lstrip('#').strip())}</h4>")
            i += 1
        elif ln.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append(cells(lines[i]))
                i += 1
            head, body = rows[0], [r for r in rows[1:] if not all(re.fullmatch(r":?-+:?", c) for c in r)]
            out.append('<div class="scroll"><table><thead><tr>' + "".join(f"<th>{inline(c)}</th>" for c in head) + "</tr></thead><tbody>"
                       + "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in body) + "</tbody></table></div>")
        elif ln.startswith(">"):
            q = []
            while i < len(lines) and lines[i].startswith(">"):
                q.append(lines[i][1:].strip())
                i += 1
            out.append(f"<blockquote>{inline(' '.join(q))}</blockquote>")
        elif re.match(r"\s*(?:[-*]|\d+\.) ", ln):
            items = []
            while i < len(lines) and lines[i].strip() and not lines[i].startswith(("|", "#", ">")):
                m = re.match(r"(\s*)(?:[-*]|\d+\.) (.*)", lines[i])
                if m:
                    items.append([len(m[1]) >= 2, m[2]])
                elif items:
                    items[-1][1] += " " + lines[i].strip()
                i += 1
            h, deep = "<ul>", False
            for sub, t in items:
                t = re.sub(r"^\[ \] ", "☐ ", re.sub(r"^\[x\] ", "☑ ", t))
                if sub != deep:
                    h += "<ul>" if sub else "</ul>"
                    deep = sub
                h += f"<li>{inline(t)}</li>"
            out.append(h + ("</ul>" if deep else "") + "</ul>")
        else:
            para = []
            while i < len(lines) and lines[i].strip() and not re.match(r"\s*[-*] |[|>#]|```", lines[i]):
                para.append(lines[i].strip())
                i += 1
            if not para:
                para, i = [ln], i + 1
            out.append(f"<p>{inline(' '.join(para))}</p>")
    return "\n".join(out)


def sections(text, level=2):
    """[(heading, body)] of the headings of that level; a deeper heading stays in the body."""
    parts = re.split(rf"(?m)^{'#' * level} (.+)$", text)
    return [(parts[i].strip(), re.split(rf"(?m)^#{{1,{level - 1}}} ", parts[i + 1])[0] if level > 1 else parts[i + 1])
            for i in range(1, len(parts), 2)]


def section(text, start, level=2):
    for h, body in sections(text, level):
        if h.startswith(start):
            return body
    warnings.append(f"section « {start} » introuvable")
    return ""


def md_rows(text):
    rows = [cells(line) for line in text.splitlines() if line.startswith("|")]
    return [r for r in rows[1:] if not all(re.fullmatch(r":?-+:?", c) for c in r)]


# ---------------------------------------------------------------- which post is which video
URL = {"tiktok": r"tiktok\.com/@[\w.]+/(?:video|photo)/(\d+)", "youtube": r"(?:shorts/|watch\?v=|youtu\.be/)([\w-]{11})",
       "instagram": r"instagram\.com/(?:reel|p)/([\w-]+)", "facebook": r"facebook\.com/(?:reel/|\d+/posts/)(\d+)",
       "linkedin": r"linkedin\.com/feed/update/([\w:]+)"}


def url_ids(text):
    return {(net, x) for net, rx in URL.items() for x in re.findall(rx, text or "")}


class Match:
    """Finds the video of a post: by Metricool id, then public link, then title, then planned time."""

    def __init__(self):
        self.mid, self.url, self.title, self.slot = {}, {}, {}, collections.defaultdict(list)
        for line in read("docs", "posting-log.md").splitlines():
            if not line.startswith("|"):
                continue
            found = re.findall(r"video-(\d+)(?:[^|]{0,60}?\b(v\d+\w*))?", line)
            if len({n for n, _ in found}) != 1:
                continue
            who = (int(found[0][0]), next((v for _, v in found if v), ""))
            for i in re.findall(r"\b\d{9}\b", line):
                self.mid.setdefault(int(i), who)
            for u in url_ids(line):
                self.url.setdefault(u, who)
            when = re.match(r"\| *(\d{4}-\d\d-\d\d \d\d:\d\d)", line)
            if when:
                brand = re.search(r"Welockin\d?", line)
                self.slot[(brand[0] if brand and brand[0] in BRANDS else "Welockin")].append(
                    (dt.datetime.fromisoformat(when[1]), who, line.lower()))
        for r in table("docs", "stats", "videos.csv"):
            m = re.fullmatch(r"video-(\d+)", r["folder"] or "")
            if m:
                for col, net in (("youtube_id", "youtube"), ("tiktok_id", "tiktok"), ("tiktok_study_lock_id", "tiktok"),
                                 ("instagram_id", "instagram"), ("facebook_id", "facebook")):
                    for x in re.split(r"[ ;,]+", r.get(col) or ""):
                        if x:
                            self.url.setdefault((net, x), (int(m[1]), ""))
        for f in glob.glob(path("video", "video-*", "output", "*_tiktok.md")):
            n = int(re.search(r"video-(\d+)", f)[1])
            for t in re.findall(r"(?im)^[-*# ]*(?:youtube )?(?:title|titre)[^:\n]*:\s*(.+)$", open(f, encoding="utf-8").read()):
                self.learn(t, (n, ""))

    @staticmethod
    def key(t):
        return re.sub(r"[^a-z0-9]+", " ", (t or "").lower()).strip()

    def learn(self, title, who):
        k = self.key(title)
        if len(k) > 11 and who:
            if self.title.setdefault(k, who)[0] != who[0]:
                self.title[k] = (0, "")          # two videos share this title: it proves nothing

    def find(self, brand, when, net_ids, mid=None, titles=()):
        if mid in self.mid:
            return self.mid[mid]
        for u in net_ids:
            if u in self.url:
                return self.url[u]
        for t in titles:
            who = self.title.get(self.key(t))
            if who and who[0]:
                return who
        near = {who for at, who, line in self.slot[brand] if abs((at - when).total_seconds()) <= 1500
                and any({"tiktok": "tiktok", "youtube": "youtube", "instagram": "instagram", "facebook": "facebook",
                         "linkedin": "linkedin"}[n] in line for n, _ in net_ids)}
        return near.pop() if len({w[0] for w in near}) == 1 else None


# ---------------------------------------------------------------- posts and their figures
def latest_stats():
    """{(network, id): row} with the most recent figures known for each post, and the dates they were read."""
    best, curves, captions = {}, collections.defaultdict(dict), {}
    for folder in sorted(glob.glob(path("docs", "stats", "20*"))):
        day = os.path.basename(folder)
        for name, net in (("tiktok.csv", "tiktok"), ("tiktok_study_lock.csv", "tiktok"), ("youtube.csv", "youtube")):
            for r in table("docs", "stats", day, name):
                v = num(r.get("views"))
                if v is None:
                    continue
                curves[(net, r["id"])][day] = v
                captions[(net, r["id"])] = r.get("caption") or r.get("title") or ""
        for r in table("docs", "stats", day, "metricool_posts.csv"):
            k = (r["network"], r["post_id"])
            r["read"] = day
            best[k] = r
            if num(r["views"]) is not None:
                curves[k][day] = max(num(r["views"]), curves[k].get(day, 0))
            if r["title"]:
                captions[k] = r["title"]
    return best, curves, captions


def net_entry(net, pid, url, status, stats, error=None):
    e = {"n": net, "s": status}
    if url:
        e["u"] = url
    if pid:
        e["id"] = pid
    if error:
        e["e"] = error
    for src, dst in (("views", "v"), ("likes", "l"), ("comments", "c"), ("shares", "sh"), ("saves", "sa"), ("avg_watch_s", "w"),
                     ("duration_s", "d"), ("skip_pct", "sk")):
        v = num((stats or {}).get(src))
        if v is not None:
            e[dst] = v
    return e


def build_posts():
    match = Match()
    stats, curves, captions = latest_stats()
    planning = json.loads(read("docs", "stats", "planning.json")) if os.path.exists(path("docs", "stats", "planning.json")) else {"read_at": {}, "posts": []}
    posts, seen = [], set()
    # An explicit per-network receipt ties a Metricool post to one carousel version.
    receipts = {}
    for row in read("docs", "posting-log.md").splitlines():
        fields = [c.strip() for c in row.strip().strip("|").split("|")]
        if len(fields) != 6 or not re.fullmatch(r"C[0-9]{3,} v[1-9][0-9]*", fields[2]):
            continue
        mid = re.match(r"^\[([0-9]+)\]", fields[4])
        if mid:
            receipts[(int(mid[1]), fields[1], fields[3].lower())] = fields[2]
    for p in planning["posts"]:
        ids, nets = [], []
        for x in p["networks"]:
            found = [i for n, i in url_ids(x.get("url")) if n == x["network"]]
            pid = found[0] if found else ""
            ids.append((x["network"], pid))
            nets.append(net_entry(x["network"], pid, x.get("url"), "DRAFT" if p["draft"] else x["status"], stats.get((x["network"], pid)), x.get("error")))
        seen |= {i for i in ids if i[1]}
        posts.append({"t": p["time"], "b": p["brand"], "mid": p["id"], "created": p["created"], "kind": p["kind"], "nets": nets,
                      "title": p["title"] or p["text"].split("\n")[0], "text": p["text"], "_ids": ids, "draft": p["draft"]})
        if p["kind"] == "photo" and nets:
            refs = {receipts.get((p["id"], p["brand"], n["n"])) for n in nets}
            if len(refs) == 1 and None not in refs:
                posts[-1]["carousel"] = refs.pop()
    # published posts that only the statistics know: one post = the networks that went out within 25 minutes of each other
    loose = collections.defaultdict(list)
    for (net, pid), r in stats.items():
        if (net, pid) not in seen:
            loose[r["brand"]].append((dt.datetime.fromisoformat(r["published"]), net, pid, r))
    for brand, rows in loose.items():
        rows.sort(key=lambda x: x[0])
        group = []
        for row in rows + [None]:
            if group and (row is None or (row[0] - group[-1][0]).total_seconds() > 1500 or row[1] in {g[1] for g in group}):
                titles = [captions.get((g[1], g[2]), "") for g in group]
                posts.append({"t": group[0][3]["published"], "b": brand, "kind": "video", "draft": False,
                              "nets": [net_entry(g[1], g[2], g[3]["url"], "PUBLISHED", g[3]) for g in group],
                              "title": next((t for t in titles if t), "").split("\n")[0], "text": "", "_ids": [(g[1], g[2]) for g in group]})
                group = []
            if row:
                group.append(row)
    for turn in (1, 2):          # the second turn uses the titles learned in the first
        for p in posts:
            if p.get("vid") or p["kind"] == "photo":
                continue
            titles = [captions.get(i, "") for i in p["_ids"]] + [p["title"]]
            who = match.find(p["b"], dt.datetime.fromisoformat(p["t"]), p["_ids"], p.get("mid"), titles)
            if who and who[0]:
                p["vid"], p["ver"] = who
                for t in titles:
                    match.learn(t, who)
    posts.sort(key=lambda p: (p["t"], p["b"]))
    used = {i for p in posts for i in p["_ids"]}
    series = {f"{n}:{i}": [[d, v] for d, v in sorted(days.items())] for (n, i), days in curves.items() if (n, i) in used and len(days) > 1}
    for p in posts:
        del p["_ids"]
        p["title"] = redact(p["title"])[:140]
        p["text"] = redact(p["text"])[:900]
        for k in [k for k in ("text", "ver", "draft") if not p.get(k)]:
            p.pop(k, None)
    return posts, series, planning["read_at"]


# ---------------------------------------------------------------- videos
def thumbnails(videos):
    folder = os.path.join(OUT, "thumbs")
    os.makedirs(folder, exist_ok=True)
    manifest_path = os.path.join(folder, "sources.json")
    manifest = json.load(open(manifest_path)) if os.path.exists(manifest_path) else {}
    try:
        from PIL import Image
    except ImportError:
        Image = None
    ffmpeg = shutil.which("ffmpeg") or next(iter(glob.glob(path(".tools", "bin", "ffmpeg*"))), None)
    for v in videos:
        found = sorted(glob.glob(path("video", f"video-{v['n']}", "output", "*_poster*.jpg")) + glob.glob(path("video", f"video-{v['n']}", "output", "*_cover*.jpg")),
                       key=lambda f: ([int(x) for x in re.findall(r"_v(\d+)", f)], "poster" in f))
        if not found:
            continue
        src, dst, name = found[-1], os.path.join(folder, f"{v['n']}.webp"), os.path.basename(found[-1])
        if manifest.get(str(v["n"])) != name or not os.path.exists(dst):
            if Image:
                im = Image.open(src).convert("RGB")
                im.thumbnail((216, 384))
                im.save(dst, "WEBP", quality=68, method=6)
            elif ffmpeg:
                subprocess.run([ffmpeg, "-v", "error", "-y", "-i", src, "-vf", "scale=216:-2", "-quality", "68", dst], check=True)
            else:
                warnings.append("ni Pillow ni ffmpeg : miniatures non refaites (lancer . tools/env.sh)")
                break
            manifest[str(v["n"])] = name
        v["thumb"] = 1
    with open(manifest_path, "w") as f:
        json.dump(manifest, f, indent=0, sort_keys=True)


def build_videos():
    concepts = {r["folder"]: r["concept"] for r in table("docs", "stats", "videos.csv")}
    videos = {}
    for r in table("docs", "registre.csv"):
        n = int(r["video"].split("-")[1])
        v = videos.setdefault(n, {"n": n, "agent": r["agent"], "format": r["format"], "reserved": r["reserve_le"][:10], "versions": [],
                                  "title": plain(r["titre"])})
        ver = {"v": r["version"], "lang": r["langue"], "status": r["statut"]}
        for src, dst in (("programmation", "when"), ("note", "note")):
            if r[src] and r[src] != "non":
                ver[dst] = redact(r[src])
        if r["titre"] and plain(r["titre"]) != v["title"]:
            ver["title"] = redact(r["titre"])
        if r["mp4"]:
            ver["mp4"] = os.path.basename(r["mp4"])
            ver["mb"] = round(os.path.getsize(path(r["mp4"])) / 1e6, 1) if os.path.exists(path(r["mp4"])) else None
            sheet = r["mp4"].replace(".mp4", "_sheet.jpg")
            if os.path.exists(path(sheet)):
                ver["sheet"] = 1
        if r["description"] and os.path.exists(path(r["description"])):
            body = open(path(r["description"]), encoding="utf-8").read()
            m = re.search(r"(?ms)^##[^\n]*(?:caption|légende|description)[^\n]*\n(.+?)(?=^## |^Characters|^Caractères|\Z)", body, re.I)
            ver["caption"] = redact((m[1] if m else "").strip())[:700]
        v["versions"].append(ver)
        if concepts.get(r["video"]):
            v["concept"] = concepts[r["video"]]
    # second-by-second retention, when Windsor was read
    for net, name, x, y in (("tiktok", "windsor_tiktok_retention.csv", "second", "retention"),
                            ("youtube", "windsor_youtube_retention.csv", "elapsed_ratio", "audience_watch_ratio")):
        for f in sorted(glob.glob(path("docs", "stats", "20*", name))):
            curve = collections.defaultdict(list)
            for r in csv.DictReader(open(f, encoding="utf-8")):
                m = re.fullmatch(r"video-(\d+)", r["folder"])
                if m and num(r[y]) is not None:
                    curve[int(m[1])].append([num(r[x]), round(float(r[y]), 3)])
            for n, pts in curve.items():
                if n in videos:
                    videos[n].setdefault("ret", {})[net] = sorted(pts)
    out = [videos[n] for n in sorted(videos)]
    for v in out:
        folder = path("video", f"video-{v['n']}")
        v["files"] = [f for f in ("script.md", "TREATMENT.md", "CREDITS") if os.path.exists(os.path.join(folder, f))]
    thumbnails(out)
    return out


# ---------------------------------------------------------------- the factory, in words
def date_of(text):
    m = re.search(r"(\d\d)/(\d\d)", text)
    return f"2026-{m[2]}-{m[1]}" if m else ""


def build_decisions():
    text = read("docs", "strategie.md")
    state = {}
    for r in md_rows(text.split("\n## ")[0]):
        if len(r) == 3:
            for k in re.findall(r"\d\w?", r[0]) if "à" not in r[0] else []:
                state[k] = re.sub(r"\*\*", "", r[2])
    out = []
    for h, body in sections(text):
        m = re.match(r"(0\w?|1b?)\. (.+)", h)
        if not m:
            continue
        title = re.sub(r"^(?:Règle|Demandes?|Demandes du client) (?:du client )?(?:du |des )?\d\d/\d\d(?: \([^)]*\))? ?: ", "", m[2])
        title = re.sub(r" \((?:remplac|arrêt|test,|cadence)[^)]*\)$", "", title)
        now = state.get(m[1], "")
        kind = "past" if re.match(r"(remplac|arrêt|devenu|historique)", now) else "part" if "sauf" in now or "remplac" in now else "live"
        quotes = [inline(" ".join(x.strip("> ").strip() for x in q.splitlines())) for q in re.findall(r"(?m)(?:^>.*\n?)+", body)]
        out.append({"id": m[1], "title": title[:1].upper() + title[1:], "date": date_of(m[2]), "state": inline(now), "kind": kind,
                    "quote": quotes[0] if quotes else "", "html": md(re.sub(r"(?m)\A\s*(?:^>.*\n?)+", "", body) if quotes else body)})
    return sorted(out, key=lambda d: (d["date"], d["id"]), reverse=True)


def build_journal():
    body = section(read("docs", "validation.md"), "Journal des décisions du client")
    first, *rest = re.split(r"(?m)^### ", body)
    items = [{"title": "Premières réponses (15 au 22/12)", "html": md(first)}]
    items += [{"title": r.split("\n", 1)[0], "html": md(r.split("\n", 1)[1])} for r in rest]
    return items[::-1]


def build_ideas():
    todo, dropped, done = [], 0, 0
    header = []
    for line in read("docs", "backlog.md").splitlines():
        if not line.startswith("|"):
            header = []
            continue
        c = cells(line)
        if not header:
            header = [x.lower() for x in c]
            continue
        if not re.fullmatch(r"\d+", c[0]) or len(c) < 4:
            continue
        status = c[-1]
        if re.match(r"\W*à faire", status):
            todo.append({"n": int(c[0]), "title": re.sub(r"[*~]", "", c[1]), "idea": inline(" · ".join(c[2:-1])), "note": inline(re.sub(r"^\W*à faire\W*", "", status).rstrip(")"))})
        elif re.match(r"\W*écart", status):
            dropped += 1
        else:
            done += 1
    return {"todo": todo, "done": done, "dropped": dropped}


def build_factory():
    u = read("docs", "usine.md")
    rules_txt = section(u, "3.")
    rules = [{"topic": inline(r[0]), "rule": inline(r[1]), "since": inline(r[2])} for r in md_rows(rules_txt) if len(r) == 4]
    gone = re.search(r"\*\*Remplacé, à ne plus appliquer\*\* : (.+?)(?:\n\n|\Z)", rules_txt, re.S)
    slots = {}
    line = next((r[1] for r in md_rows(rules_txt) if r[0].startswith("Créneaux")), "")
    for part in line.split("·"):
        names, _, hours = part.partition(":")
        for b in re.findall(r"Welockin\d?", names):
            slots[b] = re.findall(r"\d\d:\d\d", hours)
    autos = [{"name": inline(r[0]), "when": inline(r[1]), "state": inline(r[2]), "on": "active" in r[2]} for r in md_rows(section(u, "9."))]
    formats = [{"name": re.sub(r"\*", "", r[0]), "what": inline(r[2]), "how": inline(r[3])} for r in md_rows(section(u, "5."))]
    life = [{"state": inline(r[0]), "proof": inline(r[1]), "who": inline(r[2])} for r in md_rows(section(u, "6."))]
    where = [{"what": inline(r[0]), "where": inline(r[1]), "who": inline(r[2])} for r in md_rows(section(u, "7."))]
    words = [{"w": inline(r[0]), "d": inline(r[1])} for r in md_rows(section(u, "11."))]
    accounts = {}
    for r in md_rows(section(u, "4.")):
        b = re.sub(r"\*", "", r[0])
        if b in BRANDS and len(r) >= 5:
            tk, yt, ig = re.search(r"@[\w.]+", r[2]), re.search(r"@[\w.-]+", r[3]) or ("personnel" not in r[3] and re.search(r"UC[\w-]{22}", r[3])), re.match(r"[\w.]+", r[4])
            accounts[b] = {"tiktok": tk and tk[0], "youtube": yt[0] if yt else None, "instagram": ig and ig[0]}
    return {"rules": rules, "gone": inline(gone[1].replace("\n", " ")) if gone else "", "slots": slots, "autos": autos, "formats": formats, "life": life,
            "where": where, "words": words, "accounts": accounts}


def build_skills():
    out = []
    for f in sorted(glob.glob(path(".claude", "skills", "*", "SKILL.md"))):
        head = open(f, encoding="utf-8", errors="replace").read()[:3000]
        m = re.search(r"(?ms)^description:\s*(?:[>|]-?\s*)?(.+?)(?=^\w[\w-]*:|^---)", head)
        out.append({"name": os.path.basename(os.path.dirname(f)), "what": re.sub(r"\s+", " ", m[1]).strip(' "\'')[:150] if m else ""})
    return out


def build_tools():
    out = []
    for f in sorted(os.listdir(path("tools"))):
        full = path("tools", f)
        if f == "README.md" or f.startswith((".", "__")):
            continue
        what = ""
        doc = os.path.join(full, "README.md") if os.path.isdir(full) else full
        if os.path.exists(doc):
            for ln in open(doc, encoding="utf-8", errors="replace").read(4000).splitlines():
                t = re.sub(r'^(#!.*|"""|[#*/\s]+)', "", ln).strip(' "')
                if len(t) > 14 and not ln.startswith("#!"):
                    what = t[:150]
                    break
        out.append({"name": f + ("/" if os.path.isdir(full) else ""), "what": redact(what)})
    return out


def build_activity():
    """Commits per day. The history of a shallow clone is short, so the known days are kept in docs/stats/activity.csv."""
    def git(*a):
        return subprocess.run(["git", "-C", ROOT, *a], capture_output=True, text=True).stdout
    known = {r["date"]: int(r["commits"]) for r in table("docs", "stats", "activity.csv")}
    for day, n in collections.Counter(git("log", "--no-merges", "--format=%cs").split()).items():
        known[day] = max(n, known.get(day, 0))
    with open(path("docs", "stats", "activity.csv"), "w", encoding="utf-8") as f:
        f.write("date,commits\n" + "".join(f"{d},{n}\n" for d, n in sorted(known.items())))
    recent = [dict(zip(("sha", "date", "text"), ln.split("\t", 2))) for ln in git("log", "-30", "--no-merges", "--format=%h%x09%cs%x09%s").splitlines()]
    for r in recent:
        r["text"] = redact(r["text"])[:170]
    return {"days": sorted(known.items()), "recent": recent}


def build_lessons():
    text = read("docs", "performance-notes.md")
    rules, notes = [], []
    for h, body in sections(text):
        if h.startswith("Règles"):
            for item in re.split(r"(?m)^- ", body)[1:]:
                item = " ".join(item.split())
                m = re.match(r"(~~)?\*\*(.+?)\*\*", item)
                rules.append({"title": inline(m[2].rstrip(" .:")) if m else "", "gone": bool(m and m[1]), "html": inline(item)})
        elif re.match(r"(Analyse|Bilan|Alerte|Relevé)", h) and len(notes) < 14:
            notes.append({"title": inline(re.sub(r" \(rapport : [^)]*\)", "", h)), "date": date_of(h), "html": md(body)})
    reports = [{"file": os.path.basename(f), "date": os.path.basename(f)[:10]} for f in sorted(glob.glob(path("docs", "reports", "*.md")), reverse=True)]
    return {"rules": rules, "notes": notes, "reports": reports}


def build_music():
    out = []
    for r in md_rows(read("assets", "music", "README.md")):
        if re.fullmatch(r"\d+", r[0]) and len(r) >= 10:
            out.append({"title": r[2], "len": r[3], "bpm": r[4], "mood": r[6], "used": inline(r[9])})
    return out


def full_versions(posts, videos):
    """The posting log sometimes says « v4 (FR) » for v4_fr: use the name the register knows."""
    known = {v["n"]: [x["v"] for x in v["versions"]] for v in videos}
    for p in posts:
        names = known.get(p.get("vid"), [])
        if p.get("ver") and p["ver"] not in names:
            close = [n for n in names if n.startswith(p["ver"] + "_")]
            if len(close) == 1:
                p["ver"] = close[0]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--single", metavar="FILE", help="also write the page, its data, font and thumbnails in one HTML file")
    a = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)
    now = dt.datetime.now(ZoneInfo("Europe/Zurich"))
    posts, curves, read_at = build_posts()
    videos = build_videos()
    full_versions(posts, videos)
    ads = read("docs", "meta-ads.md")
    followers = collections.defaultdict(list)
    for r in table("docs", "stats", "followers.csv"):
        followers[f"{r['brand']}:{r['network']}"].append([r["date"], num(r["followers"])])
    data = {
        "generated": now.strftime("%Y-%m-%dT%H:%M"), "read_at": read_at, "repo": REPO, "blob": BLOB, "raw": RAW, "brands": BRANDS,
        "videos": videos, "posts": posts, "curves": curves, "followers": followers,
        "decisions": build_decisions(), "journal": build_journal(), "ideas": build_ideas(), "factory": build_factory(),
        "lessons": build_lessons(), "skills": build_skills(), "tools": build_tools(), "music": build_music(), "activity": build_activity(),
        "facts": md(read("brand", "welockin", "facts.md").split("\n", 1)[1]),
        "ads": {"now": md(section(ads, "0.")), "need": md(section(ads, "12.")), "principles": md(section(ads, "2."))},
        "docs": [{"file": f"docs/{os.path.basename(f)}", "title": re.sub(r"^#\s*", "", open(f, encoding="utf-8").readline()).strip()}
                 for f in sorted(glob.glob(path("docs", "*.md")))],
    }
    body = "window.USINE = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + ";\n"
    for rx, _ in REDACT:
        hit = rx.search(body)
        if hit:
            print(f"ERREUR : « {hit[0]} » resterait dans la page publique")
            return 1
    with open(os.path.join(OUT, "data.js"), "w", encoding="utf-8") as f:
        f.write(body)
    if a.single:
        page = open(path("docs", "index.html"), encoding="utf-8").read()
        for name in ("style.css", "carousels.css", "carousel-data.js", "carousels.js", "app.js"):
            src = open(os.path.join(OUT, name), encoding="utf-8").read()
            if name.endswith(".css"):
                src = re.sub(r"url\(([\w.-]+)\)", lambda m: "url(data:font/woff2;base64," + base64.b64encode(open(os.path.join(OUT, m[1]), "rb").read()).decode() + ")", src)
                page = page.replace(f'<link rel="stylesheet" href="dashboard/{name}">', f"<style>\n{src}\n</style>")
            else:
                page = page.replace(f'<script src="dashboard/{name}"></script>', "<script>\n" + src.replace("</script", "<\\/script") + "\n</script>")
        thumbs = {v["n"]: "data:image/webp;base64," + base64.b64encode(open(os.path.join(OUT, "thumbs", f"{v['n']}.webp"), "rb").read()).decode()
                  for v in videos if v.get("thumb")}
        page = page.replace('<script src="dashboard/data.js"></script>', "<script>\n" + body + "window.THUMBS = " + json.dumps(thumbs) + ";\n</script>")
        page = re.sub(r'(?:src|href)="dashboard/(logo\.png)"', lambda m: m[0].split("=")[0] + '="data:image/png;base64,'
                      + base64.b64encode(open(os.path.join(OUT, m[1]), "rb").read()).decode() + '"', page)
        with open(a.single, "w", encoding="utf-8") as f:
            f.write(page)
        print(f"{a.single}: {os.path.getsize(a.single) / 1e6:.1f} Mo")
    linked = sum(1 for p in posts if p.get("vid"))
    print(f"docs/dashboard/data.js: {len(body.encode()) / 1e6:.2f} Mo | {len(videos)} vidéos | {len(posts)} posts, {linked} reliés à leur vidéo | "
          f"{len(data['decisions'])} demandes | {len(data['ideas']['todo'])} idées à faire")
    for b in BRANDS:
        if b not in read_at:
            print(f"note : planning de {b} jamais lu (tools/metricool_save.py)")
    for w in dict.fromkeys(warnings):
        print("note :", w)
    return 0


if __name__ == "__main__":
    sys.exit(main())
