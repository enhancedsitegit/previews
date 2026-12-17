// Build checks for the three Standard preview sites under standard-site-previews/. Exit code 1 if anything fails.
// Serve the repo's PARENT folder so pages live under /previews/, for example:
//   cd .. && python3 -m http.server 8124
//   BASE=http://localhost:8124/previews/ node previews/standard-site-build/checks.js
// Checks:
//   count    no [data-count] (count-up animations) in any built page
//   title404 each site's 404 title differs from its home title (static and after scripts run)
//   img      every visible <img> file is at least 1.5x its CSS width (1440 @2x and 390 @3x)
//   sep      no line starts or ends with a separator glyph (/ · | •), text or ::before
//   bar      on phones, tapping a town, FAQ or filter never leaves the result under the bottom bar
//   edge     no visible text starts at x<16 at 1440
//   srcset   every src and srcset candidate on every page returns 200; no visible <img> is broken at 1x, 2x or 3x
//   tapcon   after each scripted tap, the revealed text has contrast 4.5:1 (3:1 for large text)
//   border   no visible text touches its own box's border (gap under 4px)
//   phonewrap every phone number in visible text sits on one line
//   widow    no block of 6+ words ends on a line under 90px (a last line that is one whole link is allowed)
//   perf     iPhone 13 @3x: no image fetched twice in two sizes, above-the-fold images <= 250K, none over 200K, LCP is text or <img fetchpriority=high>
//   anchors  clicking each visible in-page #link puts its target between the sticky header and 40px below it (1440, 390)
const {chromium, devices} = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const BASE = process.env.BASE || 'http://localhost:8124/previews/';
const SITES = ['standard-site-previews/jt-burke-roofing', 'standard-site-previews/elite-heating-air', 'standard-site-previews/first-choice-lawn-tree'];
// Photos that exist only at their original small size: shown no wider than 1x until the owner sends originals (design-notes/standard-site-build-notes/PHOTO-LIST.md). Upscales don't count as detail.
const LOWRES = ['after.webp', 'before-m.webp'];
const fails = [];
const fail = (k, u, m) => { fails.push(`${k} ${u} ${m}`); console.log('FAIL', k, u, m); };

function routes() {
  const urls = [];
  for (const s of SITES) {
    const x = fs.readFileSync(path.join(ROOT, s, 'sitemap.xml'), 'utf8');
    for (const m of x.matchAll(/<loc>[^<]*?previews\/([^<]*)<\/loc>/g)) urls.push(m[1]);
  }
  return urls;
}
function walk(d, out = []) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p, out); else if (f.endsWith('.html')) out.push(p);
  }
  return out;
}

