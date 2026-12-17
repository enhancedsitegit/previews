#!/usr/bin/env python3
"""Build static, real-URL pages for each preview site.

standard-site-build/source/<site>/legacy.html  the single-file site (all routes as data-page blocks)
standard-site-build/source/<site>/home.html    optional new homepage (full document); if missing the
                              legacy home block is used
Outputs  standard-site-previews/<site>/index.html, standard-site-previews/<site>/<route>/index.html,
         standard-site-previews/<site>/404.html, standard-site-previews/<site>/sitemap.xml, and the root 404.html.
Run:  python3 standard-site-build/build.py
"""
import json, os, re, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://enhancedsitegit.github.io/previews'
GROUP = 'standard-site-previews'          # sites are published at /previews/standard-site-previews/<site>/
SRC = os.path.join(ROOT, 'standard-site-build', 'source')

SITES = {
    'jt-burke-roofing': {'tag': 'main', 'name': 'J.T. Burke & Sons', 'router': 'show',
            'ld': {"@context": "https://schema.org", "@type": "RoofingContractor",
                   "name": "J.T. Burke & Sons", "telephone": "+1-860-289-9381",
                   "foundingDate": "1985",
                   "address": {"@type": "PostalAddress", "streetAddress": "1041 New Britain Ave",
                               "addressLocality": "West Hartford", "addressRegion": "CT",
                               "postalCode": "06110", "addressCountry": "US"},
                   "areaServed": ["West Hartford", "Berlin", "Avon", "Farmington", "West Haven", "Connecticut"]}},
    'elite-heating-air': {'tag': 'article', 'name': 'Elite Heating & Air Conditioning', 'router': 'route'},
    'first-choice-lawn-tree': {'tag': 'div', 'name': 'First Choice Lawn & Tree Service', 'router': 'go'},
}

PAGE_RE = r'<%s\b[^>]*\bdata-page="([^"]*)"[^>]*>'


def block_end(s, start, tag):
    """Index just past the element that opens at `start` (balanced scan)."""
    pat = re.compile(r'<(/?)%s\b[^>]*>' % tag)
    depth = 0
    for m in pat.finditer(s, start):
        depth += -1 if m.group(1) else 1
        if depth == 0:
            return m.end()
    raise ValueError('unbalanced ' + tag)


def pages_of(s, tag):
    out = []
    for m in re.finditer(PAGE_RE % tag, s):
        out.append((m.group(1), m.start(), block_end(s, m.start(), tag)))
    return out


def rewrite_links(s, prefix):
    def f(m):
        r = m.group(2)
        if r in ('', '/'):
            url = prefix or './'
        else:
            q = ''
            if '?' in r:
                r, q = r.split('?', 1)
                q = '?' + q
            url = prefix + r.strip('/') + '/' + q
        return m.group(1) + url + '"'
    s = re.sub(r'(href=")#/([^"]*)"', f, s)
    s = re.sub(r'(href=")#"(?=[^>]*class="[^"]*\b(?:logo|brand)\b)', lambda m: m.group(1) + (prefix or './') + '"', s)
    return s


def rewrite_assets(s, prefix):
    if not prefix:
        return s
    s = re.sub(r'((?:src|href|poster)=")(img/)', r'\1' + prefix + r'\2', s)
    s = re.sub(r'(srcset=")([^"]*)', lambda m: m.group(1) + re.sub(r'(^|,\s*)(img/)', r'\1' + prefix + r'\2', m.group(2)), s)
    s = re.sub(r"url\((['\"]?)img/", r"url(\1" + prefix + "img/", s)
    return s


def optimize_images(doc, site):
    """R9 speed: no upscaled -hd candidates (phones picked them at 3x the bytes for no real detail);
    photos and the FC logo served as WebP where a .webp sits next to the original (OG images stay JPEG,
    they're only in content= attributes); the first photo in <main> gets fetchpriority=high; a hero
    preload points at the same file its <img> uses, so nothing downloads twice."""
    imgdir = os.path.join(ROOT, GROUP, site, 'img')
    def drop_hd(m):
        c = [x.strip() for x in m.group(2).split(',') if x.strip() and '-hd.' not in x]
        if len(c) == 1:
            return ''  # one candidate: src says it all
        return m.group(1) + ', '.join(c) + '"'
    doc = re.sub(r'( srcset=")([^"]*)"', drop_hd, doc)
    doc = re.sub(r'(<img\b[^>]*?) sizes="[^"]*"(?![^>]*srcset)', r'\1', doc)
    def to_webp(m):
        name = m.group(2)
        if name.startswith('og') or not os.path.exists(os.path.join(imgdir, name + '.webp')):
            return m.group(0)
        return m.group(1) + name + '.webp'
    doc = re.sub(r'((?:src|srcset|href)="[^"]*?img/)([\w-]+)\.(?:jpg|png)', to_webp, doc)
    doc = re.sub(r"(url\(['\"]?[^)'\"]*?img/)([\w-]+)\.(?:jpg|png)", to_webp, doc)
    i = doc.find('<main')
    if i > -1:
        m = re.compile(r'<img\b(?![^>]*loading="lazy")(?![^>]*fetchpriority)([^>]*?\.webp"[^>]*)>').search(doc, i)
        if m:
            doc = doc[:m.start()] + '<img fetchpriority="high"' + m.group(1) + '>' + doc[m.end():]
    doc = re.sub(r'<link rel="preload" as="image" href="([^"]+)">', r'<link rel="preload" as="image" href="\1" fetchpriority="high">', doc)
    return doc


