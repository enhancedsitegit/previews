#!/usr/bin/env node
// The gate for a Standard site: every page must pass before the site is handed off.
//
// Usage: node site_check.js <site-url> <site-dir> <out-dir> [--skip-page-checks]
//   <site-url>  the site's home page as served locally, e.g. http://localhost:8820/standard-site-previews/example/
//   <site-dir>  the same folder on disk (to find every page: each folder with an index.html; assets/ is skipped, and so is pitch/, which older builds have)
//   <out-dir>   where reports go: one folder per page from check.js, plus gate.md
//
// For every page it runs ./check.js (screens at phone, tablet and desktop widths,
// sideways scroll, tap targets, contrast, photos shown above their size, first-load weight…) and then adds the
// site-wide checks: leaked template text, unique titles and descriptions, one H1, internal links, structured data,
// the same phone number everywhere, noindex on every page, and layout faults blind reviewers marked: a column that
// ends far above its neighbour, photos shown as small stickers, round frames at many sizes, a centred heading over
// buttons that aren't. The first screens are measured too (first_screen.js): an action shown twice, too few words to say
// why to choose this business, a layout like an earlier build's.
// Exit code 0 = PASS (no must-fix anywhere), 1 = FAIL.

const { chromium } = require('playwright');
const { execFile } = require('child_process');
const run = (cmd, a) => new Promise(res => execFile(cmd, a, { timeout: 400000, env: process.env, maxBuffer: 1 << 24 }, () => res()));
const fs = require('fs');
const path = require('path');
const { measure, alike } = require('./first_screen.js');
const HISTORY = path.join(__dirname, '..', 'history.jsonl');

