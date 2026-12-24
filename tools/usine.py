#!/usr/bin/env python3
"""The factory's inventory and data check (docs/usine.md §8).

    python3 tools/usine.py            check everything, then rewrite docs/registre.csv and the dashboard (docs/dashboard.md)
    python3 tools/usine.py --check    check only (also fails when docs/registre.csv is out of date)

Reads what is really in the repository: video/video-N/ (CLAIM, output/), docs/validation.md (status of each version),
docs/stats/videos.csv (public ids), the skills folders. Writes one line per version of every video to docs/registre.csv.
Never edit that file by hand: fix the source, then run this again.

Exit 1 when an ERREUR is found (data that contradicts itself or a client rule). A « note » does not fail.
"""
import csv
import io
import os
import re
import subprocess
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
STATUSES = ("pas accepté", "accepted", "refusé", "remplacée", "pas faite")
BRANDS = ("Welockin4", "Welockin3", "Welockin2", "Welockin")
REGISTER_FROM = 111          # every version of these videos must have a line in docs/validation.md
ONE_BRAND_FROM = 128         # client rule of 18/12: one video, one brand
COLUMNS = ["video", "version", "agent", "format", "langue", "titre", "statut", "programmation", "mp4", "description",
           "reserve_le", "youtube_id", "tiktok_id", "note"]
errors, notes = [], []


def path(*p):
    return os.path.join(ROOT, *p)


def read(*p):
    with open(path(*p), encoding="utf-8") as f:
        return f.read()


def fmt(n):
    """Format family of a video number (docs/usine.md §5). New ranges: add a line here."""
    if n <= 33:
        return "récit pixel"
    if n <= 97:
        return "deux trajectoires"
    if n <= 150:
        return "format B"
    if n in (167, 169, 170, 171) or 184 <= n <= 188:
        return "mix UGC"
    return "UGC"


def vkey(v):
    return [int(x) if x.isdigit() else x for x in re.split(r"(\d+)", v)]


FR = re.compile(r"\b(le|la|les|des|est|pas|ton|tes|une|dans|qui|sur|avec|pour|quand)\b", re.I)
FREE = re.compile(r"\bfree\b(?! to (?:download|install))|\bgratuite?\b(?! à (?:télécharger|installer))", re.I)
EN = re.compile(r"\b(the|your|you|and|is|not|with|that|when|who|his|my|it's|at)\b", re.I)


def language(n, version, caption):
    m = re.search(r"_(en|fr|es)$", version)
    if m:
        return m[1].upper()
    if 34 <= n <= 98:
        return "FR"          # the plain version of the series is the French one
    if not caption:
        return ""
    text = caption.split("## Settings")[0]
    return "FR" if len(FR.findall(text)) > len(EN.findall(text)) else "EN"


def register():
    """{(n, version): (title, status, schedule, note)} from the table of docs/validation.md"""
    out = {}
    for line in read("docs", "validation.md").splitlines():
        if not re.match(r"\| \d+ \| (v\S+|-) \|", line):
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) != 6:
            errors.append(f"docs/validation.md: {len(cells)} colonnes au lieu de 6 : {line[:80]}")
            continue
        n, version, title, status, when, note = cells
        key = (int(n), version)
        if key in out:
            errors.append(f"docs/validation.md: video-{n} {version} a deux lignes")
        if status not in STATUSES:
            errors.append(f"docs/validation.md: video-{n} {version}, statut inconnu « {status} » (permis : {', '.join(STATUSES)})")
        out[key] = (title, status, when, note)
    return out


def brands_of(when):
    rest, found = when, []
    for b in BRANDS:                      # longest names first, so « Welockin » is only matched alone
        if re.search(rf"\b{b}\b", rest):
            found.append(b)
            rest = re.sub(rf"\b{b}\b", "", rest)
    return found


def check_register(reg):
    for (n, v), (title, status, when, note) in sorted(reg.items(), key=lambda k: (k[0][0], vkey(k[0][1]))):
        who = f"video-{n} {v}"
        mp4 = path("video", f"video-{n}", "output", f"video-{n}_{v}.mp4")
        if status != "pas faite" and not os.path.exists(mp4):
            errors.append(f"{who}: statut « {status} » mais pas de MP4 ({os.path.relpath(mp4, ROOT)})")
        if status == "pas faite" and os.path.exists(mp4):
            errors.append(f"{who}: « pas faite » alors que le MP4 existe")
        planned = when not in ("", "non") and not when.startswith("brouillon")
        if planned and status != "accepted":
            errors.append(f"{who}: programmée ({when}) sans être « accepted »")
        if not planned:
            if status == "accepted":
                notes.append(f"{who}: acceptée, pas encore programmée")
            continue
        brands = brands_of(when)
        if not brands:
            errors.append(f"{who}: programmée sans marque reconnue ({when})")
        if n >= ONE_BRAND_FROM and len(brands) > 1:
            errors.append(f"{who}: programmée sur {len(brands)} marques ({', '.join(brands)}), une seule est permise (18/12)")
        for part in when.split(";"):
            if brands_of(part) == ["Welockin"] and re.search(r"Instagram|Facebook", part):
                errors.append(f"{who}: Instagram ou Facebook officiels interdits (14/12) : {part.strip()}")
            if n >= REGISTER_FROM and re.search(r"\(FR\b|, FR\b", title) and "YouTube" in part:
                errors.append(f"{who}: vidéo en français programmée sur YouTube : {part.strip()}")