PHONE_RE = re.compile(r'(\(\d{3}\)[ \u00a0]\d{3}-\d{4}|\b\d{3}-\d{3}-\d{4}\b)')
NAME_RE = re.compile(r'(J\.T\. Burke (?:&amp;|&) Sons|Elite Heating (?:&amp;|&) Air(?: Conditioning)?|First Choice(?: Lawn (?:&amp;|&) Tree Service| Tree Service)?)')
DATE_RE = re.compile(r'\b(a|an|\d+) (second|minute|hour|day|week|month|year)(s?) ago\b')
PN = '<span class="pn" style="all:unset;white-space:nowrap">%s</span>'


def keep_together(doc):
    """Body text only (no head, scripts, styles, attributes, options): phone numbers, business names and
    relative dates never break. Names and dates get no-break spaces (no markup, so no CSS can catch them).
    A phone number gets a span; its whole text node is wrapped in one span so a flex button still sees a
    single label item (no flex gap between "Call" and the number). Both spans are all:unset inline, so
    descendant rules like `.x span{display:block}` can't restyle them."""
    i = doc.find('<body')
    if i < 0:
        return doc
    head, body = doc[:i], doc[i:]
    parts = re.split(r'(<script\b.*?</script>|<style\b.*?</style>|<textarea\b.*?</textarea>|<option\b.*?</option>|<title\b.*?</title>|<[^>]+>)', body, flags=re.S)
    for k in range(0, len(parts), 2):
        t = parts[k]
        if not t.strip():
            continue
        u = NAME_RE.sub(lambda m: m.group(1).replace(' ', '&nbsp;'), t)
        u = DATE_RE.sub(lambda m: m.group(1) + '&nbsp;' + m.group(2) + m.group(3) + '&nbsp;ago', u)
        v = PHONE_RE.sub(lambda m: PN % m.group(1), u)
        if v != u:
            lead = v[:len(v) - len(v.lstrip())]
            trail = v[len(v.rstrip()):]
            v = lead + '<span class="kt" style="all:unset">' + v.strip() + '</span>' + trail
        parts[k] = v
    return head + ''.join(parts)


def text_of(frag):
    t = re.sub(r'<[^>]+>', ' ', frag)
    return re.sub(r'\s+', ' ', html.unescape(t)).strip()


def describe(seg):
    for pat in (r'<p class="(?:lede|sub|lead)"[^>]*>(.*?)</p>', r'<h1[^>]*>.*?</h1>\s*<p[^>]*>(.*?)</p>', r'<p[^>]*>(.*?)</p>'):
        m = re.search(pat, seg, re.S)
        if m and len(text_of(m.group(1))) > 40:
            d = text_of(m.group(1))
            return d if len(d) <= 158 else d[:155].rsplit(' ', 1)[0] + '…'
    return ''


def head_tags(site, route, title, desc, prefix):
    url = f'{BASE}/{GROUP}/{site}/' + (route + '/' if route else '')
    t = html.escape(title, quote=True)
    d = html.escape(desc, quote=True)
    return (f'<link rel="canonical" href="{url}">\n'
            f'<meta property="og:type" content="website"><meta property="og:url" content="{url}">'
            f'<meta property="og:title" content="{t}"><meta property="og:description" content="{d}">'
            f'<meta property="og:image" content="{BASE}/{GROUP}/{site}/img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
            f'<meta name="twitter:card" content="summary_large_image">\n'
            f'<link rel="icon" href="{prefix}img/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="{prefix}img/apple-touch-icon.png">\n'
            f'<meta name="view-transition" content="same-origin"><style>@view-transition{{navigation:auto}}@media (prefers-reduced-motion:reduce){{@view-transition{{navigation:none}}}}</style>\n')