// Layout checks: run in the page. desktopLayout at 1440 wide, phoneAlign at 390.
const desktopLayout = () => {
  const vis = el => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.01; };
  const skip = el => el.closest('header, footer, nav, dialog, [aria-hidden=true], [hidden]');
  const label = el => { const sec = el.closest('section, [id], main > *'); const h = sec && sec.querySelector('h1, h2, h3'); return (h ? h.textContent : (sec && sec.id) || el.className || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 50); };
  const filled = el => { const s = getComputedStyle(el); return (s.backgroundColor && !/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor)) || s.backgroundImage !== 'none' || parseFloat(s.borderBottomWidth) > 0; };
  const contentBottom = col => {
    let b = filled(col) ? col.getBoundingClientRect().bottom : -Infinity;
    col.querySelectorAll('*').forEach(e => {
      if (!vis(e)) return;
      const leaf = /^(IMG|SVG|VIDEO|IFRAME|PICTURE|CANVAS|INPUT|SELECT|TEXTAREA|BUTTON)$/i.test(e.tagName) || [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) || filled(e);
      if (leaf) b = Math.max(b, e.getBoundingClientRect().bottom);
    });
    return b === -Infinity ? col.getBoundingClientRect().top : b;
  };
  const sticky = el => getComputedStyle(el).position === 'sticky' || [...el.children].some(c => getComputedStyle(c).position === 'sticky');
  const head = el => { for (let e = el; e && e !== document.body; e = e.parentElement) { const h = e.querySelector('h1, h2, h3'); if (h) return h.textContent.trim().replace(/\s+/g, ' ').slice(0, 50); } return el.className || el.tagName; };
  const emptyCol = [];
  document.querySelectorAll('main *').forEach(c => {
    if (skip(c) || !vis(c)) return;
    const s = getComputedStyle(c);
    if (!(s.display.includes('grid') || (s.display.includes('flex') && !s.flexDirection.startsWith('column')))) return;
    if (c.getBoundingClientRect().width < 640) return;
    const cols = [];
    [...c.children].filter(vis).forEach(k => {
      const r = k.getBoundingClientRect();
      const col = cols.find(o => Math.min(o.r, r.right) - Math.max(o.l, r.left) > 0.5 * Math.min(o.r - o.l, r.width));
      col ? (col.k.push(k), col.l = Math.min(col.l, r.left), col.r = Math.max(col.r, r.right), col.t = Math.min(col.t, r.top)) : cols.push({ l: r.left, r: r.right, t: r.top, k: [k] });
    });
    const side = cols.filter(o => o.r - o.l > 160 && !o.k.some(sticky));
    if (side.length < 2 || !side.some(o => o.k.length === 1)) return;
    if (side.some(o => o.k.some(k => k.querySelectorAll('details').length > 2))) return;   // a heading beside a list of questions: its height changes as they open
    const t0 = Math.min(...side.map(o => o.t)), band = side.filter(o => o.t - t0 < 120);
    if (band.length < 2) return;
    const bs = band.map(o => Math.max(...o.k.map(contentBottom))), gap = Math.max(...bs) - Math.min(...bs);
    if (gap > (getComputedStyle(c).alignItems === 'center' ? 520 : 280)) emptyCol.push(`"${head(c)}": one column ends ${Math.round(gap)}px above the other`);
  });
  const smallPhoto = [];
  document.querySelectorAll('img').forEach(i => {
    if (skip(i) || !vis(i) || /\.svg(\?|$)/i.test(i.currentSrc || i.src)) return;
    const w = i.getBoundingClientRect().width;
    if (w >= 60 && w < 100) smallPhoto.push(`${(i.currentSrc || i.src).split('/').pop().split('?')[0]} at ${Math.round(w)}px in "${head(i)}"`);
  });
  const rgb = c => (c.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
  const lum = c => { const v = rgb(c).map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const bgOf = e => { for (let x = e; x; x = x.parentElement) { const c = getComputedStyle(x).backgroundColor; if (!/rgba\(0, 0, 0, 0\)|transparent/.test(c)) return c; } return 'rgb(255, 255, 255)'; };
  const bands = [...document.querySelectorAll('main > *, main > * > section, body > section')].filter(e => e.getBoundingClientRect().height > 120);
  const pale = [...new Set(bands.map(bgOf))].filter(c => lum(c) > 0.85);
  const tints = pale.length > 2 ? [`${pale.length} pale backgrounds (${pale.join(', ')})`] : [];
  const ruled = [...document.querySelectorAll('main blockquote, main figure')].filter(q => vis(q) && (q.tagName === 'BLOCKQUOTE' || q.querySelector('blockquote, q'))).filter(q => parseFloat(getComputedStyle(q).borderLeftWidth) >= 2 || parseFloat(getComputedStyle(q).borderInlineStartWidth) >= 2);
  const ruledQuotes = ruled.length > 2 ? [`${ruled.length} quotes with a rule down the left`] : [];
  const h1 = document.querySelector('h1'), hb = h1 && h1.getBoundingClientRect();
  const heroImg = hb && [...document.querySelectorAll('img, picture, video')].filter(vis).map(e => e.getBoundingClientRect()).find(r => r.top < innerHeight && r.right >= innerWidth - 2 && r.left > innerWidth * 0.3 && r.left < innerWidth * 0.7 && r.height > innerHeight * 0.45 && hb.right <= r.left + 8 && hb.top < r.bottom);
  const acts = hb ? [...document.querySelectorAll('main a, main button')].filter(vis).map(e => e.getBoundingClientRect()).filter(b => b.top > hb.top && b.bottom < innerHeight) : [];
  // one large framed photo in one half, the claim and the buttons beside it in the other: either way round, it is one layout
  const across = (r, b) => b.bottom > r.top && b.top < r.bottom;
  const sideOf = r => r.left > innerWidth * 0.45 && hb.left < r.left - 200 && acts.some(b => b.right <= r.left + 8 && across(r, b)) ? 'right'
    : r.right < innerWidth * 0.55 && hb.left >= r.right - 8 && acts.some(b => b.left >= r.right - 8 && across(r, b)) ? 'left' : '';
  const framed = !heroImg && hb && [...document.querySelectorAll('img, picture, video')].filter(vis).map(e => e.getBoundingClientRect()).find(r => r.top < innerHeight * 0.6 && r.width > innerWidth * 0.2 && r.height > innerHeight * 0.4 && sideOf(r));
  // a drawing in the opening, or a photo cut to a shape, is already more than a plain photo
  const drawn = [...document.querySelectorAll('main svg, main img[src*=".svg"]')].some(e => { const r = e.getBoundingClientRect(); return vis(e) && r.width > 160 && r.height > 60 && r.top < innerHeight * 0.9 && r.bottom > 0; })
    || [...document.querySelectorAll('main img, main picture')].some(e => { const r = e.getBoundingClientRect(); return r.top < innerHeight && r.width > 200 && [e, e.parentElement].some(x => { const s = getComputedStyle(x); return s.clipPath !== 'none' || (s.maskImage && s.maskImage !== 'none'); }); })
    || [...document.querySelectorAll('main img')].filter(e => { const r = e.getBoundingClientRect(); return vis(e) && r.top < innerHeight * 0.8 && r.width > 100 && r.height > 60; }).length > 1;
  const plainHero = (heroImg || framed) && !drawn ? ['a plain photo beside the headline'] : [];
  // colour: one white or very pale ground, one tint, one or two full bands
  const strong = c => { const v = rgb(c), M = Math.max(...v), m = Math.min(...v); return M - m > 40 && lum(c) < 0.8; };
  const wide = bands.filter(e => e.getBoundingClientRect().width > innerWidth * 0.95);
  const ground = lum(bgOf(document.body)) < 0.85 || wide.filter(e => lum(bgOf(e)) < 0.85).length > wide.length / 2 ? ['most of the page is on a coloured or dark ground'] : [];
  const volume = wide.map(bgOf).filter(c => lum(c) <= 0.85), loud = volume.length > 3 ? [`${volume.length} full bands of colour`] : [];
  const hues = [...new Set(wide.map(bgOf).filter(strong))], many = hues.length > 2 ? [`bands in ${hues.length} different colours (${hues.join(', ')})`] : [];
  // photos that hide much of themselves in their box, or sit under words
  const sliced = [];
  document.querySelectorAll('main img').forEach(i => {
    if (skip(i) || !vis(i) || !i.naturalWidth || /\.svg(\?|$)/i.test(i.currentSrc || i.src) || getComputedStyle(i).objectFit !== 'cover') return;
    const r = i.getBoundingClientRect(); if (r.width < 200) return;
    const a = r.width / r.height, n = i.naturalWidth / i.naturalHeight, shown = Math.min(a / n, n / a);
    if (shown < 0.6 && r.width < innerWidth * 0.98) sliced.push(`${(i.currentSrc || i.src).split('/').pop().split('?')[0]} shows ${Math.round(shown * 100)}% of itself in "${head(i)}"`);
  });
  // a headline cut into pieces around a photo, and paragraphs set against the right edge
  const pieces = [];
  const top1 = document.querySelector('main h1');
  if (top1)   /* judged by its text: a headline set with display:contents has no box */ {
    const em = parseFloat(getComputedStyle(top1).fontSize), w = document.createTreeWalker(top1, NodeFilter.SHOW_TEXT), rs = [];
    while (w.nextNode()) { if (!w.currentNode.textContent.trim()) continue; const g = document.createRange(); g.selectNodeContents(w.currentNode); rs.push(...[...g.getClientRects()].filter(r => r.width > 8)); }
    if (rs.some(a => rs.some(b => b.left - a.right > em * 0.6 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > em * 0.4 && !rs.some(c => c !== a && c !== b && c.left >= a.right - 2 && c.right <= b.left + 2 && Math.abs(c.top - a.top) < em * 0.5)))) pieces.push('the headline is split into separate pieces; set it as one block');
  }
  document.querySelectorAll('main p').forEach(e => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); if (vis(e) && /right|end/.test(s.textAlign) && s.direction !== 'rtl' && r.width > 140 && r.height > parseFloat(s.lineHeight) * 1.8) pieces.push(`"${e.textContent.trim().slice(0, 40)}" is a right-aligned paragraph; set it left`); });
  return { pieces, emptyCol: [...new Set(emptyCol)], smallPhoto, tints, ruledQuotes, plainHero, colour: [...ground, ...loud, ...many], sliced };
};

