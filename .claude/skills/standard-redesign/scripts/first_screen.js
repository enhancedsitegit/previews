#!/usr/bin/env node
// What a visitor gets on the first screen, measured: the words, the actions, the photo, and how the parts are laid out.
//
// Usage: node first_screen.js <url> [<url> …] [--history <history.jsonl>] [--json <out.json>] [--shots <dir>]
//   Prints, for the first phone screen (390×664): the headline, the words of support under it, each action with how many
//   times it appears, and the photo's share; then the second phone screen's words. Read it as a stranger who sees only that text.
//   --shots saves both phone screens and the desktop one as a-phone1.png, a-phone2.png, a-desktop.png, b-… in the order of the URLs.
//   With two URLs or more, also prints how alike their layouts are. With --history, compares with earlier builds (deal.py keeps the file).
//
// site_check.js uses measure() and alike() for its first-screen checks.

const COLS = 6, ROWS = 12;

// Runs in the page. Reads the screen that is showing now.
const readScreen = ([COLS, ROWS]) => {
  const W = innerWidth, H = innerHeight;
  const vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05; };
  const seen = e => { for (let x = e; x && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x); if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity < 0.05) return false; const r = x.getBoundingClientRect(); if ((r.width < 3 || r.height < 3) && s.overflow !== 'visible') return false; } return true; };
  const act = e => e.closest('a[href], button, [role=button], summary');
  const looksButton = a => { const s = getComputedStyle(a), r = a.getBoundingClientRect(); const bg = !/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor), line = ['Top', 'Right', 'Bottom', 'Left'].every(k => parseFloat(s['border' + k + 'Width']) >= 1); return r.height >= 30 && (bg || line); };
  const h1 = [...document.querySelectorAll('h1')].find(e => vis(e) || (getComputedStyle(e).display === 'contents' && [...e.children].some(vis)));
  const clip = r => ({ l: Math.max(0, r.left), t: Math.max(0, r.top), r: Math.min(W, r.right), b: Math.min(H, r.bottom) });
  const boxes = [];   // [kind, rect]
  const support = [], labels = new Map();
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const n = w.currentNode, t = n.textContent.replace(/\s+/g, ' ').trim(); if (!t) continue;
    const e = n.parentElement; if (!e || /^(SCRIPT|STYLE|NOSCRIPT|OPTION|TITLE)$/i.test(e.tagName) || !seen(e)) continue;
    const g = document.createRange(); g.selectNodeContents(n);
    const rs = [...g.getClientRects()].filter(r => r.width > 1 && r.top < H - 4 && r.bottom > 0 && r.left < W && r.right > 0); if (!rs.length) continue;
    const mid = rs[0], top = document.elementFromPoint(Math.min(W - 1, Math.max(0, (mid.left + mid.right) / 2)), Math.min(H - 1, Math.max(0, (mid.top + mid.bottom) / 2)));
    if (top && top !== e && !e.contains(top) && !top.contains(e)) continue;   // covered by a panel or a menu
    const a = act(e), size = parseFloat(getComputedStyle(e).fontSize);
    if (a) labels.set(a, ((labels.get(a) || '') + ' ' + t).trim());
    const kind = a && looksButton(a) ? 'B' : (h1 && h1.contains(e)) || size >= 30 ? 'H' : 'T';
    rs.forEach(r => boxes.push([kind, clip(r)]));
    if (h1 && h1.contains(e)) continue;
    if (e.closest('header, nav') && !e.closest('main')) continue;
    if (kind === 'B') continue;
    support.push(t);
  }
  // actions: what each control does, whatever its label. Two controls with the same job are one action shown twice.
  const BOOK = /book|schedule|appointment|estimate|quote|request|reserve|order|get started/i;
  const actions = {};
  const controls = [...document.querySelectorAll('a[href], button, [role=button]')].filter(a => { const r = a.getBoundingClientRect(); return seen(a) && r.width > 8 && r.height > 8 && r.top < H - 12 && r.bottom > 8 && r.left < W && r.right > 0; });
  controls.forEach(a => {
    const href = a.getAttribute('href') || '', name = ((labels.get(a) || '') || a.getAttribute('aria-label') || (a.querySelector('img') || {}).alt || '').replace(/\s+/g, ' ').trim();
    const job = /^tel:/i.test(href) ? 'call' : /^sms:/i.test(href) ? 'text' : /maps\/dir|destination=/i.test(href) ? 'directions' : (looksButton(a) || BOOK.test(name)) && BOOK.test(name + ' ' + href) ? 'book' : '';
    if (!job) return;
    const same = !looksButton(a) && (a.closest('nav') || (a.closest('li, p') && !a.closest('header')));   // a page name in the menu, or a link inside a sentence, isn't a button
    if (same) return;
    (actions[job] = actions[job] || []).push(name.slice(0, 40) || job);
  });
  document.querySelectorAll('img, video, picture, svg').forEach(i => { if (/^svg$/i.test(i.tagName) || !seen(i)) return; const r = i.getBoundingClientRect(); if (r.width < 60 || r.height < 60 || r.top >= H || r.bottom <= 0 || i.closest('header')) return; boxes.push(['P', clip(r)]); });
  document.querySelectorAll('body *').forEach(e => { const s = getComputedStyle(e); if (!/url\(/.test(s.backgroundImage) || /svg|gradient/.test(s.backgroundImage) || !seen(e)) return; const r = e.getBoundingClientRect(); if (r.width > 80 && r.height > 80 && r.top < H) boxes.push(['P', clip(r)]); });
  // the layout as a coarse grid: is there a photo in this cell, and what is set in it?
  const cw = W / COLS, ch = H / ROWS, grid = []; let photo = 0;
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
    const c = { l: x * cw, t: y * ch, r: (x + 1) * cw, b: (y + 1) * ch }, cov = { P: 0, H: 0, T: 0, B: 0 };
    boxes.forEach(([k, r]) => { const o = Math.max(0, Math.min(c.r, r.r) - Math.max(c.l, r.l)) * Math.max(0, Math.min(c.b, r.b) - Math.max(c.t, r.t)); cov[k] += o / (cw * ch); });
    photo += Math.min(1, cov.P);
    const ink = cov.B > 0.12 ? 'B' : cov.H > 0.15 ? 'H' : cov.T > 0.12 ? 'T' : '-';
    grid.push((cov.P > 0.5 ? 'P' : '.') + ink);
  }
  const words = support.join(' ').split(/\s+/).filter(x => /[a-z0-9]/i.test(x)).length;
  return { h1: h1 ? h1.innerText.replace(/\s+/g, ' ').trim() : '', support, words, actions, photo: Math.round(100 * photo / (COLS * ROWS)), grid: grid.join('') };
};

