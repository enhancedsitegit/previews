#!/usr/bin/env python3
"""Count what customers actually say in their reviews.

Usage:
  python3 review_tally.py <reviews.json|reviews.csv|reviews.md> \
      [--themes "fast:quick|fast|same day;price:price|fair|cost"] \
      [--names] [--exclude "Words From The Business Name"] [--phrases] [--samples 2]

Input:
  JSON  a list of objects; text in "text" (or "review"/"comment"/"body"),
        optional "rating"/"stars", "date", "name"/"author", "source".
  CSV   the same column names in a header row.
  MD/TXT reviews separated by a line containing only "---"; optional lines
        "Name: …", "Date: …", "Rating: 5", "Source: …" at the top of each block.

Prints: how many reviews and their date range, the rating spread, then
  --themes   count + share of reviews that mention each theme (regex alternatives,
             case-insensitive, word-start match: "car" also counts "care", so write
             "car\b" for the whole word), with sample sentences and first/last dates;
  --dump F   write every matching review under each theme to F, to spot-check counts;
  --names    capitalised first names that recur across reviews (likely staff), with counts;
  --phrases  the most repeated 2-3 word phrases (minus filler).
Read 15-20 reviews yourself first, then choose themes from what you read; the counts tell
you how common each one is, not what matters.
"""
import argparse
import collections
import csv
import json
import os
import re
import sys

TEXT_KEYS = ("text", "review", "comment", "body", "content")
STOP = set("""a an the and or but so of to in on at for with from by is are was were be been it its this that
these those i me my we our us you your they them their he she his her him as if then than too very just
really also not no yes do did does done have has had will would can could should all any some more most
much many one two get got go went come came there here what when where who how which about after before
again out up down over into only own same such both each few other off once while because until s t
dont didnt cant wont im ive theyre youre were weve thats theres it's i'm i've don't didn't can't won't""".split())

NOT_NAMES = set("""I The They He She We It This That My Our Their His Her You Your Very Great Highly Thank Thanks
Would Will Can Could Best Excellent Amazing Awesome Wonderful Fantastic Good Nice Perfect Super Recommend
Always Never Everyone Everything Overall Absolutely Definitely Once After Before When Then Also And But So
Mr Mrs Ms Dr Sir Google Yelp Facebook Monday Tuesday Wednesday Thursday Friday Saturday Sunday January
February March April May June July August September October November December Christmas Thanksgiving
Five Star Stars Service Company Team Staff Office If What Not Just Even Since Within From Had Has Have
Love Loved Happy Glad Quick Fast Professional Friendly Prompt""".split())


def load(path):
    ext = os.path.splitext(path)[1].lower()
    out = []
    if ext == ".json":
        data = json.load(open(path, encoding="utf-8"))
        if isinstance(data, dict):
            data = data.get("reviews") or data.get("items") or list(data.values())[0]
        for r in data:
            if isinstance(r, str):
                out.append({"text": r})
            else:
                out.append(norm(r))
    elif ext == ".csv":
        for r in csv.DictReader(open(path, encoding="utf-8")):
            out.append(norm({k.lower().strip(): v for k, v in r.items()}))
    else:
        block = []
        for line in open(path, encoding="utf-8").read().split("\n") + ["---"]:
            if line.strip() == "---":
                if any(x.strip() for x in block):
                    out.append(parse_block(block))
                block = []
            else:
                block.append(line)
    return [r for r in out if r.get("text")]


def norm(r):
    g = lambda *ks: next((r[k] for k in ks if k in r and r[k] not in (None, "")), "")
    rating = g("rating", "stars", "score")
    try:
        rating = float(rating) if rating != "" else None
    except ValueError:
        rating = None
    return {"text": str(g(*TEXT_KEYS)), "rating": rating, "date": fmt_date(g("date", "published_at", "published", "time", "created_at")),
            "name": str(g("name", "author", "reviewer", "reviewer_name", "author_name")),
            "source": str(g("supplier", "source", "site")),
            "count_only": str(r.get("count_only", "")).lower() in ("true", "1", "yes")}


def fmt_date(v):
    """Unix seconds/ms -> YYYY-MM-DD; ISO strings -> first 10 chars; anything else as given."""
    if v in (None, ""):
        return ""
    try:
        x = float(v)
        if x > 1e11:
            x /= 1000
        if x > 1e8:
            import datetime
            return datetime.datetime.fromtimestamp(x, datetime.timezone.utc).strftime("%Y-%m-%d")
    except (TypeError, ValueError):
        pass
    v = str(v)
    return v[:10] if re.match(r"\d{4}-\d{2}-\d{2}", v) else v


def parse_block(lines):
    meta, body = {}, []
    for ln in lines:
        m = re.match(r"^\s*(name|author|date|rating|stars|source)\s*:\s*(.+)$", ln, re.I)
        if m and not body:
            meta[m.group(1).lower()] = m.group(2).strip()
        else:
            body.append(ln)
    meta["text"] = "\n".join(body).strip()
    return norm(meta)