const phoneAlign = () => {
  const vis = el => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const out = [];
  document.querySelectorAll('main h2, main h3').forEach(h => {
    const hb = h.getBoundingClientRect();
    if (!vis(h) || hb.width < 3 || hb.height < 3 || h.closest('header, footer, nav, dialog, details, [role=tabpanel]') || getComputedStyle(h).textAlign !== 'center') return; // visually hidden headings don't count
    const sec = h.closest('section, article') || h.parentElement;
    let box = h.parentElement;
    for (let n = 0; box && n < 3 && sec.contains(box) && !box.querySelector('a[class*=btn], a[class*=button], button:not([aria-expanded]):not([role=tab])'); n++) box = box.parentElement;
    if (!box || !sec.contains(box)) return; // only buttons in the heading's own section
    const btns = [...box.querySelectorAll('a[class*=btn], a[class*=button], button:not([aria-expanded]):not([role=tab])')].filter(b => vis(b) && (h.compareDocumentPosition(b) & 4));
    if (!btns.length) return;
    const rs = btns.map(b => b.getBoundingClientRect()), l = Math.min(...rs.map(r => r.left)), r = Math.max(...rs.map(r => r.right));
    const hr = h.getBoundingClientRect(), br = box.getBoundingClientRect();
    if (r - l < 0.9 * br.width && Math.abs((l + r) / 2 - (hr.left + hr.right) / 2) > 24) out.push(`"${h.textContent.trim().replace(/\s+/g, ' ').slice(0, 50)}" is centred, its buttons are not`);
  });
  const spots = [...document.querySelectorAll('[data-now]')].filter(vis).length;   // open-now.js status spots, whatever their wording (`say`)
  const statusN = spots || [...document.querySelectorAll('body *')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && /^\s*(open now|closed now|closing soon|closed today)/i.test(n.textContent)) && vis(e)).length;
  const ft = [...document.querySelectorAll('footer')].map(f => f.innerText).join(' ');
  const credit = ft.match(/[^.\n]*(\bfonts?\b[^.\n]*licen[cs]e|open font licen[cs]e|\b(designed|built|made|website|site) by\b|powered by)[^.\n]*/i);
  return { alignMix: out, credit: credit ? [credit[0].trim().slice(0, 90)] : [], statusN };
};