// page: a Playwright page already on the URL. Returns { phone, second, desktop }.
async function measure(page, shot) {
  const at = async (w, h, y, name) => { await page.setViewportSize({ width: w, height: h }); await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(450); if (shot) await page.screenshot({ path: `${shot}-${name}.png` }); return page.evaluate(readScreen, [COLS, ROWS]); };
  const phone = await at(390, 664, 0, 'phone1');
  // the next screen starts where this one stopped being readable: above a bar docked at the foot, and under a header that stays
  const [foot, top] = await page.evaluate(() => { let f = 0, t = 0; document.querySelectorAll('body *').forEach(e => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); if (!/fixed|sticky/.test(s.position) || r.width < innerWidth * 0.8 || r.height < 30 || r.height > 200 || s.visibility === 'hidden') return; if (r.bottom >= innerHeight - 4 && s.position === 'fixed') f = Math.max(f, innerHeight - r.top); if (r.top <= 4) t = Math.max(t, r.bottom); }); return [f, t]; });
  const second = await at(390, 664, Math.round(664 - foot - top), 'phone2'), desktop = await at(1440, 900, 0, 'desktop');
  // a small laptop or a tablet on its side, where a headline sized for 1440 runs long and pushes the button away
  const small = await at(1024, 768, 0, 'laptop'), fit = await page.evaluate(() => { const h = document.querySelector('h1'); if (!h) return null;
    const w = document.createTreeWalker(h, 4), bits = []; for (let n; (n = w.nextNode());) if (n.data.trim()) { const g = document.createRange(); g.selectNodeContents(n); bits.push({ size: parseFloat(getComputedStyle(n.parentElement).fontSize), rows: [...g.getClientRects()].filter(r => r.width > 2) }); }
    const big = Math.max(...bits.map(b => b.size)), mids = bits.filter(b => b.size > big * 0.7).flatMap(b => b.rows.map(r => (r.top + r.bottom) / 2)).sort((x, y) => x - y);   // the headline's own lines, not a small line inside the h1
    return { lines: mids.filter((m, i) => !i || m - mids[i - 1] > big * 0.5).length }; });
  await page.evaluate(() => scrollTo(0, 0));
  return { phone, second, desktop, foot, laptop: { ...(fit || { lines: 0 }), actions: small.actions } };
}