const SEP_SCAN = () => {
  const SEP = /[\/·|•]/, bad = [];
  const vis = e => e.offsetParent && !e.closest('[hidden],[aria-hidden=true],script,style,svg,.skip,.f-skip');
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    const t = n.textContent; if (!SEP.test(t) || !vis(n.parentElement)) continue;
    if (n.parentElement.closest('a[href^="http"],code,time')) continue;
    for (let i = 0; i < t.length; i++) {
      if (!SEP.test(t[i])) continue;
      if (t[i] === '/' && (/\w/.test(t[i - 1] || '') && /\w/.test(t[i + 1] || ''))) continue; // and/or, 24/7
      const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1);
      const q = r.getBoundingClientRect(); if (!q.width) continue;
      // next visible glyph
      let j = i + 1; while (j < t.length && /\s/.test(t[j])) j++;
      let nq = null;
      if (j < t.length) { const r2 = document.createRange(); r2.setStart(n, j); r2.setEnd(n, j + 1); nq = r2.getBoundingClientRect(); }
      let k = i - 1; while (k >= 0 && /\s/.test(t[k])) k--;
      let pq = null;
      if (k >= 0) { const r3 = document.createRange(); r3.setStart(n, k); r3.setEnd(n, k + 1); pq = r3.getBoundingClientRect(); }
      // separator alone in its text node: compare with the neighbouring element's first/last line box
      const near = (node, last) => { if (!node) return null; const r = document.createRange(); r.selectNodeContents(node); const rs = [...r.getClientRects()].filter(x => x.width); return rs.length ? rs[last ? rs.length - 1 : 0] : null; };
      if (!nq) nq = near(n.nextSibling, false);
      if (!pq) pq = near(n.previousSibling, true);
      if ((nq && nq.top > q.bottom - 2) || (pq && pq.bottom < q.top + 2))
        bad.push(`"${t.slice(Math.max(0, i - 18), i + 18).replace(/\s+/g, ' ').trim()}"`);
    }
  }
  // CSS separators drawn with ::before on list items
  document.querySelectorAll('li').forEach(li => {
    if (!vis(li) || !li.previousElementSibling) return;
    const c = getComputedStyle(li, '::before').content;
    if (!c || !/^["'][\/·|•]["']$/.test(c.trim())) return;
    if (li.offsetTop > li.previousElementSibling.offsetTop + 4) bad.push(`::before at line start: ${li.textContent.trim().slice(0, 24)}`);
  });
  return bad;
};

const CONTRAST = el => {
  const lum = c => { const v = c.match(/[\d.]+/g).map(Number); const f = x => (x /= 255) <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; return [.2126 * f(v[0]) + .7152 * f(v[1]) + .0722 * f(v[2]), v[3] === undefined ? 1 : v[3]]; };
  const bgOf = e => { for (; e; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.backgroundImage !== 'none' && !/gradient/.test(cs.backgroundImage)) return null; const c = cs.backgroundColor; const a = (c.match(/[\d.]+/g) || [])[3]; if (a === undefined || +a > .9) return c; } return 'rgb(255,255,255)'; };
  const out = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) {
    if (!n.textContent.trim() || !n.parentElement.offsetParent) continue;
    const e = n.parentElement, cs = getComputedStyle(e), bg = bgOf(e); if (!bg) continue;
    const [lf] = lum(cs.color), [lb] = lum(bg), r = (Math.max(lf, lb) + .05) / (Math.min(lf, lb) + .05);
    const big = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && +cs.fontWeight >= 700);
    if (r < (big ? 3 : 4.5)) out.push(`"${n.textContent.trim().slice(0, 30)}" ${r.toFixed(2)}:1`);
  }
  return out;
};
const BORDER_SCAN = () => {
  const out = [];
  for (const e of document.body.querySelectorAll('*')) {
    if (!e.offsetParent || e.closest('[hidden],[aria-hidden=true],svg,script,style,input,select,textarea,.skip,.f-skip')) continue;
    const cs = getComputedStyle(e), side = k => parseFloat(cs['border' + k + 'Width']) > 0 && cs['border' + k + 'Style'] !== 'none' && !/rgba\(.*, 0\)$/.test(cs['border' + k + 'Color']);
    const L = side('Left'), R = side('Right'), T = side('Top'), B = side('Bottom'), box = L && R && T && B;
    if (!L && !R && !box) continue;
    const q = e.getBoundingClientRect();
    const il = q.left + parseFloat(cs.borderLeftWidth), ir = q.right - parseFloat(cs.borderRightWidth), it = q.top + parseFloat(cs.borderTopWidth), ib = q.bottom - parseFloat(cs.borderBottomWidth);
    for (const n of e.childNodes) {
      if (n.nodeType !== 3 || !n.textContent.trim()) continue;
      const rg = document.createRange(); rg.selectNodeContents(n);
      for (const t of rg.getClientRects()) {
        if (!t.width) continue;
        const g = Math.min(L ? t.left - il : 99, R ? ir - t.right : 99, box ? t.top - it : 99, box ? ib - t.bottom : 99);
        if (g < 4) { out.push(`"${n.textContent.trim().slice(0, 30)}" ${Math.round(g)}px from its border`); break; }
      }
    }
  }
  return out;
};

