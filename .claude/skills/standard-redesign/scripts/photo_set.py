#!/usr/bin/env python3
"""
Treat a business's photos as one set: crop, correct and export them the same way.

Usage:
  python3 photo_set.py <photo-dir> <out-dir> --plan photos.json [--sheet [PATH]]

photos.json maps each source file to its treatment:
  {
    "work-detail.jpg": {"name": "detail", "ratio": "4:5", "focus": [0.45, 0.5], "widths": [480, 720]},
    "showroom.jpg": {"name": "showroom", "ratio": "3:2", "correct": false},
    "old-shop.jpg": {"name": "old-shop", "ratio": "3:2", "mono": true},
    "shop-wide":    {"src": "shop.jpg", "name": "shop-wide", "ratio": "16:9"},
    "shop-tall":    {"src": "shop.jpg", "name": "shop-tall", "ratio": "4:5", "focus": [0.6, 0.5]}
  }

  src      the source file, when the key is a label (two crops of one photo)
  ratio    "w:h" crop around the focus point ("orig" keeps the frame)
  focus    [x, y] from 0 to 1, the point to keep in view (default centre)
  crop     [left, top, right, bottom] from 0 to 1, cut to first, to come in
           closer than the ratio alone would (ratio and focus then apply to it)
  widths   output widths in px; any wider than the cropped file are replaced
           by the crop's own width, so a photo is never enlarged (default: the
           cropped width only)
  correct  gentle exposure and white-balance correction (default true).
           Turn it off if it visibly changes the colour of the work itself.
  strength 0 to 1, how far the white balance moves toward neutral (default 0.35)
  mono     convert to a warm monochrome (archive photos only)
  quality  WebP quality (default 80)

Every output is named <name>-<width>.webp, so adding a width later never renames a file.
It prints each output with its size and the widest CSS slot it can fill
(file width / 1.5), and with --sheet writes a contact sheet showing the whole
set at one height, so you can check it reads as one shoot. The sheet goes to
PATH, or to sheet.jpg in the current folder (your working folder), never into
the delivered images.

Correction is not retouching: exposure and white balance only. Nothing is
added, removed or recoloured.
"""
import argparse
import json
import os
import sys

from PIL import Image, ImageOps, ImageStat


def crop_ratio(img, ratio, focus):
    if ratio in (None, "orig"):
        return img
    rw, rh = (float(x) for x in ratio.split(":"))
    w, h = img.size
    target = rw / rh
    if w / h > target:  # too wide: crop width
        nw = int(round(h * target))
        cx = focus[0] * w
        left = int(round(min(max(cx - nw / 2, 0), w - nw)))
        return img.crop((left, 0, left + nw, h))
    nh = int(round(w / target))
    cy = focus[1] * h
    top = int(round(min(max(cy - nh / 2, 0), h - nh)))
    return img.crop((0, top, w, top + nh))


def correct(img, strength):
    # Exposure: stretch levels, clipping at most 0.5% at each end.
    img = ImageOps.autocontrast(img, cutoff=0.5, preserve_tone=True)
    # White balance: move each channel's mean part of the way toward grey.
    r, g, b = ImageStat.Stat(img).mean[:3]
    grey = (r + g + b) / 3
    gains = [1 + strength * (grey / max(c, 1) - 1) for c in (r, g, b)]
    gains = [min(max(x, 0.85), 1.15) for x in gains]
    chans = [c.point(lambda v, k=k: min(255, int(v * k))) for c, k in zip(img.split()[:3], gains)]
    return Image.merge("RGB", chans)


def warm_mono(img):
    g = ImageOps.grayscale(img)
    g = ImageOps.autocontrast(g, cutoff=0.5)
    return ImageOps.colorize(g, black="#231c18", white="#f4ecdf", mid="#8c7a68")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("src")
    ap.add_argument("out")
    ap.add_argument("--plan", required=True)
    ap.add_argument("--sheet", nargs="?", const="sheet.jpg", default=None)
    a = ap.parse_args()

    plan = json.load(open(a.plan))
    os.makedirs(a.out, exist_ok=True)
    made = []
    last_of = {}
    print(f"{'output':34} {'size':>10} {'KB':>5} {'max CSS @1.5x':>14}")
    for key, p in plan.items():
        src = p.get("src", key)
        path = os.path.join(a.src, src)
        if not os.path.exists(path):
            print(f"missing: {path}", file=sys.stderr)
            continue
        img = Image.open(path)
        img = ImageOps.exif_transpose(img).convert("RGB")
        if p.get("crop"):
            l, t, r, b = p["crop"]
            if not (0 <= l < r <= 1 and 0 <= t < b <= 1):
                sys.exit(f'{src}: "crop" is [left, top, right, bottom], each from 0 to 1')
            img = img.crop((round(l * img.width), round(t * img.height), round(r * img.width), round(b * img.height)))
        img = crop_ratio(img, p.get("ratio"), p.get("focus", [0.5, 0.5]))
        if p.get("mono"):
            img = warm_mono(img)
        elif p.get("correct", True):
            img = correct(img, p.get("strength", 0.35))
        name = p.get("name") or os.path.splitext(key)[0]
        widths = sorted(set(p.get("widths") or [img.width]))
        usable = [w for w in widths if w <= img.width]
        if len(usable) < len(widths) and img.width not in usable:
            usable.append(img.width)  # the widest honest file instead of nothing
        for w in usable:
            h = round(img.height * w / img.width)
            out = img if w == img.width else img.resize((w, h), Image.LANCZOS)
            fn = os.path.join(a.out, f"{name}-{w}.webp")
            out.save(fn, "WEBP", quality=p.get("quality", 80), method=6)
            made.append(fn)
            last_of[name] = fn  # the widest file of this entry, for the sheet
            print(f"{os.path.basename(fn):34} {f'{w}x{h}':>10} {os.path.getsize(fn)//1024:>5} {int(w/1.5):>12}px")
        skipped = [w for w in widths if w > img.width]
        if skipped:
            print(f"  {name}: {skipped} is wider than the {img.width}px crop, so it was written at {img.width}px instead (never enlarged)")

    if a.sheet and made:
        H = 260
        thumbs = []
        for fn in last_of.values():  # one thumbnail per entry, whatever its widths
            im = Image.open(fn)
            thumbs.append(im.resize((max(1, round(im.width * H / im.height)), H)))
        cols, rows, x, row = [], [], 0, []
        for t in thumbs:
            if x + t.width > 1600 and row:
                rows.append(row)
                row, x = [], 0
            row.append(t)
            x += t.width + 10
        rows.append(row)
        sheet = Image.new("RGB", (1600, len(rows) * (H + 10) + 10), "#eeeeee")
        y = 10
        for r in rows:
            x = 10
            for t in r:
                sheet.paste(t, (x, y))
                x += t.width + 10
            y += H + 10
        dest = a.sheet
        if os.path.abspath(os.path.dirname(os.path.abspath(dest))) == os.path.abspath(a.out):
            dest = "sheet.jpg"  # never inside the delivered images
        sheet.save(dest, quality=85)
        print("wrote", os.path.abspath(dest))


if __name__ == "__main__":
    main()