def set_head(s, site, route, title, desc, prefix):
    s = re.sub(r'<title>.*?</title>', '<title>' + html.escape(title) + '</title>', s, count=1, flags=re.S)
    if re.search(r'<meta name="description"[^>]*>', s):
        s = re.sub(r'<meta name="description"[^>]*>', '<meta name="description" content="%s">' % html.escape(desc, quote=True), s, count=1)
    else:
        s = s.replace('</title>', '</title>\n<meta name="description" content="%s">' % html.escape(desc, quote=True), 1)
    s = re.sub(r'<link rel="icon"[^>]*>', '', s)
    s = s.replace('</head>', head_tags(site, route, title, desc, prefix) + '</head>', 1)
    return s


def crumbs(site, route, name, label):
    items = [{"@type": "ListItem", "position": 1, "name": name, "item": f'{BASE}/{GROUP}/{site}/'},
             {"@type": "ListItem", "position": 2, "name": label, "item": f'{BASE}/{GROUP}/{site}/{route}/'}]
    return '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": items}) + '</script>'


def elem_at(s, i):
    tag = re.match(r'<(\w+)', s[i:]).group(1)
    return s[i:block_end(s, i, tag)]


def expand(doc, src):
    """<!--@legacy-scripts--> pulls the legacy behaviour scripts (router, forms,
    sheets, slider, error states); <!--@legacy:ID--> pulls an element by id."""
    if '<!--@legacy-scripts-->' in doc:
        blocks = []
        for m in re.finditer(r'<script(?![^>]*ld\+json)[^>]*>(.*?)</script>', src, re.S):
            body = m.group(1)
            if len(body) > 150 and 'getMonth()+1;document.querySelectorAll' not in body[:80]:
                blocks.append(m.group(0))
        doc = doc.replace('<!--@legacy-scripts-->', '\n'.join(blocks))
    if '<!--@legacy-style-->' in doc:
        m = re.search(r'<style>(.*?)</style>', src, re.S)
        doc = doc.replace('<!--@legacy-style-->', m.group(1))
    def by_id(m):
        i = src.find('id="%s"' % m.group(1))
        if i < 0:
            mm = re.search(r'class="(?:[^"]*\s)?%s(?:\s[^"]*)?"' % re.escape(m.group(1)), src)
            i = mm.start() if mm else -1
        return elem_at(src, src.rfind('<', 0, i))
    return re.sub(r'<!--@legacy:([\w-]+)-->', by_id, doc)