const WIDOW_SCAN = () => {
  const texts = e => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), o = []; let n; while ((n = w.nextNode())) o.push(n); return o; };
  const lines = e => { const L = []; texts(e).forEach(n => { if (!n.textContent.trim()) return; const r = document.createRange(); r.selectNodeContents(n); for (const q of r.getClientRects()) { if (!q.width) continue; const m = q.top + q.height / 2; const l = L.find(x => Math.abs(m - x.m) < q.height / 2); if (l) { l.a = Math.min(l.a, q.left); l.b = Math.max(l.b, q.right); } else L.push({m, a: q.left, b: q.right, n}); } }); return L.sort((x, y) => x.m - y.m); };
  const out = [];
  for (const e of document.querySelectorAll('p,li,blockquote,figcaption,dd')) {
    if (!e.offsetParent || e.closest('[hidden],[aria-hidden=true]')) continue;
    if (/flex|grid/.test(getComputedStyle(e).display)) continue;
    const t = e.textContent.trim(); if (t.split(/\s+/).length < 6) continue;
    const L = lines(e); if (L.length < 2) continue; const l = L[L.length - 1]; if (l.b - l.a >= 90) continue;
    const a = l.n.parentElement.closest('a,button'); if (a && e.contains(a)) { const q = a.getClientRects()[0]; if (q && Math.abs(q.top + q.height / 2 - l.m) < q.height) continue; }
    out.push(`"…${t.slice(-36).replace(/\s+/g, ' ')}" last line ${Math.round(l.b - l.a)}px`);
  }
  return out;
};
const PHONE_SCAN = () => {
  const out = [], re = /\(\d{3}\)[ \u00a0]\d{3}-\d{4}|\b\d{3}-\d{3}-\d{4}\b/g, w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) {
    if (!n.parentElement.offsetParent || n.parentElement.closest('script,style,[hidden]')) continue;
    for (const m of n.textContent.matchAll(re)) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const tops = new Set([...r.getClientRects()].filter(q => q.width).map(q => Math.round(q.top))); if (tops.size > 1) out.push(`"${m[0]}" breaks across lines`); }
  }
  document.querySelectorAll('.pn').forEach(e => {
    if (!e.getClientRects().length || e.closest('[hidden]')) return; // fixed bars have no offsetParent
    if (/[A-Za-z]\(\d{3}\)/.test(e.parentElement.innerText)) out.push(`"${e.parentElement.innerText.trim().slice(0, 30)}" has no space before the number`);
    // the gap from the last glyph before the number to "(" is one word space (under 0.45em), not a flex gap
    let box = e.parentElement; while (box.parentElement && getComputedStyle(box).display.startsWith("inline")) box = box.parentElement; // a flex item is blockified, so start at the parent
    const tw = document.createTreeWalker(box, NodeFilter.SHOW_TEXT); let n, prev = null;
    while ((n = tw.nextNode())) { if (e.contains(n)) break; if (n.textContent.trim()) prev = n; }
    if (!prev) return;
    const s = prev.textContent.replace(/\s+$/, ''); const r1 = document.createRange(); r1.setStart(prev, s.length - 1); r1.setEnd(prev, s.length);
    const r2 = document.createRange(); r2.setStart(e.firstChild, 0); r2.setEnd(e.firstChild, 1);
    const a = r1.getBoundingClientRect(), b = r2.getBoundingClientRect(), fs = parseFloat(getComputedStyle(e).fontSize);
    if (Math.abs(a.top - b.top) < b.height / 2 && b.left - a.right > 0.45 * fs) out.push(`"${s.slice(-12)} ${e.textContent}" gap ${Math.round(b.left - a.right)}px at ${fs}px type`);
  });
  return out;
};