// How alike two grids are, 0 to 1, over the cells where either has something in it.
function alike(a, b) {
  if (!a || !b || a.length !== b.length) return 0;
  let same = 0, n = 0;
  for (let i = 0; i < a.length; i += 2) {
    const [p, k, q, m] = [a[i], a[i + 1], b[i], b[i + 1]];
    if (p === '.' && k === '-' && q === '.' && m === '-') continue;
    n++; same += (p === q ? 0.5 : 0) + (k === m ? 0.5 : 0);
  }
  return n ? same / n : 0;
}
module.exports = { measure, alike };

if (require.main === module) (async () => {
  const { chromium } = require('playwright'), fs = require('fs');
  const argv = process.argv.slice(2), opt = k => { const i = argv.indexOf(k); return i < 0 ? '' : argv.splice(i, 2)[1]; };
  const hist = opt('--history'), json = opt('--json'), shots = opt('--shots');
  if (shots) fs.mkdirSync(shots, { recursive: true });
  if (!argv.length) { console.error('Usage: node first_screen.js <url> [<url> …] [--history <file>] [--json <out>]'); process.exit(2); }
  const b = await chromium.launch(), out = [];
  await Promise.all(argv.map(async (u, i) => { const p = await b.newPage({ viewport: { width: 390, height: 664 } }); await p.goto(u, { waitUntil: 'load', timeout: 45000 }).catch(() => {}); await p.waitForTimeout(900); out[i] = { url: u, ...await measure(p, shots && `${shots}/${String.fromCharCode(97 + i)}`) }; await p.close(); }));
  await b.close();
  for (const o of out) {
    console.log(`\n=== ${o.url}\nFIRST PHONE SCREEN  (${o.phone.words} words besides the headline and buttons, photo ${o.phone.photo}% of the screen)\n  Headline: ${o.phone.h1}\n  Support:  ${o.phone.support.join(' | ') || '(none)'}`);
    for (const [k, v] of Object.entries(o.phone.actions)) console.log(`  ${k}: ${v.length > 1 ? 'SHOWN ' + v.length + ' TIMES' : 'once'} (${v.join(' / ')})`);
    console.log(`SECOND PHONE SCREEN  (${o.second.words} words)\n  ${o.second.support.join(' | ').slice(0, 700)}`);
  }
  for (let i = 0; i < out.length; i++) for (let j = i + 1; j < out.length; j++) console.log(`alike: ${out[i].url} and ${out[j].url}: phone ${Math.round(100 * alike(out[i].phone.grid, out[j].phone.grid))}%, desktop ${Math.round(100 * alike(out[i].desktop.grid, out[j].desktop.grid))}%`);
  if (hist && fs.existsSync(hist)) for (const o of out) fs.readFileSync(hist, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)).filter(h => h.phone).forEach(h => console.log(`${o.url} against build ${h.id} (${h.opening || 'before dealing'}): phone ${Math.round(100 * alike(o.phone.grid, h.phone))}%, desktop ${Math.round(100 * alike(o.desktop.grid, h.desktop))}%`));
  if (json) fs.writeFileSync(json, JSON.stringify(out, null, 1));
})();