def inventory(reg):
    ids = {}
    for row in csv.DictReader(io.StringIO(read("docs", "stats", "videos.csv"))):
        ids[row["folder"]] = row
    rows, numbers = [], sorted(int(d[6:]) for d in os.listdir(path("video")) if re.fullmatch(r"video-\d+", d))
    gaps = sorted(set(range(1, numbers[-1] + 1)) - set(numbers))
    if gaps:
        notes.append(f"numéros sans dossier : {', '.join(map(str, gaps))}")
    for n in numbers:
        folder, out = f"video-{n}", path("video", f"video-{n}", "output")
        claim = {}
        if os.path.exists(path("video", folder, "CLAIM")):
            claim = dict(l.split(": ", 1) for l in read("video", folder, "CLAIM").splitlines() if ": " in l)
        else:
            errors.append(f"{folder}: pas de CLAIM")
        if claim.get("video", folder) != folder:
            errors.append(f"{folder}: son CLAIM dit {claim['video']}")
        files = os.listdir(out) if os.path.isdir(out) else []
        made = {m[1] for m in (re.fullmatch(rf"{folder}_(v\d\w*)\.mp4", f) for f in files) if m}
        known = {v for (k, v) in reg if k == n}
        if not made:
            notes.append(f"{folder}: aucun MP4 livré ({claim.get('title', '')})")
        for v in sorted(made | known or {"-"}, key=vkey):
            md = next((f"{folder}_{s}_tiktok.md" for s in (v, re.sub(r"_en$", "", v)) if f"{folder}_{s}_tiktok.md" in files), "")
            if v in made and not md:
                errors.append(f"{folder} {v}: MP4 sans description TikTok")
            if v in made and n >= REGISTER_FROM and v not in known:
                errors.append(f"{folder} {v}: MP4 livré mais absent de docs/validation.md")
            if md and reg.get((n, v), ("", ""))[1] == "pas accepté" and FREE.search(read("video", folder, "output", md).split("## Settings")[0]):
                notes.append(f"{folder} {v}: en attente du client, et sa légende dit « free » ou « gratuit » seul (interdit depuis le 23/12)")
            title, status, when, note = reg.get((n, v), (claim.get("title", ""), "avant le registre", "", ""))
            pub = ids.get(folder, {})
            rows.append([folder, v, claim.get("agent", ""), fmt(n), language(n, v, read("video", folder, "output", md) if md else ""),
                         title, status, when, f"video/{folder}/output/{folder}_{v}.mp4" if v in made else "",
                         f"video/{folder}/output/{md}" if md else "", claim.get("claimed", ""),
                         pub.get("youtube_id", ""), pub.get("tiktok_id", "") or pub.get("tiktok_study_lock_id", ""), note])
    return rows


def check_skills():
    real, linked = path(".claude", "skills"), path(".agents", "skills")
    for name in sorted(os.listdir(real)):
        if not os.path.isdir(os.path.join(real, name)):
            continue
        if not os.path.exists(os.path.join(real, name, "SKILL.md")):
            errors.append(f".claude/skills/{name}: pas de SKILL.md")
        if not os.path.exists(os.path.join(linked, name, "SKILL.md")):
            errors.append(f"{name}: pas de lien dans .agents/skills (Codex ne le voit pas)")
    for name in sorted(os.listdir(linked)):
        if not os.path.exists(os.path.join(linked, name)):
            errors.append(f".agents/skills/{name}: lien cassé")


def check_docs():
    """Every repository path quoted in the entry documents must exist."""
    for doc in ("AGENTS.md", "CLAUDE.md", "README.md", "tools/README.md", "docs/usine.md", "docs/meta-ads.md", "docs/skills.md", "docs/posting.md",
                "docs/pinterest.md", "docs/analyse.md"):
        if not os.path.exists(path(doc)):
            errors.append(f"{doc}: absent")
            continue
        for p in sorted(set(re.findall(r"`((?:docs|tools|brand|assets|video|\.claude|\.agents)/[\w./-]*\w/?)`", read(doc)))):
            if not re.search(r"video-N|AAAA|/out\b|/stills\b|/public/work\b|\.env", p) and not os.path.exists(path(p)):
                errors.append(f"{doc} cite `{p}`, qui n'existe pas")


def main():
    check_only = "--check" in sys.argv[1:]
    reg = register()
    check_register(reg)
    rows = inventory(reg)
    check_skills()
    check_docs()
    buf = io.StringIO()
    w = csv.writer(buf, lineterminator="\n")
    w.writerow(COLUMNS)
    w.writerows(rows)
    target = path("docs", "registre.csv")
    if check_only:
        if not os.path.exists(target) or read("docs", "registre.csv") != buf.getvalue():
            errors.append("docs/registre.csv n'est pas à jour : lancer `python3 tools/usine.py`")
    else:
        with open(target, "w", encoding="utf-8") as f:
            f.write(buf.getvalue())
    for n in notes:
        print("note   ", n)
    for e in errors:
        print("ERREUR ", e)
    count = {}
    for r in rows:
        count[r[6]] = count.get(r[6], 0) + 1
    print(f"{len({r[0] for r in rows})} vidéos, {len(rows)} versions : " + ", ".join(f"{v} {k}" for k, v in sorted(count.items(), key=lambda x: -x[1])))
    if not errors and not check_only:          # the public page follows every change of data (docs/dashboard.md)
        done = subprocess.run([sys.executable, path("tools", "dashboard.py")], capture_output=True, text=True)
        print(done.stdout.strip() or done.stderr.strip()[-600:])
        if done.returncode:
            errors.append("tools/dashboard.py a échoué : le tableau de bord n'est pas à jour")
    print("PASS" if not errors else f"{len(errors)} erreur(s)")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