def build_site(site, cfg):
    src = open(os.path.join(SRC, site, 'legacy.html')).read()
    tag = cfg['tag']
    titles = json.loads(re.search(r'titles=(\{.*?\})[;,\n]', src).group(1))
    pages = pages_of(src, tag)
    first, last = pages[0][1], pages[-1][2]
    routes = [p[0] for p in pages if p[0]]
    if cfg.get('ld') and 'application/ld+json' not in src:
        src = src.replace('</head>', '<script type="application/ld+json">' + json.dumps(cfg['ld']) + '</script>\n</head>', 1)
    # router reads window.__R first, so real URLs work without a hash
    src = src.replace("location.hash.replace(/^#\\/?/,'')", "(window.__R!=null?window.__R+location.search:location.hash.replace(/^#\\/?/,''))")
    assert '__R' in src, site + ': router patch failed'
    # static build: a plain #id is an in-page anchor; let the browser scroll to it
    src = src.replace("window.scrollTo(0,0)", "if(window.__R==null||!/^#[^\\/]/.test(location.hash))window.scrollTo(0,0)")
    assert '/^#[^' in src, site + ': anchor patch failed'
    out_dir = os.path.join(ROOT, GROUP, site)
    redirect = ('<script>(function(){var h=location.hash;if(/^#\\/./.test(h)){var r=h.slice(2),q="",i=r.indexOf("?");'
                'if(i>-1){q=r.slice(i);r=r.slice(0,i)}if(%s.indexOf(r)>-1)location.replace(r+"/"+q)}})()</script>' % json.dumps(routes))
    written = []
    for name, a, b in pages:
        seg = src[a:b]
        seg = re.sub(r'(<%s\b[^>]*?) hidden(?=[\s>])' % tag, r'\1', seg, count=1)
        prefix = '../' if name else ''
        doc = src[:first] + seg + src[last:]
        title = titles.get(name, titles[''])
        desc = describe(seg) if name else re.search(r'<meta name="description" content="([^"]*)"', src).group(1)
        doc = set_head(doc, site, name, title, html.unescape(desc), prefix)
        doc = doc.replace('</head>', '<script>window.__R=%s</script>\n</head>' % json.dumps(name), 1)
        pagef = os.path.join(SRC, site, 'pages', name + '.html') if name else ''
        if name and os.path.exists(pagef):
            # new design: the site's home shell with this page's content
            body = open(pagef).read()
            desc = describe(body) or desc
            shell = open(os.path.join(SRC, site, 'home.html')).read()
            i, j = shell.index('<!--@main-->'), shell.index('<!--@/main-->')
            doc = shell[:i] + body + shell[j + len('<!--@/main-->'):]
            subcss = os.path.join(SRC, site, 'sub.css')
            if os.path.exists(subcss):
                doc = doc.replace('</head>', '<style>' + open(subcss).read() + '</style>\n</head>', 1)
            doc = expand(doc, src)
            doc = set_head(doc, site, name, title, html.unescape(desc), prefix)
            doc = doc.replace('</head>', '<script>window.__R=%s</script>\n</head>' % json.dumps(name), 1)
        if name:
            label = re.sub(r'\s*\|.*$', '', title)
            doc = doc.replace('</head>', crumbs(site, name, cfg['name'], label) + '\n</head>', 1)
        else:
            home = os.path.join(SRC, site, 'home.html')
            if os.path.exists(home):
                doc = expand(open(home).read(), src).replace('<!--@main-->', '').replace('<!--@/main-->', '')
                hm = re.search(r'<meta name="description" content="([^"]*)"', doc)
                ht = re.search(r'<title>(.*?)</title>', doc, re.S)
                doc = set_head(doc, site, '', html.unescape(ht.group(1)) if ht else title, html.unescape(hm.group(1) if hm else desc), prefix)
                doc = doc.replace('</head>', '<script>window.__R=""</script>\n</head>', 1)
            doc = doc.replace('</head>', redirect + '\n</head>', 1)
        doc = rewrite_links(doc, prefix)
        doc = rewrite_assets(doc, prefix)
        path = os.path.join(out_dir, name, 'index.html') if name else os.path.join(out_dir, 'index.html')
        os.makedirs(os.path.dirname(path), exist_ok=True)
        open(path, 'w').write(keep_together(optimize_images(doc, site)))
        written.append(name)
    # 404
    nf = src[:first] + ('<%s class="nf"><section style="max-width:760px;margin:0 auto;padding:96px 20px">'
                         '<h1>We couldn’t find that page.</h1><p>The link may be old. Everything is one tap away from the home page.</p>'
                         '<p><a href="/previews/%s/%s/">Go to the home page</a></p></section></%s>' % (tag, GROUP, site, tag)) + src[last:]
    nfp = os.path.join(SRC, site, 'pages', '404.html')
    if os.path.exists(nfp):
        shell = open(os.path.join(SRC, site, 'home.html')).read()
        i, j = shell.index('<!--@main-->'), shell.index('<!--@/main-->')
        nf = shell[:i] + open(nfp).read() + shell[j + len('<!--@/main-->'):]
        subcss = os.path.join(SRC, site, 'sub.css')
        if os.path.exists(subcss):
            nf = nf.replace('</head>', '<style>' + open(subcss).read() + '</style>\n</head>', 1)
        nf = expand(nf, src)
    nf = set_head(nf, site, '', 'Page not found | ' + cfg['name'], 'Page not found.', '/previews/%s/%s/' % (GROUP, site))
    nf = nf.replace('<meta name="robots"', '<meta name="robots"', 1)
    nf = nf.replace('</head>', '<script>window.__R="__404"</script>\n</head>', 1)
    nf = rewrite_links(nf, '/previews/%s/%s/' % (GROUP, site))
    nf = re.sub(r'((?:src|href)=")(img/)', r'\1/previews/%s/%s/\2' % (GROUP, site), nf)
    nf = re.sub(r"url\((['\"]?)img/", r"url(\1/previews/%s/%s/img/" % (GROUP, site), nf)
    open(os.path.join(out_dir, '404.html'), 'w').write(keep_together(optimize_images(nf, site)))
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for r in written:
        sm.append('  <url><loc>%s/%s/%s/%s</loc></url>' % (BASE, GROUP, site, r + '/' if r else ''))
    sm.append('</urlset>')
    open(os.path.join(out_dir, 'sitemap.xml'), 'w').write('\n'.join(sm) + '\n')
    return written


def main():
    for site, cfg in SITES.items():
        w = build_site(site, cfg)
        print(site, len(w), 'pages')
    open(os.path.join(ROOT, '404.html'), 'w').write(
        '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">'
        '<title>Page not found</title><script>(function(){var m=location.pathname.match(/\\/previews\\/standard-site-previews\\/(jt-burke-roofing|elite-heating-air|first-choice-lawn-tree)\\//);'
        'if(m){fetch("/previews/standard-site-previews/"+m[1]+"/404.html").then(function(r){return r.text()}).then(function(t){document.open();document.write(t);document.close()})}})()</script>'
        '</head><body><p>Page not found. <a href="/previews/">Back</a></p></body></html>\n')


if __name__ == '__main__':
    main()
