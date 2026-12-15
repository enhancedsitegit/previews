#!/usr/bin/env python3
"""Contact sheet + inventory for a business's photos.

Usage:
  python3 photo_sheet.py <photo-dir> <out-dir> [--logo <logo-file>] [--per-sheet 20]

Writes <out-dir>/photo-sheet-1.jpg (more pages if needed) with each photo numbered,
and prints a table: number, file, pixel size, orientation, file size, and the largest
CSS width it can be shown at and still look sharp on a 1.5x screen (width / 1.5).
With --logo, also prints the logo's main colours (hex and share), ignoring
near-white/near-transparent background pixels.

Look at the sheet yourself afterwards and write one line per usable photo describing
only what is visible.
"""
import argparse
import os
import sys

from PIL import Image, ImageDraw, ImageFont, ImageOps

EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp", ".tif", ".tiff", ".avif"}


def load_font(size):
    for path in (
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/Library/Fonts/Arial.ttf",
        "C:/Windows/Fonts/arial.ttf",
    ):
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def human(n):
    return f"{n/1024:.0f} KB" if n < 1024 * 1024 else f"{n/1024/1024:.1f} MB"


def logo_colours(path, k=6):
    im = Image.open(path).convert("RGBA")
    im.thumbnail((300, 300))
    px = []
    for r, g, b, a in im.getdata():
        if a < 128:
            continue
        if r > 242 and g > 242 and b > 242:  # white background
            continue
        px.append((r, g, b))
    if not px:
        return []
    tmp = Image.new("RGB", (len(px), 1))
    tmp.putdata(px)
    q = tmp.quantize(colors=k, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()
    counts = sorted(q.getcolors(), reverse=True)
    total = sum(c for c, _ in counts)
    out = []
    for c, idx in counts:
        r, g, b = pal[idx * 3: idx * 3 + 3]
        out.append((f"#{r:02X}{g:02X}{b:02X}", c / total))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("photo_dir")
    ap.add_argument("out_dir")
    ap.add_argument("--logo")
    ap.add_argument("--per-sheet", type=int, default=20)
    a = ap.parse_args()

    files = sorted(
        f for f in os.listdir(a.photo_dir)
        if os.path.splitext(f)[1].lower() in EXTS and not f.startswith(".")
    )
    if not files:
        sys.exit(f"No images found in {a.photo_dir}")
    os.makedirs(a.out_dir, exist_ok=True)

    rows = []
    thumbs = []
    for i, f in enumerate(files, 1):
        p = os.path.join(a.photo_dir, f)
        try:
            im = Image.open(p)
            im = ImageOps.exif_transpose(im)
            w, h = im.size
        except Exception as e:  # unreadable file
            print(f"{i:>3}  {f}  UNREADABLE ({e})")
            continue
        orient = "landscape" if w > h * 1.15 else "portrait" if h > w * 1.15 else "square"
        maxw = int(w / 1.5)
        note = ""
        if maxw < 360:
            note = "small: thumbnail/inline only"
        elif maxw < 640:
            note = "medium: up to a half-width slot"
        rows.append((i, f, w, h, orient, os.path.getsize(p), maxw, note))
        t = im.convert("RGB")
        t.thumbnail((360, 270))
        thumbs.append((i, f, w, h, t))

    print(f"{'#':>3}  {'file':<44} {'size':>11}  {'shape':<9} {'bytes':>8}  {'max CSS width @1.5x':>19}  note")
    for i, f, w, h, o, b, mw, note in rows:
        print(f"{i:>3}  {f[:44]:<44} {f'{w}x{h}':>11}  {o:<9} {human(b):>8}  {f'{mw}px':>19}  {note}")
    print("\nHero candidates need max CSS width >= the hero slot (often 560-720px on desktop);"
          " smaller photos can still lead on phones (~360-400px).")

    # sheets
    font = load_font(18)
    small = load_font(13)
    cols, cw, ch, pad, lab = 4, 360, 270, 14, 40
    per = max(1, a.per_sheet)
    for s in range(0, len(thumbs), per):
        chunk = thumbs[s:s + per]
        nrows = (len(chunk) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * (cw + pad) + pad, nrows * (ch + lab + pad) + pad), "#EDEDED")
        dr = ImageDraw.Draw(sheet)
        for k, (i, f, w, h, t) in enumerate(chunk):
            x = pad + (k % cols) * (cw + pad)
            y = pad + (k // cols) * (ch + lab + pad)
            sheet.paste(t, (x + (cw - t.width) // 2, y + (ch - t.height) // 2))
            dr.rectangle([x, y, x + 34, y + 26], fill="#111")
            dr.text((x + 6, y + 3), str(i), fill="#fff", font=font)
            dr.text((x, y + ch + 4), f[:42], fill="#222", font=small)
            dr.text((x, y + ch + 21), f"{w}x{h}  max {int(w/1.5)}px", fill="#555", font=small)
        out = os.path.join(a.out_dir, f"photo-sheet-{s // per + 1}.jpg")
        sheet.save(out, quality=85)
        print(f"wrote {out}")

    if a.logo:
        print("\nLogo colours (share of non-background pixels):")
        for hx, share in logo_colours(a.logo):
            print(f"  {hx}  {share:5.1%}")


if __name__ == "__main__":
    main()