const args = process.argv.slice(2).filter(a => !a.startsWith('--'));
const skipPage = process.argv.includes('--skip-page-checks');
const [siteUrl, siteDir, out] = args;
if (!siteUrl || !siteDir || !out) { console.error('Usage: node site_check.js <site-url> <site-dir> <out-dir> [--skip-page-checks]'); process.exit(2); }
fs.mkdirSync(out, { recursive: true });
const base = siteUrl.endsWith('/') ? siteUrl : siteUrl + '/';
const CHECK = path.join(__dirname, 'check.js');

// Find pages
const pages = [];
(function walk(dir, rel) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    if (f.isDirectory()) { if (!['assets', 'pitch', 'brief', 'node_modules'].includes(f.name) && !f.name.startsWith('.')) walk(path.join(dir, f.name), rel + f.name + '/'); }
    else if (f.name === 'index.html') pages.push(rel);
  }
})(siteDir, '');
pages.sort((a, b) => a.length - b.length || a.localeCompare(b));

const LEAK = [
  [/\b(?:undefined|null|NaN)\b/, 'undefined/null/NaN'],
  [/\bNone\b(?!\s+of\b)/, '"None"'],
  [/\[object Object\]/, '[object Object]'],
  [/\{\{|\}\}|\$\{/, 'template braces'],
  [/\b(?:TODO|TBD|FIXME|XXX)\b/, 'TODO/TBD'],
  [/lorem ipsum/i, 'lorem ipsum'],
];

(async () => {
  const must = [], should = [], per = {}, reads = [];
  // 1. check.js on every page, two at a time (each looks at three widths at once)
  pages.forEach(pg => { per[pg] = { slug: pg ? pg.replace(/\/$/, '').replace(/\//g, '_') : 'home' }; });
  if (!skipPage) {
    const queue = [...pages];
    await Promise.all([0, 1].map(async () => { while (queue.length) { const pg = queue.shift(); await run('node', [CHECK, base + pg, path.join(out, per[pg].slug)]); } }));
  }
  for (const pg of pages) {
    if (skipPage) continue;
    const dir = path.join(out, per[pg].slug);
    let rep = '';
    try { rep = fs.readFileSync(path.join(dir, 'report.md'), 'utf8'); } catch (e) { must.push(`/${pg}: check.js wrote no report (${(e.message || '').split('\n')[0]})`); continue; }
    const m = rep.match(/## Must fix \((\d+)\)([\s\S]*?)## Should fix \((\d+)\)([\s\S]*?)## Facts/);
    if (m) {
      per[pg].must = +m[1]; per[pg].should = +m[3];
      m[2].split('\n').filter(l => l.startsWith('- ') && l !== '- none').forEach(l => must.push(`/${pg}: ${l.slice(2)}`));
      m[4].split('\n').filter(l => l.startsWith('- ') && l !== '- none').forEach(l => should.push(`/${pg}: ${l.slice(2)}`));
    }
  }

  // 2. Site-wide checks
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const titles = {}, descs = {}, phones = {}, links = new Set();
  const checkPage = async (p, pg) => {
    const url = base + pg;
    await p.goto(url, { waitUntil: 'load', timeout: 60000 }).catch(e => must.push(`/${pg}: did not load (${e.message.split('\n')[0]})`));
    await p.waitForTimeout(400);
    const d = await p.evaluate(() => {
      const text = document.body.innerText || '';
      const attrs = [...document.querySelectorAll('[alt],[title],[aria-label],[placeholder],meta[name=description],meta[property^="og:"]')]
        .map(e => e.getAttribute('alt') || e.getAttribute('title') || e.getAttribute('aria-label') || e.getAttribute('placeholder') || e.getAttribute('content') || '').join('\n');
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => { try { const j = JSON.parse(s.textContent); return { ok: true, type: [].concat(j['@graph'] || j).map(x => x['@type']).join(',') }; } catch (e) { return { ok: false, err: e.message }; } });
      return {
        text, attrs, title: document.title, desc: (document.querySelector('meta[name=description]') || {}).content || '',
        robots: (document.querySelector('meta[name=robots]') || {}).content || '',
        h1: [...document.querySelectorAll('h1')].map(h => h.innerText.trim()),
        tels: [...document.querySelectorAll('a[href^="tel:"]')].map(a => a.getAttribute('href').replace(/[^\d+]/g, '')),
        hrefs: [...document.querySelectorAll('a[href]')].map(a => a.href).filter(h => h.startsWith(location.origin)),
        ids: [...document.querySelectorAll('[id]')].map(e => e.id),
        logoSoft: [...document.querySelectorAll('header img')].slice(0, 1).filter(i => !/\.svg(\?|$)/i.test(i.currentSrc || i.src) && i.naturalWidth && i.getBoundingClientRect().width * 2 > i.naturalWidth + 1).map(i => `${(i.currentSrc || i.src).split('/').pop()} is ${i.naturalWidth}px wide, shown at ${Math.round(i.getBoundingClientRect().width)}px`),
        tabsCut: [...document.querySelectorAll('[role=tablist]')].filter(l => l.getClientRects().length).filter(l => l.scrollWidth > l.clientWidth + 1 || [...l.querySelectorAll('[role=tab]')].some(t => { const r = t.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1); })).map(l => l.getAttribute('aria-label') || l.id || 'tabs'),
        ld,
      };
    });
    for (const [re, name] of LEAK) {
      for (const [where, str] of [['text', d.text], ['attributes', d.attrs], ['title', d.title]]) {
        const m = str.match(re);
        if (m) { const i = m.index; must.push(`/${pg}: leaked ${name} in ${where}: "…${str.slice(Math.max(0, i - 40), i + 40).replace(/\s+/g, ' ')}…"`); }
      }
    }
    (titles[d.title] = titles[d.title] || []).push(pg);
    (descs[d.desc] = descs[d.desc] || []).push(pg);
    if (!d.desc) must.push(`/${pg}: no meta description`);
    if (!/noindex/.test(d.robots)) must.push(`/${pg}: no noindex robots meta (it's a preview)`);
    if (d.h1.length !== 1) must.push(`/${pg}: ${d.h1.length} H1 headings (one expected)${d.h1.length ? ': ' + d.h1.join(' | ') : ''}`);
    d.ld.forEach(l => { if (!l.ok) must.push(`/${pg}: structured data does not parse (${l.err})`); else if (/AggregateRating|Review/.test(l.type)) should.push(`/${pg}: structured data has ${l.type}; leave ratings and reviews out (local-search.md §4)`); });
    per[pg].ld = d.ld.filter(l => l.ok).map(l => l.type).join('; ');
    const al = await p.evaluate(phoneAlign).catch(() => ({ alignMix: [], credit: [] }));
    await p.setViewportSize({ width: 360, height: 640 }); await p.evaluate(() => scrollTo(0, 1400)); await p.waitForTimeout(700);
    const bar = await p.evaluate(() => {
      const out = [];
      document.querySelectorAll('body *').forEach(e => {
        const s = getComputedStyle(e), r = e.getBoundingClientRect();
        if (s.position !== 'fixed' || r.height < 30 || r.height > 160 || r.bottom < innerHeight - 4 || r.width < innerWidth * 0.8 || s.visibility === 'hidden' || +s.opacity < 0.5) return;
        e.querySelectorAll('a, button').forEach(b => { const q = b.getBoundingClientRect(), t = { left: q.right, right: q.left };
          // the visible label's own box: not a hover fill drawn past the edge, nor text kept for screen readers
          const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
          while (w.nextNode()) {
            const n = w.currentNode; if (!n.textContent.trim()) continue;
            let hid = false; for (let x = n.parentElement; x && x !== b; x = x.parentElement) { const z = x.getBoundingClientRect(); if (z.width < 3 || z.height < 3 || getComputedStyle(x).clipPath === 'inset(50%)') hid = true; }
            if (hid) continue;
            const g = document.createRange(); g.selectNodeContents(n); const c = g.getBoundingClientRect(); t.left = Math.min(t.left, c.left); t.right = Math.max(t.right, c.right);
          }
          if (q.width && (t.right > q.right + 1 || t.left < q.left - 1 || q.right > innerWidth + 1 || q.left < -1)) out.push((b.innerText || b.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 30)); });
      });
      return [...new Set(out)];
    }).catch(() => []);
    bar.forEach(x => should.push(`/${pg}: at 360, the phone bar's "${x}" is cut off or runs off the screen; shorten its label or drop to icons with labels under them`));
    // the narrowest phones: what runs off the side, even where the page hides it
    await p.setViewportSize({ width: 320, height: 640 }); await p.waitForTimeout(250);
    const off = await p.evaluate(() => {
      const inScroller = e => { for (let x = e.parentElement; x && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x); if (/auto|scroll/.test(s.overflowX) && x.scrollWidth > x.clientWidth + 2) return true; } return false; };
      return [...document.querySelectorAll('main h1, main h2, main h3, main p, main img, main a, main button')].filter(e => { const s = getComputedStyle(e); let r = e.getBoundingClientRect(); if (e.tagName !== 'IMG' && r.width > 20) { const g = document.createRange(); g.selectNodeContents(e); r = g.getBoundingClientRect(); } return r.width > 20 && r.height > 8 && s.visibility !== 'hidden' && r.right > innerWidth + 2 && r.left < innerWidth && !inScroller(e) && !e.closest('[aria-hidden=true], [hidden], dialog, .bar'); })
        .map(e => (e.tagName === 'IMG' ? (e.currentSrc || e.src).split('/').pop() : '"' + e.textContent.trim().replace(/\s+/g, ' ').slice(0, 40) + '"')).slice(0, 5);
    }).catch(() => []);
    if (off.length) should.push(`/${pg}: at 320, ${off.join(', ')} ${off.length > 1 ? 'run' : 'runs'} off the right edge; size it to the screen`);
    await p.evaluate(() => scrollTo(0, 0));
    await p.setViewportSize({ width: 1440, height: 900 }); await p.waitForTimeout(300);
    const dl = await p.evaluate(desktopLayout).catch(() => ({ pieces: [], emptyCol: [], smallPhoto: [], tints: [], ruledQuotes: [], plainHero: [], colour: [], sliced: [] }));
    // the first screens: every action once, the message there, the layout not one an earlier build used
    const home = pg === pages[0] || pg === '', fs1 = await measure(p).catch(() => null);
    if (fs1) {
      for (const [k, v] of Object.entries(fs1.phone.actions)) if (v.length > 1) must.push(`/${pg}: at 390×664, the "${k}" action is on the first screen ${v.length} times (${v.map(x => `"${x}"`).join(', ')}); show each action once and give the room to the message (message.md §5, patterns.md §2)`);
      for (const [k, v] of Object.entries(fs1.desktop.actions)) if (v.length > 1) should.push(`/${pg}: at 1440×900, the "${k}" action is on the first screen ${v.length} times (${v.map(x => `"${x}"`).join(', ')}); the header's copy arrives once the opening's own has scrolled away (patterns.md §2)`);
      if (home) {
        const n = fs1.phone.words, two = n + fs1.second.words;
        if (n < 15) should.push(`/${pg}: at 390×664, the first screen has ${n} words besides the headline and the buttons; a visitor can't tell from that why to choose this business. Give it 15 to 40, with at least two specific reasons (message.md §5)`);
        if (n > 55) should.push(`/${pg}: at 390×664, the first screen has ${n} words besides the headline and the buttons; keep the strongest 15 to 40 and move the rest to the second screen, so a face or the work has room (message.md §5)`);
        const lost = Object.keys(fs1.desktop.actions).filter(k => !(k in fs1.laptop.actions));
        if (fs1.laptop.lines > 4 || lost.length) should.push(`/${pg}: at 1024×768, the headline takes ${fs1.laptop.lines} lines${lost.length ? ` and the first screen loses its ${lost.join(' and ')} action` : ''}; size the opening for that width too`);
        const read = await p.evaluate(() => { const t = (document.querySelector('main') || document.body).innerText; return { words: (t.match(/[\p{L}\p{N}][^\s]*/gu) || []).length, quotes: (t.match(/“[^”]{40,}”/g) || []).length }; }).catch(() => null);
        if (read && read.words > 550) should.push(`/${pg}: ${read.words} words on the home page; 300 to 500 keep it calm. Cut the weakest section, or move detail to the page it belongs to (design.md §11)`);
        if (read && read.quotes > 6) should.push(`/${pg}: ${read.quotes} customer quotes on the home page; keep the four to six that prove something, one beside each thing (design.md §6)`);
        if (two < 45) should.push(`/${pg}: the first two phone screens hold ${two} words together; the second makes the case, with three to five reasons and their proof (message.md §5)`);
        reads.push(`**First phone screen.** ${fs1.phone.h1}`, `> ${fs1.phone.support.join(' ') || '(no words besides the headline)'}`, `Actions: ${Object.entries(fs1.phone.actions).map(([k, v]) => `${k} ×${v.length}`).join(', ') || 'none'}. Photo: about ${fs1.phone.photo}% of the screen.`, '', '**Second phone screen.**', `> ${fs1.second.support.join(' ')}`);
        const past = fs.existsSync(HISTORY) ? fs.readFileSync(HISTORY, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)).filter(h => h.phone).slice(-7) : [];   // the last six, and this one if it is recorded
        const near = past.map(h => ({ h, a: alike(fs1.phone.grid, h.phone), d: alike(fs1.desktop.grid, h.desktop) })).filter(x => !(x.a > 0.995 && x.d > 0.995)).sort((x, y) => y.a - x.a)[0];   // itself, once recorded
        if (near) reads.push('', `Layout against ${past.length} earlier builds: the nearest is ${Math.round(100 * near.a)}% alike on the phone, ${Math.round(100 * near.d)}% on the desktop.`);
        const wide = past.map(h => ({ h, d: alike(fs1.desktop.grid, h.desktop), a: alike(fs1.phone.grid, h.phone) })).filter(x => !(x.a > 0.995 && x.d > 0.995)).sort((x, y) => y.d - x.d)[0];
        if (wide && wide.d > 0.75) should.push(`/${pg}: at 1440×900, the first screen is laid out ${Math.round(100 * wide.d)}% like an earlier build (${wide.h.date}: ${wide.h.opening || wide.h.way || 'no opening on record'}); change where things sit (direction.md §6)`);
        if (fs1.phone.photo < 15 && fs1.second.photo < 30) should.push(`/${pg}: a phone visitor sees almost no photo in the first two screens (${fs1.phone.photo}% and ${fs1.second.photo}%); people answer to people, so give a face or the work real room (direction.md §6)`);
        if (near && near.a > 0.75) (near.a > 0.85 ? must : should).push(`/${pg}: at 390×664, the first screen is laid out ${Math.round(100 * near.a)}% like an earlier build (${near.h.date}: ${near.h.opening || near.h.way || 'no opening on record'}); change where things sit, not the colours (direction.md §6)`);
      }
    }
    await p.setViewportSize({ width: 390, height: 844 });
    (dl.pieces || []).forEach(x => should.push(`/${pg}: at 1440, ${x} (design.md §3, §11)`));
    dl.emptyCol.forEach(x => should.push(`/${pg}: at 1440, ${x}; balance the columns, stack them, or make the short one sticky (design.md §11)`));
    dl.smallPhoto.forEach(x => should.push(`/${pg}: at 1440, small photo ${x}; show it larger or leave it out (design.md §5)`));
    if (home) (dl.plainHero || []).forEach(x => should.push(`/${pg}: at 1440, the opening is ${x}, the layout every business has; let its shape, its line or its people make the opening theirs (direction.md §2)`));
    (dl.colour || []).forEach(x => should.push(`/${pg}: at 1440, ${x}; white ground, one pale tint, one or two bands of the brand colour (design.md §4)`));
    (dl.sliced || []).forEach(x => should.push(`/${pg}: at 1440, ${x}; keep the photo near its own shape (design.md §5)`));
    (dl.tints || []).forEach(x => should.push(`/${pg}: at 1440, ${x}; near-identical tints blur into each other: keep the ground and one second tint (design.md §4)`));
    (dl.ruledQuotes || []).forEach(x => should.push(`/${pg}: at 1440, ${x}; a left-ruled blockquote on every quote reads as a blog default (design.md §12)`));
    if (al.statusN > 2) should.push(`/${pg}: at 390, the open-now status shows ${al.statusN} times; keep it where people decide to come and beside the hours (design.md §10)`);
    (al.credit || []).forEach(x => should.push(`/${pg}: the footer credits a font, tool or builder ("${x}"); leave credits out of the page, licences stay in assets/fonts (design.md §9)`));
    al.alignMix.forEach(x => should.push(`/${pg}: at 390, ${x}; one alignment per block (design.md §11)`));
    d.logoSoft.forEach(l => should.push(`/${pg}: header logo looks soft on phones: ${l}; show a raster logo at no more than half its file width (design.md §2)`));
    d.tabsCut.forEach(t => should.push(`/${pg}: tabs "${t}" don't fit one row at 390px (some run off the edge or scroll); give them short labels on phones (motion.md §3, segmented tabs)`));
    d.tels.forEach(t => (phones[t] = phones[t] || new Set()).add(pg));
    d.hrefs.forEach(h => links.add(h + '\u0000' + pg));
    // same-page anchors
    d.hrefs.filter(h => h.split('#')[0] === url.split('#')[0] && h.includes('#') && h.split('#')[1]).forEach(h => { const id = decodeURIComponent(h.split('#')[1]); if (!d.ids.includes(id)) must.push(`/${pg}: link to #${id}, which isn't on the page`); });
    per[pg].title = d.title;
  };
  const todo = [...pages];   // side by side, each worker in its own page
  await Promise.all([0, 1, 2, 3].map(async () => { const p = await ctx.newPage(); while (todo.length) { const pg = todo.shift(); await checkPage(p, pg).catch(e => must.push(`/${pg}: the site-wide check stopped (${(e.message || '').split('\n')[0]})`)); } await p.close(); }));
  Object.entries(titles).filter(([t, ps]) => ps.length > 1).forEach(([t, ps]) => must.push(`Same title on ${ps.map(x => '/' + x).join(', ')}: "${t}"`));
  Object.entries(descs).filter(([t, ps]) => t && ps.length > 1).forEach(([t, ps]) => must.push(`Same description on ${ps.map(x => '/' + x).join(', ')}`));
  // a toll-free line beside a local one is usually someone else's (a warranty or finance helpline), not a second business number
  const tollFree = t => /^\+?1?8(00|33|44|55|66|77|88)\d{7}$/.test(t);
  if (Object.keys(phones).some(t => !tollFree(t))) Object.keys(phones).filter(tollFree).forEach(t => delete phones[t]);
  if (Object.keys(phones).length > 1) should.push(`More than one phone number is linked: ${Object.entries(phones).map(([t, s]) => `${t} on ${[...s].length} page(s)`).join('; ')}. Fine if the business really has two lines; otherwise use the one on the Google listing everywhere (unless the listing's appears nowhere else the business publishes, which usually means a call-tracking line: local-search.md §3).`);
  if (!Object.keys(phones).length) must.push('No tap-to-call link on any page');

  // internal links resolve
  const checked = {};
  for (const entry of links) {
    const [h, from] = entry.split('\u0000');
    const u = h.split('#')[0];
    if (!(u in checked)) { try { const r = await ctx.request.get(u, { timeout: 20000 }); checked[u] = r.status(); } catch (e) { checked[u] = 'error'; } }
    if (checked[u] !== 200) must.push(`/${from}: link to ${u.replace(base, '/')} answers ${checked[u]}`);
  }
  await b.close();

  const uniq = a => [...new Set(a)];
  const order = l => { const i = pages.indexOf((l.match(/^\/([^:]*):/) || [, null])[1]); return i < 0 ? 99 : i; }, byPage = a => uniq(a).map((l, i) => [l, i]).sort((x, y) => order(x[0]) - order(y[0]) || x[1] - y[1]).map(x => x[0]);
  const M = byPage(must), S = byPage(should);
  const pass = M.length === 0;
  const L = [`# Site check: ${pass ? 'PASS' : 'FAIL'}`, '', `${base} · ${pages.length} pages · ${new Date().toISOString().slice(0, 16)}`, '',
    '| Page | Title | check.js must / should | Structured data |', '|---|---|---|---|',
    ...pages.map(pg => `| /${pg} | ${per[pg].title || ''} | ${skipPage ? 'skipped' : `${per[pg].must ?? '?'} / ${per[pg].should ?? '?'}`} | ${per[pg].ld || ''} |`), '',
    ...(reads.length ? ['## What a visitor reads first', '', 'Read this as someone with three other businesses open. Would you call this one?', '', ...reads, ''] : []),
    `## Must fix (${M.length})`, ...(M.length ? M.map(x => '- ' + x) : ['- none']), '',
    `## Should fix (${S.length})`, ...(S.length ? S.map(x => '- ' + x) : ['- none']), '',
    'Should-fix items are fixed too, unless DESIGN.md says why one is right as it is. Each page\'s screenshots and full report are in its folder here.'];
  fs.writeFileSync(path.join(out, 'gate.md'), L.join('\n'));
  console.log(L.join('\n'));
  process.exit(pass ? 0 : 1);
})();
