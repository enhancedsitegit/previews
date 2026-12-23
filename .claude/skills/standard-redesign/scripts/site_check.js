#!/usr/bin/env node
// The gate for a Standard site: every page must pass before the site is handed off or the pitch is written.
//
// Usage: node site_check.js <site-url> <site-dir> <out-dir> [--skip-page-checks]
//   <site-url>  the site's home page as served locally, e.g. http://localhost:8820/standard-site-previews/acme/
//   <site-dir>  the same folder on disk (to find every page: each folder with an index.html; assets/ and pitch/ are skipped)
//   <out-dir>   where reports go: one folder per page from Essential's check.js, plus gate.md
//
// For every page it runs ../../essential-redesign/scripts/check.js (screens at phone, tablet and desktop widths,
// sideways scroll, tap targets, contrast, photos shown above their size, first-load weight…) and then adds the
// site-wide checks: leaked template text, unique titles and descriptions, one H1, internal links, structured data,
// the same phone number everywhere, noindex on every page.
// Exit code 0 = PASS (no must-fix anywhere), 1 = FAIL.

const { chromium } = require('playwright');
const { execFile } = require('child_process');
const run = (cmd, a) => new Promise(res => execFile(cmd, a, { timeout: 400000, env: process.env, maxBuffer: 1 << 24 }, () => res()));
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2).filter(a => !a.startsWith('--'));
const skipPage = process.argv.includes('--skip-page-checks');
const [siteUrl, siteDir, out] = args;
if (!siteUrl || !siteDir || !out) { console.error('Usage: node site_check.js <site-url> <site-dir> <out-dir> [--skip-page-checks]'); process.exit(2); }
fs.mkdirSync(out, { recursive: true });
const base = siteUrl.endsWith('/') ? siteUrl : siteUrl + '/';
const CHECK = path.join(__dirname, '..', '..', 'essential-redesign', 'scripts', 'check.js');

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
  const must = [], should = [], per = {};
  // 1. Essential's check.js on every page, three at a time (each takes a minute or two)
  pages.forEach(pg => { per[pg] = { slug: pg ? pg.replace(/\/$/, '').replace(/\//g, '_') : 'home' }; });
  if (!skipPage) {
    const queue = [...pages];
    await Promise.all([0, 1, 2].map(async () => { while (queue.length) { const pg = queue.shift(); await run('node', [CHECK, base + pg, path.join(out, per[pg].slug)]); } }));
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
  const p = await ctx.newPage();
  const titles = {}, descs = {}, phones = {}, links = new Set();
  for (const pg of pages) {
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
    d.logoSoft.forEach(l => should.push(`/${pg}: header logo looks soft on phones: ${l}; show a raster logo at no more than half its file width (direction.md §3, step 4)`));
    d.tabsCut.forEach(t => should.push(`/${pg}: tabs "${t}" don't fit one row at 390px (some run off the edge or scroll); give them short labels on phones (motion.md, segmented tabs)`));
    d.tels.forEach(t => (phones[t] = phones[t] || new Set()).add(pg));
    d.hrefs.forEach(h => links.add(h + '\u0000' + pg));
    // same-page anchors
    d.hrefs.filter(h => h.split('#')[0] === url.split('#')[0] && h.includes('#') && h.split('#')[1]).forEach(h => { const id = decodeURIComponent(h.split('#')[1]); if (!d.ids.includes(id)) must.push(`/${pg}: link to #${id}, which isn't on the page`); });
    per[pg].title = d.title;
  }
  Object.entries(titles).filter(([t, ps]) => ps.length > 1).forEach(([t, ps]) => must.push(`Same title on ${ps.map(x => '/' + x).join(', ')}: "${t}"`));
  Object.entries(descs).filter(([t, ps]) => t && ps.length > 1).forEach(([t, ps]) => must.push(`Same description on ${ps.map(x => '/' + x).join(', ')}`));
  if (Object.keys(phones).length > 1) should.push(`More than one phone number is linked: ${Object.entries(phones).map(([t, s]) => `${t} on ${[...s].length} page(s)`).join('; ')}. Fine if the business really has two lines; otherwise use the one on the Google listing everywhere.`);
  if (!Object.keys(phones).length) must.push('No tap-to-call link on any page');

  // internal links resolve
  const checked = {};
  for (const entry of links) {
    const [h, from] = entry.split('\u0000');
    const u = h.split('#')[0];
    if (!(u in checked)) { try { const r = await p.request.get(u, { timeout: 20000 }); checked[u] = r.status(); } catch (e) { checked[u] = 'error'; } }
    if (checked[u] !== 200) must.push(`/${from}: link to ${u.replace(base, '/')} answers ${checked[u]}`);
  }
  await b.close();

  const uniq = a => [...new Set(a)];
  const M = uniq(must), S = uniq(should);
  const pass = M.length === 0;
  const L = [`# Site check: ${pass ? 'PASS' : 'FAIL'}`, '', `${base} · ${pages.length} pages · ${new Date().toISOString().slice(0, 16)}`, '',
    '| Page | Title | check.js must / should | Structured data |', '|---|---|---|---|',
    ...pages.map(pg => `| /${pg} | ${per[pg].title || ''} | ${skipPage ? 'skipped' : `${per[pg].must ?? '?'} / ${per[pg].should ?? '?'}`} | ${per[pg].ld || ''} |`), '',
    `## Must fix (${M.length})`, ...(M.length ? M.map(x => '- ' + x) : ['- none']), '',
    `## Should fix (${S.length})`, ...(S.length ? S.map(x => '- ' + x) : ['- none']), '',
    'Should-fix items are fixed too, unless DESIGN.md says why one is right as it is. Each page\'s screenshots and full report are in its folder here.'];
  fs.writeFileSync(path.join(out, 'gate.md'), L.join('\n'));
  console.log(L.join('\n'));
  process.exit(pass ? 0 : 1);
})();
