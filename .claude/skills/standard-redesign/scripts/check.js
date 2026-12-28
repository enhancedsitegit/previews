#!/usr/bin/env node
/*
  Checks for one page (site_check.js runs it on every page).

  Usage:  node check.js <url> <out-dir>
          (serve the folder first, e.g. `python3 -m http.server 8790` from its parent)

  Writes to <out-dir>:
    <w>-first.png and <w>-full.png for widths 360, 390, 768, 1024 and 1440
    report.md   readable findings, worst first
    report.json the same data

  It measures. It does not judge design: look at the screenshots yourself.
  Requires Playwright (require('playwright')).
*/
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const url = process.argv[2];
const out = process.argv[3] || 'check-out';
if (!url) { console.error('Usage: node check.js <url> <out-dir>'); process.exit(1); }
fs.mkdirSync(out, { recursive: true });

const WIDTHS = [[360, 640], [390, 664], [768, 1024], [1024, 768], [1440, 900]];
// links that open a map app: Google Maps URLs, short links, Apple Maps
const MAPFRAME = 'iframe[src*="google.com/maps"],iframe[src*="maps.google."],iframe[src*="openstreetmap.org"],iframe[src*="bing.com/maps"]';
const MAPS = 'a[href*="google.com/maps"],a[href*="maps.google."],a[href*="maps.app.goo.gl"],a[href*="goo.gl/maps"],a[href*="g.page/"],a[href*="maps.apple.com"]';