(async () => {
  // 1. count-ups
  for (const f of walk(ROOT).filter(f => !f.includes('node_modules') && !f.includes(`${path.sep}src${path.sep}`)))
    if (/data-count=/.test(fs.readFileSync(f, 'utf8'))) fail('count', path.relative(ROOT, f), 'has [data-count]');

  const b = await chromium.launch();
  const urls = routes();

  // 2. 404 titles
  for (const s of SITES) {
    const home = (fs.readFileSync(path.join(ROOT, s, 'index.html'), 'utf8').match(/<title>([^<]*)/) || [])[1];
    const nf = (fs.readFileSync(path.join(ROOT, s, '404.html'), 'utf8').match(/<title>([^<]*)/) || [])[1];
    if (!nf || nf === home) fail('title404', s, 'static title equals home');
    const p = await b.newPage(); await p.goto(BASE + s + '/404.html'); await p.waitForTimeout(300);
    const live = await p.title(); await p.close();
    if (!/not found/i.test(live)) fail('title404', s, `runtime title "${live}"`);
  }

  // srcset: every candidate URL returns 200
  {
    const p = await b.newPage(), seen = new Map();
    for (const u of [...urls, ...SITES.map(s => s + '/404.html')]) {
      await p.goto(BASE + u, {waitUntil: 'domcontentloaded'});
      const list = await p.evaluate(() => [...document.querySelectorAll('img[src],img[srcset],source[srcset]')].flatMap(i => [i.getAttribute('src'), ...(i.getAttribute('srcset') || '').split(',').map(c => c.trim().split(/\s+/)[0])]).filter(Boolean).map(x => new URL(x, document.baseURI).href));
      for (const x of list) {
        if (!seen.has(x)) seen.set(x, (await p.request.get(x).catch(() => ({status: () => 0}))).status());
        if (seen.get(x) !== 200) fail('srcset', u, `${x.replace(BASE, '')} -> ${seen.get(x)}`);
      }
    }
    await p.close();
  }

  // 3-4, 6. per route, desktop and phone (the 1x pass only looks for broken images)
  for (const vp of [{w: 1440, h: 900, d: 2}, {w: 390, h: 844, d: 3}, {w: 1280, h: 800, d: 1, lite: true}, {w: 390, h: 844, d: 1, lite: true}, {w: 390, h: 844, d: 2, lite: true}]) {
    const p = await b.newPage({viewport: {width: vp.w, height: vp.h}, deviceScaleFactor: vp.d});
    for (const u of [...urls, ...SITES.map(s => s + '/404.html')]) {
      await p.goto(BASE + u, {waitUntil: 'networkidle'});
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 25)); } scrollTo(0, 0); });
      await p.waitForTimeout(250);
      (await p.evaluate(() => [...document.images].filter(i => i.offsetParent && !i.closest('[hidden]') && i.complete && !i.naturalWidth).map(i => i.currentSrc || i.src))).forEach(m => fail('srcset', `${u} @${vp.w}x${vp.d}`, `broken image ${m}`));
      if (vp.lite) continue;
      (await p.evaluate(BORDER_SCAN)).forEach(m => fail('border', `${u} @${vp.w}`, m));
      await p.waitForTimeout(300);
      (await p.evaluate(WIDOW_SCAN)).forEach(m => fail('widow', `${u} @${vp.w}`, m));
      (await p.evaluate(PHONE_SCAN)).forEach(m => fail('phonewrap', `${u} @${vp.w}`, m));
      const imgs = await p.evaluate(async (LOWRES) => {
        const out = [];
        for (const i of document.images) {
          const q = i.getBoundingClientRect();
          if (!(q.width > 0 && i.offsetParent && !i.closest('[hidden]') && i.naturalWidth) || /\.svg/.test(i.currentSrc)) continue;
          const im = new Image(); im.src = i.currentSrc; await im.decode().catch(() => {});
          const need = LOWRES.includes(i.currentSrc.split('/').pop()) ? 0.99 : 1.5;
          if (im.naturalWidth < need * q.width) out.push(`${i.currentSrc.split('/').pop()} ${im.naturalWidth}px at ${Math.round(q.width)} CSS px`);
        }
        return out;
      }, LOWRES);
      imgs.forEach(m => fail('img', `${u} @${vp.w}`, m));
      (await p.evaluate(SEP_SCAN)).forEach(m => fail('sep', `${u} @${vp.w}`, m));
      if (vp.w === 1440) {
        const edge = await p.evaluate(() => {
          const out = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
          while ((n = w.nextNode())) {
            if (!n.textContent.trim()) continue; const e = n.parentElement;
            if (e.closest('[hidden],[aria-hidden=true],.skip,.f-skip,script,style')) continue;
            const cs = getComputedStyle(e); if (cs.visibility == 'hidden' || cs.display == 'none') continue;
            const rg = document.createRange(); rg.selectNodeContents(n);
            for (const q of rg.getClientRects()) if (q.width && q.left < 16) { out.push(`"${n.textContent.trim().slice(0, 40)}" x=${Math.round(q.left)}`); break; }
          }
          return out;
        });
        edge.forEach(m => fail('edge', u, m));
      }
    }
    await p.close();
  }

  // anchors: every visible in-page link lands its target just under the sticky header
  for (const vp of [{w: 1440, h: 900}, {w: 390, h: 844}]) {
    const p = await b.newPage({viewport: {width: vp.w, height: vp.h}});
    for (const u of urls) {
      await p.goto(BASE + u, {waitUntil: 'networkidle'});
      const hs = await p.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="#"]')].filter(a => a.getClientRects().length && !a.closest('[hidden]') && getComputedStyle(a).visibility != 'hidden').map(a => a.getAttribute('href')).filter(h => h.length > 1 && !/^#\//.test(h)))]);
      for (const h of hs) {
        await p.goto(BASE + u, {waitUntil: 'networkidle'});
        const loc = p.locator(`a[href="${h}"]:visible`).first();
        if (!(await loc.count())) continue;
        await loc.click({timeout: 3000}).catch(() => {});
        await p.waitForTimeout(900);
        const r = await p.evaluate(h => {
          const t = document.getElementById(decodeURIComponent(h.slice(1)));
          if (!t) return `no target ${h}`;
          let hdr = 0;
          for (const e of document.querySelectorAll('body *')) {
            const cs = getComputedStyle(e);
            if ((cs.position == 'sticky' || cs.position == 'fixed') && cs.display != 'none') { const q = e.getBoundingClientRect(); if (q.top <= 1 && q.height && q.height < 200 && q.width > innerWidth / 2) hdr = Math.max(hdr, q.bottom); }
          }
          const top = t.getBoundingClientRect().top;
          const maxY = document.documentElement.scrollHeight - innerHeight, atEnd = scrollY < 1 || scrollY >= maxY - 1;
          return (top >= hdr - 2 && top <= hdr + 40) || (atEnd && top >= hdr - 2 && top < innerHeight) ? null : `${h} target top ${Math.round(top)} (header ${Math.round(hdr)}, scrollY ${Math.round(scrollY)})`;
        }, h);
        if (r) fail('anchors', `${u} @${vp.w}`, r);
      }
    }
    await p.close();
  }

  // perf: iPhone 13 at DPR 3, no throttle. No image fetched twice in two sizes; above-the-fold images <= 250K;
  // no image over 200K; the LCP element is text or an <img fetchpriority=high>
  {
    const ctx = await b.newContext({...devices['iPhone 13']});
    for (const u of [...urls, ...SITES.map(s => s + '/404.html')]) {
      const p = await ctx.newPage();
      await p.addInitScript(() => { window.__lcp = null; new PerformanceObserver(l => { const e = l.getEntries(); if (e.length) window.__lcp = e[e.length - 1].element; }).observe({type: 'largest-contentful-paint', buffered: true}); });
      await p.goto(BASE + u, {waitUntil: 'networkidle'});
      await p.waitForTimeout(300);
      const r = await p.evaluate(() => {
        const out = [], imgs = performance.getEntriesByType('resource').filter(x => /\.(jpe?g|png|webp|avif|gif)(\?|$)/.test(x.name));
        const by = {};
        for (const x of imgs) { const k = x.name.split('/').pop().replace(/\.\w+$/, '').replace(/-(hd|\d+w?)$/, ''); (by[k] = by[k] || new Set()).add(x.name.split('/').pop()); }
        for (const k in by) if (by[k].size > 1) out.push(`${[...by[k]].join(' + ')} both downloaded`);
        for (const x of imgs) if (x.encodedBodySize > 200 * 1024) out.push(`${x.name.split('/').pop()} ${Math.round(x.encodedBodySize / 1024)}K > 200K`);
        let fold = 0;
        for (const i of document.images) { const q = i.getBoundingClientRect(); if (!q.width || q.top >= innerHeight || q.bottom <= 0) continue; const e = imgs.find(x => x.name === i.currentSrc); if (e) fold += e.encodedBodySize; }
        if (fold > 250 * 1024) out.push(`above-the-fold images ${Math.round(fold / 1024)}K > 250K`);
        const l = window.__lcp;
        if (l && l.tagName === 'IMG' && l.getAttribute('fetchpriority') !== 'high') out.push(`LCP is ${l.currentSrc.split('/').pop()} without fetchpriority=high`);
        return out;
      });
      r.forEach(m => fail('perf', u, m));
      await p.close();
    }
    await ctx.close();
  }

  // 5. phone bar after interactions
  const ctx = await b.newContext({...devices['iPhone 13']});
  const p = await ctx.newPage();
  for (const u of urls) {
    await p.goto(BASE + u, {waitUntil: 'networkidle'});
    const n = await p.evaluate(() => document.querySelectorAll('.tbtn, details > summary, .filt button').length);
    for (let i = 0; i < Math.min(n, 4); i++) {
      const box = await p.evaluate(i => {
        const t = document.querySelectorAll('.tbtn, details > summary, .filt button')[i];
        if (!t || !t.offsetParent) return null;
        const r = t.getBoundingClientRect(); scrollBy(0, r.top - innerHeight * 0.62); return true;
      }, i);
      if (!box) continue;
      await p.waitForTimeout(250);
      await p.locator('.tbtn, details > summary, .filt button').nth(i).tap().catch(() => {});
      await p.waitForTimeout(800);
      const hit = await p.evaluate(i => {
        const bar = [...document.querySelectorAll('.dock,.bar')].find(d => getComputedStyle(d).display != 'none');
        if (!bar) return null; const br = bar.getBoundingClientRect(); if (br.top >= innerHeight - 1) return null;
        const t = document.querySelectorAll('.tbtn, details > summary, .filt button')[i];
        let res = null;
        if (t.matches('.tbtn')) res = t.closest('.tcheck') && t.closest('.tcheck').querySelector('[aria-live]');
        else if (t.matches('summary')) res = t.parentElement.open ? t.nextElementSibling : null;
        else res = t;
        if (!res || !res.textContent.trim()) return null;
        const r = res.getBoundingClientRect();
        return r.top < br.top - 8 ? null : `result "${res.textContent.trim().slice(0, 30)}" at y${Math.round(r.top)} under bar at y${Math.round(br.top)}`;
      }, i);
      if (hit) fail('bar', u, hit);
      const con = await p.evaluate(([i, src]) => {
        const CON = eval('(' + src + ')');
        const t = document.querySelectorAll('.tbtn, details > summary, .filt button')[i];
        const res = t.matches('.tbtn') ? t.closest('.tcheck') && t.closest('.tcheck').querySelector('[aria-live]') : t.matches('summary') ? (t.parentElement.open ? t.parentElement : null) : t.closest('[role=group]') || t;
        return res ? CON(res) : [];
      }, [i, CONTRAST.toString()]);
      con.forEach(m => fail('tapcon', u, m));
      await p.evaluate(i => { const t = document.querySelectorAll('.tbtn, details > summary, .filt button')[i]; if (t.matches('summary') && t.parentElement.open) t.parentElement.open = false; }, i);
    }
  }
  await b.close();
  console.log(fails.length ? `\n${fails.length} failures` : 'all checks passed');
  process.exitCode = fails.length ? 1 : 0;
})();
