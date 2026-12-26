#!/usr/bin/env python3
"""Check every quote on the page against the reviews, word for word.

Usage:
  python3 verify_quotes.py <reviews.json|reviews.csv|reviews.md> <index.html> [--also facts.md press.md ...]

What counts as a quote: every <blockquote>, every <q>, and every element with a
data-quote attribute. Text inside <cite>, <footer> or <figcaption> within a quote is
treated as attribution, not as quoted words. Put every review quote in one of these,
including short ones inside a bio or a caption, so this script can find it.

For each quote it:
  - splits it at "…" (or "...") into fragments and finds the one review that holds all
    of them, in order. Curly versus straight quotes, dash style, spacing and non-breaking
    spaces don't count as changes. Neither does an apostrophe restored where the source
    system dropped it ("I m" -> "I’m"), but that is reported, so you can say so on the page;
  - checks that the reviewer's name and the review's year appear next to the quote
    (in the same figure/article/li/blockquote, its parent, or the two elements after it);
  - prints the review's rating, so a low-star review is never shown with five stars.
Owner replies stored on a review (reply, reply_name, reply_date) are checked the same way,
with the name the reply is signed with. A quote found only in reviews marked
"count_only": true (copies kept for counting themes) fails.
Quotes not found in the reviews are looked up in the --also files (the business's own
words, press). Those get no attribution check: check the attribution by hand.
Finally it lists curly-quoted text of six words or more that is NOT inside a quote
element, so nothing quoted escapes the check. Quoted text that isn't anyone's words
(a search phrase, a page title in the pitch) goes in an element with data-phrase.

Exit code 1 if any quote fails.
"""
import argparse
import difflib
import html
import json
import os
import re
import sys
import unicodedata
from html.parser import HTMLParser

sys.dont_write_bytecode = True  # keep the skill folder clean
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from review_tally import load  # noqa: E402  same folder; reads JSON, CSV or MD reviews

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
BLOCK = {"p", "div", "li", "ul", "ol", "br", "h1", "h2", "h3", "h4", "h5", "h6", "figure", "figcaption", "blockquote",
         "article", "section", "footer", "header", "dt", "dd", "dl", "td", "th", "tr", "table", "cite", "span"}
ATTRIB = {"cite", "footer", "figcaption"}
CONTAINERS = {"figure", "article", "li", "aside"}


class Node:
    def __init__(self, tag, attrs, parent):
        self.tag, self.attrs, self.parent, self.kids = tag, dict(attrs), parent, []


