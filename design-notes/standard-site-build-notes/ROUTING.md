# Routing plan (all three sites)

**Decision:** real URLs, built statically. Hash routes go away.

- Source lives in `standard-site-build/source/<site>/`: `layout.html` (head, header, footer), one `<route>.html` body per page, and `routes.json` (path, title, meta description, H1, canonical, og:image, JSON-LD extras).
- `standard-site-build/build.py` writes `standard-site-previews/<site>/index.html` and `standard-site-previews/<site>/<route>/index.html` (for example `/standard-site-previews/jt-burke-roofing/roofing/`). Each page gets its own `<title>`, meta description, canonical, og:title, og:description, og:image (1200×630, designed per site) and a single H1. GitHub Pages serves them as-is, with no server.
- Old `#/route` links: a 3-line script on each site's index redirects `#/roofing` to `roofing/`, so nothing shared breaks.
- Route change: a cross-document View Transition (`@view-transition{navigation:auto}`) crossfade, with each site's own timing. It's off under reduced motion, and browsers without support simply load the page.
- Preview only (on the LAUNCH.md checklist): `noindex`, the robots.txt Disallow, and the "forms don't send" note.