(async () => {
  const browser = await chromium.launch();
  const R = { url, when: new Date().toISOString(), widths: {}, load: null, phone: null };

  const atWidth = async ([w, h]) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 800, isMobile: w < 800 });
    const page = await ctx.newPage();
    const errors = [], failed = [], bad = [], embed = [];
    // Problems inside embedded frames (a Google map, a video) are listed apart: they are the
    // embed's own, or this machine's network blocking its host, not the page's code.
    const origin = new URL(url).origin;
    const inFrame = r => { try { return r.frame() !== page.mainFrame(); } catch (e) { return false; } };
    page.on('console', m => { if (m.type() !== 'error') return; const u = (m.location() || {}).url || '';
      if (u && !u.startsWith(origin) && !u.startsWith('data:')) embed.push('console: ' + m.text().slice(0, 120)); else errors.push(m.text().slice(0, 200)); });
    page.on('pageerror', e => errors.push('pageerror: ' + String(e.message).slice(0, 200)));
    // A sliced full-page screenshot briefly resizes the page, so a <picture> may start fetching another
    // source and cancel it. Cancelled requests during screenshots are the screenshot, not the page;
    // every other failure (and every 4xx/5xx response) still counts.
    let shooting = false;
    page.on('requestfailed', r => { const e = (r.failure() || {}).errorText || '';
      if (inFrame(r)) { if (!/ERR_ABORTED/.test(e)) embed.push('failed: ' + r.url().slice(0, 100) + ' (' + e + ')'); return; }
      if (!(shooting && /ERR_ABORTED/.test(e))) failed.push(r.url().slice(0, 160) + ' (' + e + ')'); });
    page.on('response', r => { if (r.status() < 400) return; const t = r.status() + ' ' + r.url().slice(0, 160);
      if (inFrame(r.request())) embed.push(t); else bad.push(t); });

    // first-load weight, measured once at 390
    const net = new Map();   // requestId -> {url, type, frame, bytes}
    let cdp = null;
    if (w === 390) {
      cdp = await ctx.newCDPSession(page);
      await cdp.send('Network.enable');
      cdp.on('Network.requestWillBeSent', e => net.set(e.requestId, { url: e.request.url, type: e.type, frame: e.frameId, bytes: 0 }));
      cdp.on('Network.loadingFinished', e => { const r = net.get(e.requestId); if (r) r.bytes = e.encodedDataLength; });
    }

    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
    await page.evaluate(() => document.fonts && document.fonts.ready);
    await page.waitForTimeout(700);
    if (w === 390) {
      // split: critical (HTML, CSS, JS, fonts, eager images) vs lazy images the browser fetched early
      const lazy = new Set(await page.evaluate(() => [...document.images].filter(i => i.loading === 'lazy').flatMap(i => {
        const u = [i.currentSrc, i.src]; (i.getAttribute('srcset') || '').split(',').forEach(c => { const x = c.trim().split(/\s+/)[0]; if (x) u.push(new URL(x, location.href).href); });
        const pic = i.closest('picture'); if (pic) pic.querySelectorAll('source[srcset]').forEach(so => so.getAttribute('srcset').split(',').forEach(c => { const x = c.trim().split(/\s+/)[0]; if (x) u.push(new URL(x, location.href).href); }));
        return u.filter(Boolean); })));
      const all = [...net.values()].filter(r => !r.url.startsWith('data:'));
      // A lazy-loaded embed (the map) that the browser starts early because it sits within a couple of screens
      // isn't needed for the first screen: its requests are listed apart, like early lazy images.
      const allLazyFrames = await page.evaluate(() => { const f = [...document.querySelectorAll('iframe')]; return f.length > 0 && f.every(x => x.loading === 'lazy'); });
      const mainId = allLazyFrames ? (await cdp.send('Page.getFrameTree')).frameTree.frame.id : null;
      const inLazyFrame = r => allLazyFrames && r.frame && r.frame !== mainId;
      const early = all.filter(r => (r.type === 'Image' && lazy.has(r.url)) || inLazyFrame(r)), crit = all.filter(r => !early.includes(r));
      const kb = a => Math.round(a.reduce((t, r) => t + r.bytes, 0) / 1024);
      R.load = { kb: kb(crit), requests: crit.length, lazyKb: kb(early), lazyRequests: early.length,
        files: crit.map(r => `${r.type} ${r.url.split('/').pop().split('?')[0] || '/'} ${Math.round(r.bytes / 1024)} KB`),
        note: 'measured from the server you used; a local python server does not compress, so HTML/CSS will be smaller on a real host' };
    }
    await page.screenshot({ path: path.join(out, `${w}-first.png`) });

    // scroll through so lazy images load, then back to top
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += Math.round(h * 0.8)) { await page.evaluate(yy => scrollTo(0, yy), y); await page.waitForTimeout(120); }
    await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(400);

    // an embedded map: measured at 390 from the top, then scrolled to so it loads
    if (w === 390) {
      const el = await page.$(MAPFRAME);
      if (el) {
        const info = await el.evaluate(f => { const r = f.getBoundingClientRect();
          return { title: (f.getAttribute('title') || '').trim(), lazy: f.getAttribute('loading') === 'lazy', w: Math.round(r.width), h: Math.round(r.height),
            top: Math.round(r.top + scrollY), pageH: document.documentElement.scrollHeight, inFirst: r.top < innerHeight && r.bottom > 0 }; });
        let loaded = false, why = '';
        try {
          await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(300);
          const fr = await el.contentFrame();
          if (!fr) why = 'no frame';
          else {
            await fr.waitForLoadState('load', { timeout: 15000 }).catch(() => {});
            if (/^chrome-error:|^about:blank/.test(fr.url())) why = 'the frame shows a browser error page (blocked or unreachable)';
            else { await page.waitForTimeout(1500); loaded = await fr.evaluate(() => document.querySelectorAll('canvas,img').length > 0 || document.body.innerText.trim().length > 0).catch(() => false); if (!loaded) why = 'the frame is empty'; }
          }
        } catch (e) { why = String(e.message).split('\n')[0].slice(0, 120); }
        R.map = { ...info, loaded, why };
        await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(400);
      }
    }

    const m = await page.evaluate(async () => {
      const vw = document.documentElement.clientWidth, dpr = 1.5;
      const vis = el => { const s = getComputedStyle(el), r = el.getBoundingClientRect();
        return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0 && r.width > 0 && r.height > 0 && !el.closest('[hidden],[inert],dialog:not([open])'); };
      const sel = el => { let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; else if (el.classList.length) s += '.' + [...el.classList].slice(0, 2).join('.'); return s; };

      // overflow
      const over = [];
      if (document.documentElement.scrollWidth > vw + 1) {
        document.querySelectorAll('body *').forEach(el => { const r = el.getBoundingClientRect();
          if (vis(el) && r.right > vw + 1 && getComputedStyle(el).position !== 'fixed' && !el.closest('[style*="overflow"],.scroller')) {
            let p = el.parentElement, clipped = false;
            while (p && p !== document.body) { const o = getComputedStyle(p).overflowX; if (o !== 'visible') { clipped = true; break; } p = p.parentElement; }
            if (!clipped) over.push(sel(el) + ' right=' + Math.round(r.right));
          } });
      }
      // text wider than its own box: a long word, number or email in a narrow column.
      // It can cause sideways scroll, or be cut off by a parent that hides overflow.
      const wide = [];
      document.querySelectorAll('body *').forEach(el => {
        if (!vis(el)) return; const s = getComputedStyle(el);
        if (s.display === 'inline' || s.overflowX !== 'visible' || el.closest('[style*="overflow"],.scroller')) return;
        const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1); if (!own) return;
        if (el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 2)
          wide.push(`${sel(el)} "${el.textContent.trim().replace(/\s+/g, ' ').slice(0, 30)}" needs ${el.scrollWidth}px, has ${el.clientWidth}px`);
      });

      // images
      const imgs = [...document.images].map(i => {
        const r = i.getBoundingClientRect();
        return { src: (i.currentSrc || i.src).split('/').pop().slice(0, 60), alt: i.getAttribute('alt'), nat: i.naturalWidth, shown: Math.round(r.width), visible: vis(i), complete: i.complete,
          hasWH: i.hasAttribute('width') && i.hasAttribute('height'), lazy: i.loading === 'lazy', top: Math.round(r.top + scrollY) };
      });
      const broken = imgs.filter(i => i.complete && i.nat === 0 && i.visible).map(i => i.src);
      const noAlt = imgs.filter(i => i.alt === null).map(i => i.src);
      // the best file a 1.5x screen could get: the widest srcset candidate (or src), measured in real pixels
      const realW = u => new Promise(res => { const im = new Image(); im.onload = () => res(im.naturalWidth); im.onerror = () => res(0); im.src = u; });
      const soft = [];
      for (const el of document.images) {
        const r = el.getBoundingClientRect(); if (!vis(el) || !r.width) continue;
        let best = el.currentSrc || el.src, bestW = 0;
        // in a <picture>, the browser uses the first <source> whose media matches; only then the img's own srcset
        const pic = el.parentElement && el.parentElement.tagName === 'PICTURE' ? el.parentElement : null;
        const act = pic && [...pic.querySelectorAll('source[srcset]')].find(so => !so.media || matchMedia(so.media).matches);
        const ss = (act && act.getAttribute('srcset')) || el.getAttribute('srcset') || '';
        ss.split(',').forEach(c => { const m = c.trim().match(/^(\S+)\s+(\d+)w$/); if (m && +m[2] > bestW) { bestW = +m[2]; best = new URL(m[1], location.href).href; } });
        const w = await realW(best);
        if (w && r.width * dpr > w * 1.02) soft.push(`${best.split('/').pop().slice(0, 50)} shown ${Math.round(r.width)}px, best file ${w}px (needs ≥ ${Math.round(r.width * dpr)})`);
      }
      const noWH = imgs.filter(i => !i.hasWH).map(i => i.src);

      // tap targets
      const small = [];
      document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,[role=button],summary,label[for]').forEach(el => {
        if (!vis(el)) return;
        const r = el.getBoundingClientRect(), s = getComputedStyle(el);
        if (el.tagName === 'INPUT' && (el.type === 'radio' || el.type === 'checkbox')) return; // judged by their label
        if (r.width <= 2 || r.height <= 2) return; // visually hidden (a screen-reader label, a skip link until focused)
        const inline = el.tagName === 'A' && s.display === 'inline' && el.closest('p,li,dd,blockquote,figcaption');
        if (inline) return; // links inside running text are exempt
        // a word link is as wide as its word: judge it by height; icon-only controls need 44 both ways
        const worded = (el.innerText || el.value || '').trim().length > 1;
        if (r.height < 43.5 || (!worded && r.width < 43.5)) small.push({ tiny: r.height < 24 || r.width < 24, t: `${sel(el)} "${(el.innerText || el.value || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 30)}" ${Math.round(r.width)}x${Math.round(r.height)}` });
      });

      // headings
      const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(vis).map(h => +h.tagName[1]);
      const h1 = document.querySelectorAll('h1').length, jumps = [];
      hs.forEach((l, i) => { if (i && l > hs[i - 1] + 1) jumps.push(`h${hs[i - 1]} → h${l}`); });

      // contrast (approximate: walks up for a solid background, skips text over images)
      const lum = c => { const v = c.map(x => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
      const cv = document.createElement('canvas'); cv.width = cv.height = 1; const cx = cv.getContext('2d', { willReadFrequently: true });
      const rgb = s => { if (!s || s === 'transparent' || !CSS.supports('color', s)) return null;   // any CSS colour, read back as one sRGB pixel
        cx.clearRect(0, 0, 1, 1); cx.fillStyle = s; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return { c: [d[0], d[1], d[2]], a: d[3] / 255 }; };
      const lowC = []; const seen = new Set();
      document.querySelectorAll('p,li,a,button,span,h1,h2,h3,h4,label,small,figcaption,dt,dd,td,th,blockquote,cite,strong,em').forEach(el => {
        if (!vis(el)) return;
        const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1); if (!own) return;
        const s = getComputedStyle(el), fg = rgb(s.color); if (!fg) return;
        let p = el, bg = null, overImg = false;
        while (p) { const ps = getComputedStyle(p); if (ps.backgroundImage !== 'none' && !/gradient/.test(ps.backgroundImage)) { overImg = true; break; }
          const b = rgb(ps.backgroundColor); if (b && b.a > 0.9) { bg = b.c; break; } if (b && b.a > 0.05) { overImg = true; break; } p = p.parentElement; }
        if (overImg) return; if (!bg) bg = [255, 255, 255];
        const against = g => { const a = lum(fg.c), b = lum(g); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); };
        let ratio = against(bg);
        const size = parseFloat(s.fontSize), bold = +s.fontWeight >= 700, large = size >= 24 || (bold && size >= 18.66);
        const need = large ? 3 : 4.5;
        if (ratio < need) {   // looks low: check what is really painted behind the words, which may be a photo or a panel that isn't a parent
          const y0 = scrollY, x0 = scrollX; el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
          const g = document.createRange(); g.selectNodeContents(el); const q = g.getBoundingClientRect(), under = document.elementsFromPoint(q.left + q.width / 2, q.top + q.height / 2); scrollTo({ left: x0, top: y0, behavior: 'instant' });
          for (const e of under) { if (/^(IMG|VIDEO|CANVAS)$/.test(e.tagName) || /url\(/.test(getComputedStyle(e).backgroundImage)) return; const b = rgb(getComputedStyle(e).backgroundColor); if (b && b.a > 0.9) { ratio = against(b.c); break; } } }
        if (ratio < need) { const k = sel(el) + ratio.toFixed(2); if (seen.has(k)) return; seen.add(k);
          lowC.push(`${sel(el)} "${el.textContent.trim().slice(0, 28)}" ${ratio.toFixed(2)}:1 (needs ${need})`); }
      });

      const fonts = [...document.fonts].filter(f => f.status === 'loaded').map(f => `${f.family} ${f.weight} ${f.style}`);
      return { over: over.slice(0, 12), wide: wide.slice(0, 12), docW: document.documentElement.scrollWidth, vw, broken, noAlt, soft, noWH, tiny: small.filter(x => x.tiny).map(x => x.t), small: small.filter(x => !x.tiny).map(x => x.t).slice(0, 25), smallCount: small.filter(x => !x.tiny).length,
        h1, headings: hs.join(' '), jumps, lowC: lowC.slice(0, 20), lowCount: lowC.length, fonts: [...new Set(fonts)], height: document.documentElement.scrollHeight,
        title: document.title, desc: (document.querySelector('meta[name=description]') || {}).content || '', robots: (document.querySelector('meta[name=robots]') || {}).content || '',
        ld: [...document.querySelectorAll('script[type="application/ld+json"]')].length, favicon: !!document.querySelector('link[rel~=icon]'), lang: document.documentElement.lang };
    });

    // lazy images started loading during the scroll-through: let them finish (4s at most) so the full-page shot isn't blank where they sit
    await page.evaluate(() => Promise.all([...document.images].filter(i => !i.complete).map(i => new Promise(r => { i.addEventListener('load', r); i.addEventListener('error', r); setTimeout(r, 4000); }))));
    shooting = true;
    await page.screenshot({ path: path.join(out, `${w}-full.png`), fullPage: true });
    // a phone page can be 8,000px+ tall, too tall to read as one image: also save it in readable pieces
    if (w === 390 || w === 1440) {
      const sliceH = w === 390 ? 1400 : 1800; let n = 0;
      for (let y = 0; y < m.height; y += sliceH) {
        n++; await page.screenshot({ path: path.join(out, `${w}-full-${n}.png`), fullPage: true, clip: { x: 0, y, width: m.vw, height: Math.min(sliceH, m.height - y) } });
      }
      R.slices = R.slices || {}; R.slices[w] = n;
    }
    R.widths[w] = { ...m, errors: [...new Set(errors)], failed, bad, embed };

    // phone-only checks at 390
    if (w === 390) {
      const first = await page.evaluate(MAPS => {
        const vh = innerHeight, vis = el => { const s = getComputedStyle(el), r = el.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0 && r.width > 0 && r.bottom > 0 && r.top < vh && !el.closest('[hidden],[inert],dialog:not([open])'); };
        const txt = el => (el.innerText || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 70);
        return {
          headings: [...document.querySelectorAll('h1,h2,h3')].filter(vis).map(txt),
          actions: [...document.querySelectorAll('a[href],button')].filter(vis).filter(el => { const r = el.getBoundingClientRect(), h = el.getAttribute('href');
            const home = /logo|brand|wordmark/i.test(el.className) || h === '#' || h === '#top' || h === './' || h === '/';   // the logo link isn't an action
            return r.height >= 36 && !home; }).map(el => (el.href && el.href.startsWith('tel:') ? '[tel] ' : '') + txt(el)),
          telVisible: [...document.querySelectorAll('a[href^="tel:"]')].some(vis),
          mapsVisible: [...document.querySelectorAll(MAPS)].some(vis),
          text: document.body.innerText.slice(0, 0)
        };
      }, MAPS);
      const scrollTel = {}, scrollMaps = {};
      for (const y of [1500, 4000]) {
        await page.evaluate(yy => scrollTo(0, yy), y); await page.waitForTimeout(600);
        const onScreen = sel => page.evaluate(sel => [...document.querySelectorAll(sel)].some(el => { const s = getComputedStyle(el), r = el.getBoundingClientRect();
          return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.top >= 0 && r.bottom <= innerHeight && !el.closest('[hidden],[inert]'); }), sel);
        scrollTel[y] = await onScreen('a[href^="tel:"]');
        scrollMaps[y] = await onScreen(MAPS);
      }
      R.phone = { firstScreen: first, telAt: scrollTel, mapsAt: scrollMaps };
    }
    await ctx.close();
  };
  const todo = [...WIDTHS];   // three widths at a time: most of a width is waiting for the page to settle
  await Promise.all([0, 1, 2].map(async () => { while (todo.length) await atWidth(todo.shift()); }));
  await browser.close();

  // ---- report ----
  const L = [], must = [], should = [];
  const all = (k) => Object.entries(R.widths).filter(([, v]) => (Array.isArray(v[k]) ? v[k].length : v[k]));
  // merge identical findings across widths: "… (at 360, 390, 768px)"
  const merged = (list, label, pick) => { const g = new Map();
    Object.entries(R.widths).forEach(([w, v]) => { const items = pick(v); if (!items || !items.length) return;
      items.forEach(it => { const k = String(it); if (!g.has(k)) g.set(k, []); g.get(k).push(w); }); });
    const byW = new Map(); g.forEach((ws, it) => { const k = ws.join(', '); if (!byW.has(k)) byW.set(k, []); byW.get(k).push(it); });
    byW.forEach((items, ws) => list.push(`${label} (at ${ws}px): ${items.slice(0, 10).join('; ')}${items.length > 10 ? ` …and ${items.length - 10} more` : ''}`)); };
  merged(must, 'Console/page errors', v => [...new Set(v.errors)]);
  merged(must, 'HTTP errors', v => [...new Set(v.bad)]);
  merged(must, 'Failed requests', v => [...new Set(v.failed)]);
  merged(must, 'Sideways scroll', v => v.docW > v.vw + 1 ? (v.over.length ? v.over.map(x => x.replace(/ right=\d+/, '')) : v.wide.length ? v.wide.map(x => 'likely ' + x) : ['source not found']) : []);
  merged(must, 'Broken images', v => v.broken);
  const w390 = R.widths[390] || {};
  if (w390.noAlt && w390.noAlt.length) must.push(`Images with no alt attribute: ${w390.noAlt.join(', ')}`);
  if (w390.h1 !== 1) must.push(`Expected exactly one <h1>, found ${w390.h1}`);
  if (R.phone && !R.phone.firstScreen.telVisible && !(R.phone.firstScreen.actions || []).length) must.push('No action at all in the first phone screen');
  { const soft = new Map();
    Object.entries(R.widths).forEach(([w, v]) => v.soft.forEach(x => { const m = x.match(/^(.*) shown (\d+)px, best file (\d+)px/); if (!m) return;
      const o = soft.get(m[1]) || { file: +m[3], ws: [], max: 0 }; o.ws.push(w); o.max = Math.max(o.max, +m[2]); soft.set(m[1], o); }));
    if (soft.size) should.push('Photos shown wider than their best file supports, so blurry on 1.5x screens: ' +
      [...soft].map(([n, o]) => `${n} (file ${o.file}px; shown up to ${o.max}px, at ${o.ws.join('/')}px; keep it ≤ ${Math.floor(o.file / 1.5)}px wide)`).join('; ')); }
  if (R.map) {
    if (!R.map.title) must.push('The map iframe has no title, so screen readers announce an unnamed frame: add title="Map showing NAME at STREET, TOWN"');
    if (!R.map.lazy) should.push('The map iframe loads with the page: add loading="lazy" so it waits until the visitor scrolls near it');
    if (R.map.inFirst) should.push('The map is in the first phone screen: move it to the location section; up top, the Directions link does the job without the weight');
    if (!R.map.loaded) should.push(`The embedded map did not load here (${R.map.why}). If this machine's network blocks the map's host, that is the network: check the live page on a phone. Otherwise check the embed address`);
  }
  if (w390.tiny && w390.tiny.length) must.push(`Tap targets under 24px at 390px (fails WCAG 2.2 target size): ${w390.tiny.join('; ')}`);
  if (w390.smallCount) should.push(`${w390.smallCount} tap targets between 24 and 44px at 390px (aim for 44px tall, and 44px wide for icon-only controls; text links inside paragraphs are already exempt): ${w390.small.join('; ')}`);
  if (w390.jumps && w390.jumps.length) should.push(`Heading levels skip: ${w390.jumps.join(', ')}`);
  merged(should, 'Low-contrast text (approximate; check by eye)', v => v.lowC);
  merged(should, 'Text wider than its box (overflows or gets cut off; allow it to wrap, e.g. overflow-wrap:anywhere, or give the column more room)', v => v.docW > v.vw + 1 && !v.over.length ? [] : v.wide);
  if (w390.noWH && w390.noWH.length) should.push(`Images without width/height (layout shift): ${w390.noWH.join(', ')}`);
  if (R.load && (R.load.kb > 500 || R.load.requests > 20)) should.push(`Critical first load ${R.load.kb} KB in ${R.load.requests} requests (budget ~500 KB / 20): ${R.load.files.join(', ')}`);
  if (!w390.robots || !/noindex/.test(w390.robots)) should.push('No noindex robots meta (this is a preview)');
  if (!w390.desc) should.push('No meta description');
  if (!w390.favicon) should.push('No favicon');
  if (!w390.ld && !/\/pitch\//.test(url)) should.push('No LocalBusiness JSON-LD'); // the owner pitch is noindex and for the owner, so it needs none
  if (!w390.lang) should.push('No lang attribute on <html>');

  L.push(`# Check report`, ``, `${url}  ·  ${R.when}`, ``);
  L.push(`## Must fix (${must.length})`, ...(must.length ? must.map(x => '- ' + x) : ['- none']), ``);
  L.push(`## Should fix (${should.length})`, ...(should.length ? should.map(x => '- ' + x) : ['- none']), ``);
  L.push(`## Facts`);
  L.push(R.map ? `- Embedded map: yes, ${R.map.w}×${R.map.h}px at 390px, ${R.map.top}px down a ${R.map.pageH}px page; lazy: ${R.map.lazy ? 'yes' : 'no'}; title: "${R.map.title}"; loaded here: ${R.map.loaded ? 'yes' : 'no'}`
      : '- Embedded map: none', '  (expected under the address in the location section if customers come to the business; none if the business comes to them)');
  { const e = [...new Set(Object.values(R.widths).flatMap(v => v.embed || []))];
    if (e.length) L.push(`- Inside embedded frames (maps, videos), not counted above: ${e.length} issue(s), e.g. ${e.slice(0, 4).join('; ')}`); }
  if (R.load) L.push(`- Critical first load at 390px: ${R.load.kb} KB in ${R.load.requests} requests (HTML, CSS, JS, fonts, eager images; ${R.load.note})`,
    `- Plus lazy images and lazy embeds (the map) the browser fetched early because they sit within a few screens of the top: ${R.load.lazyKb} KB in ${R.load.lazyRequests} requests (not counted against the budget)`,
    `- Critical files: ${R.load.files.join(', ')}`);
  L.push(`- Fonts loaded: ${(w390.fonts || []).join(', ') || 'none detected'}`);
  L.push(`- Title: ${w390.title || '(none)'}`, `- Description: ${w390.desc || '(none)'}`, `- Robots: ${w390.robots || '(none)'}`);
  L.push(`- Heading outline at 390px: ${w390.headings}`);
  Object.entries(R.widths).forEach(([w, v]) => L.push(`- ${w}px: page height ${v.height}px`));
  if (R.phone) {
    L.push(``, `## First phone screen (390×664)`);
    L.push(`- Headings: ${R.phone.firstScreen.headings.map(x => '“' + x + '”').join(', ') || '(none)'}`);
    L.push(`- Actions: ${R.phone.firstScreen.actions.map(x => '“' + x + '”').join(', ') || '(none)'}`);
    L.push(`- A tel: link visible: ${R.phone.firstScreen.telVisible ? 'yes' : 'no'}`);
    L.push(`- A tel: link on screen after scrolling to 1500px: ${R.phone.telAt[1500] ? 'yes' : 'no'}; to 4000px: ${R.phone.telAt[4000] ? 'yes' : 'no'}`,
      `  (expected "yes" only if phone calls are a ranked contact path; otherwise judge whether the main action is reachable)`);
    L.push(`- A Google Maps / directions link visible: ${R.phone.firstScreen.mapsVisible ? 'yes' : 'no'}; on screen after scrolling to 1500px: ${R.phone.mapsAt[1500] ? 'yes' : 'no'}; to 4000px: ${R.phone.mapsAt[4000] ? 'yes' : 'no'}`,
      `  (expected "yes" everywhere if customers come to the business; not needed if the business comes to them)`);
  }
  L.push(``, `Screenshots: ${WIDTHS.map(([w]) => w + '-first.png / ' + w + '-full.png').join(', ')}`);
  if (R.slices) L.push(`Full pages in readable pieces: ${Object.entries(R.slices).map(([w, n]) => `${w}-full-1.png … ${w}-full-${n}.png`).join(', ')}`);
  fs.writeFileSync(path.join(out, 'report.md'), L.join('\n') + '\n');
  fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(R, null, 1));
  console.log(L.join('\n'));
})().catch(e => { console.error(e); process.exit(1); });