class Tree(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("#root", [], None)
        self.cur = self.root
        self.skip = 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style", "template"):
            self.skip += 1
            return
        if self.skip:
            return
        n = Node(tag, attrs, self.cur)
        self.cur.kids.append(n)
        if tag not in VOID:
            self.cur = n

    def handle_endtag(self, tag):
        if tag in ("script", "style", "template"):
            self.skip = max(0, self.skip - 1)
            return
        if self.skip:
            return
        n = self.cur
        while n is not None and n.tag != tag:
            n = n.parent
        if n is not None and n.parent is not None:
            self.cur = n.parent

    def handle_data(self, data):
        if not self.skip:
            self.cur.kids.append(data)


def text(n, skip_attrib=False, skip_phrase=False):
    out = []
    for k in n.kids:
        if isinstance(k, str):
            out.append(k)
        elif (skip_attrib and k.tag in ATTRIB) or (skip_phrase and "data-phrase" in k.attrs):
            continue
        else:
            t = text(k, skip_attrib, skip_phrase)
            out.append(f" {t} " if k.tag in BLOCK else t)
    return re.sub(r"\s+", " ", "".join(out)).strip()


def walk(n):
    for k in n.kids:
        if not isinstance(k, str):
            yield k
            yield from walk(k)


def is_quote(n):
    return n.tag in ("blockquote", "q") or "data-quote" in n.attrs


def ancestors(n):
    p = n.parent
    while isinstance(p, Node):
        yield p
        p = p.parent


def inside_quote(n):
    p = n.parent
    while p is not None:
        if isinstance(p, Node) and is_quote(p):
            return True
        p = p.parent
    return False


def norm(s):
    s = unicodedata.normalize("NFKC", html.unescape(s)).replace("\xa0", " ")
    s = s.translate(str.maketrans({"’": "'", "‘": "'", "`": "'", "“": '"', "”": '"', "–": "-", "—": "-", "‑": "-"}))
    return re.sub(r"\s+", " ", s).strip()


def fragments(q):
    q = norm(q).strip(' "\'')
    parts = re.split(r"…|\.\.\.+", q.replace("…", "…"))
    return [p.strip(" ,;:") for p in parts if len(p.strip(" .,;:")) >= 3]


def find_in(frags, src):
    """Return (ok, repaired) if all fragments occur in order in src."""
    pos, repaired = 0, False
    for f in frags:
        f2 = f.rstrip(".!?")  # a fragment may end where the page closed the sentence early
        i = src.find(f2, pos)
        if i >= 0:
            pos = i + len(f2)
            continue
        rx = re.escape(f2).replace("'", "(?:'|\\s|)").replace("\\ ", "\\s+")
        m = re.compile(rx).search(src, pos)
        if not m:
            return False, False
        repaired, pos = True, m.end()
    return True, repaired


def context(n):
    """Text around a quote where its attribution should be."""
    parts, c = [], n.parent
    for _ in range(4):  # nearest card-like container
        if c is None or not isinstance(c, Node):
            break
        if c.tag in CONTAINERS:
            parts.append(text(c))
            break
        c = c.parent
    par = n.parent
    parts.append(text(par))
    sib = [k for k in par.kids if isinstance(k, Node)]
    if n in sib:
        i = sib.index(n)
        parts += [text(k) for k in sib[i + 1:i + 3]]
    parts += [text(k) for k in walk(n) if k.tag in ATTRIB]
    return " ".join(parts)


def closest(frag, reviews):
    best, score = None, 0
    for r in reviews:
        m = difflib.SequenceMatcher(None, frag, r["_n"], autojunk=False).find_longest_match(0, len(frag), 0, len(r["_n"]))
        if m.size > score:
            best, score = (r, m), m.size
    return best


def owner_replies(path):
    """Owner replies stored on a review as reply / reply_name / reply_date (gather.md step 6)."""
    if not path.lower().endswith(".json"):
        return []
    data = json.load(open(path, encoding="utf-8"))
    if isinstance(data, dict):
        data = data.get("reviews") or data.get("items") or list(data.values())[0]
    out = []
    for r in data:
        if isinstance(r, dict) and (r.get("reply") or r.get("owner_reply")):
            out.append({"text": r.get("reply") or r.get("owner_reply"), "name": r.get("reply_name") or "",
                        "date": r.get("reply_date") or r.get("date") or "", "rating": None})
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("reviews")
    ap.add_argument("page")
    ap.add_argument("--also", nargs="*", default=[], help="other sources for quotes that aren't reviews: facts, press")
    a = ap.parse_args()

    reviews = load(a.reviews) + owner_replies(a.reviews)
    for r in reviews:
        r["_n"] = norm(r["text"])
    others = [(os.path.basename(p), norm(open(p, encoding="utf-8").read())) for p in a.also]
    t = Tree()
    t.feed(open(a.page, encoding="utf-8").read())

    quotes = [n for n in walk(t.root) if is_quote(n) and not inside_quote(n)]
    fails = warns = repaired_n = 0
    print(f"{len(quotes)} quote elements on the page; {len(reviews)} reviews loaded\n")
    for n in quotes:
        q = text(n, skip_attrib=True)
        fr = fragments(q)
        short = (q[:70] + "…") if len(q) > 70 else q
        if not fr:
            continue
        hits = []
        for r in reviews:
            ok, rep = find_in(fr, r["_n"])
            if ok:
                hits.append((r, rep))
        if not hits:
            src = next((name for name, body in others if find_in(fr, body)[0]), None)
            if src:
                print(f"OK      from {src} (not a review: check its attribution by hand)\n        {short}")
                continue
            fails += 1
            bad = next((f for f in fr if not any(find_in([f], r["_n"])[0] for r in reviews)), fr[0])
            print(f"FAIL    not found word for word in any review\n        {short}\n        first fragment that doesn't match: “{bad[:90]}”")
            c = closest(bad, reviews)
            if c:
                r, m = c
                lo = max(0, m.b - 40)
                print(f"        closest: {r.get('name') or '?'} {r.get('date') or ''}: …{r['_n'][lo:m.b + m.size + 60]}…")
            continue
        if all(h[0].get("count_only") for h in hits):
            fails += 1
            r = hits[0][0]
            print(f"FAIL    from a review marked count_only (copied without its date): count it, don't quote it\n        {r.get('name') or '(no name)'}: {short}")
            continue
        hits = [h for h in hits if not h[0].get("count_only")]
        ctx = context(n)
        # prefer the review whose name sits next to the quote
        hits.sort(key=lambda h: (not (h[0].get("name") and h[0]["name"] in ctx)))
        r, rep = hits[0]
        name, date, rating = r.get("name") or "", r.get("date") or "", r.get("rating")
        year = date[:4] if re.match(r"\d{4}", date) else ""
        notes = []
        if rep:
            repaired_n += 1
            notes.append("apostrophes restored where the source dropped them: say so in the note beside the reviews")
        if name and not re.search(r"(?<!\w)" + re.escape(name) + r"(?!\w)", ctx, re.I):
            notes.append(f"the name “{name}” isn't next to the quote")
        if year and year not in ctx:
            notes.append(f"the year {year} isn't next to the quote")
        if rating is not None and rating < 4:
            notes.append(f"this review is {rating:g}★: never show it with five stars")
        if len(hits) > 1:
            notes.append(f"the same words appear in {len(hits)} reviews; matched {name} {date}")
        warn = any("isn't next" in x or "★" in x for x in notes)
        warns += warn
        tag = "WARN" if warn else "OK"
        stars = f" {rating:g}★" if rating is not None else ""
        print(f"{tag:<7} {name or '(no name)'} {date}{stars}\n        {short}")
        for x in notes:
            print(f"        - {x}")

    # curly-quoted text that no quote element covers
    stray, seen = [], set()
    LEAF = {"p", "li", "dd", "td", "figcaption", "h1", "h2", "h3", "h4", "h5", "h6", "div", "span", "a", "strong", "em"}
    HAS_BLOCK = {"p", "li", "div", "ul", "ol", "figure", "blockquote", "section", "article", "dl", "table"}
    for n in walk(t.root):
        if n.tag not in LEAF or is_quote(n) or inside_quote(n) or any(k.tag in HAS_BLOCK or is_quote(k) for k in walk(n)):
            continue
        if "data-phrase" in n.attrs or any("data-phrase" in a.attrs for a in ancestors(n)):
            continue
        for m in re.finditer(r"“([^”]{20,})”", text(n, skip_phrase=True)):
            if len(m.group(1).split()) >= 6 and m.group(1) not in seen:
                seen.add(m.group(1))
                stray.append(m.group(1))
    if stray:
        print("\nQuoted text outside <blockquote>, <q> or [data-quote], so it wasn't checked:")
        for s in stray:
            fr = fragments(s)
            r = next((r for r in reviews if find_in(fr, r["_n"])[0]), None)
            where = f"matches {r.get('name')} {r.get('date')}: wrap it in <q> so its attribution is checked" if r else \
                "not in the reviews: if it's the owner's or the press's words, check it against the facts by hand"
            print(f"  “{s[:80]}{'…' if len(s) > 80 else ''}”\n    {where}")
        warns += len(stray)

    print(f"\n{len(quotes)} checked: {fails} failed, {warns} warnings, {repaired_n} with restored apostrophes.")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