def sentences(t):
    # don't split after titles, so "Dr. Lee" stays in one sentence
    return [s.strip() for s in re.split(r"(?<!\bDr\.)(?<!\bMr\.)(?<!\bMs\.)(?<!\bMrs\.)(?<!\bSt\.)(?<=[.!?])\s+|\n+", t)
            if len(s.strip()) > 12]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("file")
    ap.add_argument("--themes", default="")
    ap.add_argument("--names", action="store_true")
    ap.add_argument("--phrases", action="store_true")
    ap.add_argument("--samples", type=int, default=2)
    ap.add_argument("--dump", default="", help="write every matching review under each theme to this file, to spot-check counts")
    ap.add_argument("--exclude", default="", help="words to ignore as names, e.g. the business name")
    a = ap.parse_args()

    revs = load(a.file)
    # the same review copied twice (a testimonial on their site that is also on Google) counts once: keep the dated copy
    key = lambda r: re.sub(r"[^a-z0-9]+", " ", r["text"].lower()).strip()[:80]
    kept, dropped = {}, 0
    for r in sorted(revs, key=lambda r: (not r["date"], r.get("count_only", False))):
        k = key(r)
        if k in kept or any(k and (k.startswith(o) or o.startswith(k)) and min(len(k), len(o)) >= 40 for o in kept):
            dropped += 1
            continue
        kept[k] = r
    revs = list(kept.values())
    n = len(revs)
    if not n:
        sys.exit("No reviews with text found.")
    print(f"{n} reviews with text" + (f" ({dropped} duplicate cop{'y' if dropped == 1 else 'ies'} left out)" if dropped else ""))
    dates = sorted(r["date"] for r in revs if r["date"])
    if dates:
        print(f"dates (as given, sorted as text): {dates[0]} … {dates[-1]}")
    ratings = [r["rating"] for r in revs if r["rating"] is not None]
    if ratings:
        c = collections.Counter(int(round(x)) for x in ratings)
        print("ratings: " + ", ".join(f"{k}★ {c[k]}" for k in sorted(c, reverse=True))
              + f"  (mean {sum(ratings)/len(ratings):.2f} of these {len(ratings)}; not the business's overall rating)")
    lens = sorted(len(r["text"].split()) for r in revs)
    print(f"length in words: median {lens[len(lens)//2]}, longest {lens[-1]}")

    if a.themes:
        print("\nTHEMES (share of reviews mentioning it)")
        # "name:alt|alt;name:alt" — or a plain list ("price, cost, lee"), where each word is its own theme
        parts = a.themes.split(";") if (";" in a.themes or ":" in a.themes) else a.themes.split(",")
        shown, dump = 0, []
        for part in [p for p in parts if p.strip()]:
            name, colon, alts = part.partition(":")
            alts = [x.strip() for x in (alts if colon else name).split("|") if x.strip()]
            if not alts:
                continue
            shown += 1
            rx = re.compile(r"\b(" + "|".join(re.escape(x) if not re.search(r"[\\\[\](){}.*+?^$]", x) else x
                                              for x in alts) + r")", re.I)
            hits = [r for r in revs if rx.search(r["text"])]
            ds = sorted(r["date"] for r in hits if re.match(r"\d{4}-\d{2}", r["date"] or ""))
            span = f"  {ds[0][:7]} to {ds[-1][:7]}" if ds else ""
            print(f"  {name.strip():<18} {len(hits):>4}  {len(hits)/n:6.1%}{span}")
            dump.append((name.strip(), rx, hits))
            for r in hits[:a.samples]:
                s = next((s for s in sentences(r["text"]) if rx.search(s)), r["text"][:160])
                who = f" ({r['name']}{', ' + r['date'] if r['date'] else ''})" if r["name"] else ""
                print(f"      “{s[:220]}”{who}")
        if not shown:
            print('  (no themes understood: use --themes "name:word|word;name:word")')
        elif a.dump:
            with open(a.dump, "w", encoding="utf-8") as f:
                for name, rx, hits in dump:
                    f.write(f"\n===== {name} ({len(hits)})\n")
                    for r in hits:
                        t = rx.sub(lambda m: "[" + m.group(0) + "]", r["text"].replace("\n", " "))
                        stars = "" if r["rating"] is None else f"{r['rating']:g}★ "
                        f.write(f"- {r['date']} {stars}{r['name']}: {t}\n")
            print(f"  every match, with the matched words in [brackets], is in {a.dump}: skim it before citing a count")
        else:
            print("  (a theme word can count the wrong meaning: run with --dump hits.txt and skim before citing a count)")

    if a.names:
        print("\nNAMES mentioned in 2+ reviews (check each one is staff, not the reviewer, a place or a brand)")
        excl = {w.lower() for w in re.findall(r"[A-Za-z]+", a.exclude)}
        lower_seen, cap_seen = collections.Counter(), collections.Counter()
        for r in revs:
            lower_seen.update(re.findall(r"\b[a-z][a-z]+\b", r["text"]))
            cap_seen.update(w.lower() for w in re.findall(r"\b[A-Z][a-z]+\b", r["text"]))
        cnt = collections.Counter()
        for r in revs:
            reviewer = {w.lower() for w in r["name"].split()} if r["name"] else set()
            found = set()
            for w in re.findall(r"\b([A-Z][a-z]{1,12})\b", r["text"]):
                lw = w.lower()
                if w in NOT_NAMES or lw in excl or lw in reviewer or lw in STOP:
                    continue
                # an ordinary word that sometimes starts a sentence is written in lowercase more often
                # than capitalised; a name typed lowercase now and then ("dr lee") still counts
                if lower_seen[lw] >= 2 and lower_seen[lw] >= cap_seen[lw]:
                    continue
                found.add(w)
            cnt.update(found)
        for w, c in cnt.most_common(25):
            if c >= 2:
                print(f"  {w:<14} {c:>4}  {c/n:6.1%}")

    if a.phrases:
        print("\nREPEATED PHRASES")
        grams = collections.Counter()
        for r in revs:
            words = re.findall(r"[a-z']+", r["text"].lower())
            seen = set()
            for k in (2, 3):
                for i in range(len(words) - k + 1):
                    g = words[i:i + k]
                    if g[0] in STOP or g[-1] in STOP:
                        continue
                    seen.add(" ".join(g))
            grams.update(seen)
        for g, c in grams.most_common(30):
            if c >= 2:
                print(f"  {g:<32} {c:>4}")


if __name__ == "__main__":
    main()
