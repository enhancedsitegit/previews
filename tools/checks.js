// Build checks for the three preview sites. Exit code 1 if anything fails.
// Serve the repo's PARENT folder so pages live under /previews/, for example:
//   cd .. && python3 -m http.server 8124
//   BASE=http://localhost:8124/previews/ node previews/tools/checks.js
// Checks:
//   count    no [data-count] (count-up animations) in any built page
//   title404 each site's 404 title differs from its home title (static and after scripts run)
//   img      every visible <img> file is at least 1.5x its CSS width (1440 @2x and 390 @3x)
//   sep      no line starts or ends with a separator glyph (/ · | •), text or ::before
//   bar      on phones, tapping a town, FAQ or filter never leaves the result under the bottom bar
//   edge     no visible text starts at x<16 at 1440
const {chromium, devices} = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const BASE = process.env.BASE || 'http://localhost:8124/previews/';
const SITES = ['jtb', 'elite', 'fcts'];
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

  // 3-4, 6. per route, desktop and phone
  for (const vp of [{w: 1440, h: 900, d: 2}, {w: 390, h: 844, d: 3}]) {
    const p = await b.newPage({viewport: {width: vp.w, height: vp.h}, deviceScaleFactor: vp.d});
    for (const u of [...urls, ...SITES.map(s => s + '/404.html')]) {
      await p.goto(BASE + u, {waitUntil: 'networkidle'});
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 25)); } scrollTo(0, 0); });
      await p.waitForTimeout(250);
      const imgs = await p.evaluate(async () => {
        const out = [];
        for (const i of document.images) {
          const q = i.getBoundingClientRect();
          if (!(q.width > 0 && i.offsetParent && !i.closest('[hidden]') && i.naturalWidth) || /\.svg/.test(i.currentSrc)) continue;
          const im = new Image(); im.src = i.currentSrc; await im.decode().catch(() => {});
          if (im.naturalWidth < 1.5 * q.width) out.push(`${i.currentSrc.split('/').pop()} ${im.naturalWidth}px at ${Math.round(q.width)} CSS px`);
        }
        return out;
      });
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
      await p.evaluate(i => { const t = document.querySelectorAll('.tbtn, details > summary, .filt button')[i]; if (t.matches('summary') && t.parentElement.open) t.parentElement.open = false; }, i);
    }
  }
  await b.close();
  console.log(fails.length ? `\n${fails.length} failures` : 'all checks passed');
  process.exitCode = fails.length ? 1 : 0;
})();
