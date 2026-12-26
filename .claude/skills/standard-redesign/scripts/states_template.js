#!/usr/bin/env node
/*
  States + keyboard + motion pass for one page: a TEMPLATE.

  1. Copy it next to your notes:  cp states_template.js <work-dir>/states.js
  2. Edit CONFIG to match your page (set a selector to null to skip that check).
  3. Add this page's own form steps in pageSpecific() (it runs with the form panel open),
     states outside the panels in extra() (filters, a header that changes on scroll,
     live regions, menu links), and list every other way into a panel in CONFIG.flows.
  4. Run:  node <work-dir>/states.js http://localhost:<port>/<folder>/ <out-dir>

  It prints PASS/FAIL lines and writes phone screenshots of each state to <out-dir>,
  plus focus-light.png and focus-dark.png (desktop): look at those to judge the focus ring.
  A FAIL can be a wrong selector in CONFIG. Check the screenshot before blaming the page.
*/
const { chromium, devices } = require('playwright');
const ACTION_TIMEOUT = 5000;   // fail fast on a wrong selector
const fs = require('fs'), path = require('path');

const CONFIG = {
  menuOpener: '[data-open="menu"]',         // button that opens the phone menu (null if none)
  menu: '#menu',                            // the menu <dialog>
  formOpener: '#hero-cta [data-open]',      // the HERO's button that opens the main form panel (null if the form is inline).
                                            // Scope it to the hero: an unscoped selector finds the header's copy first.
  form: '#request',                         // the form's <dialog> (or the inline form's wrapper)
  next: '#next',                            // the button that advances / submits
  success: '#done',                         // element shown on success
  bar: '#bar',                              // phone action bar (null if none)
  barOnClass: 'on',                         // class the bar gets when shown
  heroCta: '#hero-cta',                     // the opening's own buttons; null when the deal docks the actions in the bar from the start
  closing: '#closing',                      // YOUR closing call-to-action band's selector (the bar hides over it); null on a page without one
  // Every other way into a panel. Each flow starts from a fresh page load:
  //   name, opener (selector), panel (the dialog it opens),
  //   before(page)  optional steps first, e.g. open the menu,
  //   check(page)   optional extra checks while it is open,
  //   focusReturn   where focus should land after Esc (default: the opener itself).
  flows: [
    // { name: 'service row opens the form with its service chosen', opener: '.services [data-request] >> nth=0', panel: '#request',
    //   check: async page => { ok(await page.locator('#for-chip').isVisible(), 'the "For: …" chip shows'); } },
    // { name: 'menu hands over to the form', panel: '#request', opener: '#menu [data-open="request"]', focusReturn: '[data-open="menu"]',
    //   before: async page => { await page.click('[data-open="menu"]'); await settle(page); },
    //   check: async page => { ok(!(await isOpen(page, '#menu')), 'the menu closed, so panels never stack'); } },
  ],
  // Properties allowed to keep a short transition under reduced motion: opacity and colour fades stay
  // (motion.md, Reduced motion); anything that moves must stop.
  reducedMotionAllows: ['opacity', 'color', 'background-color', 'border-color', 'outline-color',
    'text-decoration-color', 'box-shadow', 'fill', 'stroke'],
  // An allowed fade longer than this (seconds) still fails: under reduced motion a change should land almost at once.
  reducedMotionMaxFade: 0.3,
};

const url = process.argv[2], out = process.argv[3] || 'states-out';
if (!url) { console.error('Usage: node states.js <url> <out-dir>'); process.exit(1); }
fs.mkdirSync(out, { recursive: true });
let pass = 0, fail = 0;
const ok = (cond, msg) => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + msg); };
const shot = (page, name) => page.screenshot({ path: path.join(out, name + '.png') });
const exists = async (page, sel) => sel && (await page.locator(sel).count()) > 0;
const isOpen = (page, sel) => page.evaluate(s => { const d = document.querySelector(s); return !!(d && (d.open || (!d.hidden && getComputedStyle(d).display !== 'none'))); }, sel);
// wait for transitions, and for any smooth scroll to finish (a fixed wait reads the page mid-scroll)
const settle = async page => { await page.waitForTimeout(150); let last = -1;
  for (let i = 0; i < 30; i++) { const y = await page.evaluate(() => scrollY); if (y === last) break; last = y; await page.waitForTimeout(100); }
  await page.waitForTimeout(300); };
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);

// In-page colour helpers: any CSS colour (rgb, hex, oklch, color()) read back as one sRGB pixel,
// the background an element really sits on (semi-transparent layers blended), and WCAG contrast.
function colourTools() {
  let cx;
  const px = s => { if (!s || s === 'transparent' || !CSS.supports('color', s)) return null;
    if (!cx) { const c = document.createElement('canvas'); c.width = c.height = 1; cx = c.getContext('2d', { willReadFrequently: true }); }
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = s; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const bgOf = el => { const layers = [];
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) { const c = px(getComputedStyle(n).backgroundColor); if (c && c[3] > 0) { layers.push(c); if (c[3] >= 0.99) break; } }
    let base = [255, 255, 255]; for (let i = layers.length - 1; i >= 0; i--) { const c = layers[i]; base = [0, 1, 2].map(k => c[k] * c[3] + base[k] * (1 - c[3])); } return base; };
  const ringColour = el => { const s = getComputedStyle(el);
    if (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) return s.outlineStyle === 'auto' ? 'auto' : s.outlineColor;
    if (s.boxShadow && s.boxShadow !== 'none') { const m = s.boxShadow.match(/(rgba?|hsla?|oklch|oklab|lab|lch|color)\([^)]*\)|#[0-9a-f]{3,8}/i); return m ? m[0] : null; }
    return null; };
  window.__ct = { px, lum, ratio, bgOf, ringColour };
}

async function pageSpecific(page) {
  // ---- EDIT ME: this page's own states. Examples (delete what you don't need): ----
  // Empty submit on step 1 shows an error, and it is on screen:
  //   await page.click(CONFIG.next); await settle(page);
  //   ok(await page.locator('#need-err').isVisible(), 'step 1 empty submit shows its error');
  //   await shot(page, 'form-1-error');
  // Choose an option and continue:
  //   await page.check('input[name="need"] >> nth=0'); await page.click(CONFIG.next); await settle(page);
  //   await shot(page, 'form-2');
  // Type a bad phone, blur, see the error; fix it and see the error clear:
  //   await page.fill('#f-phone', '123'); await page.locator('#f-phone').blur();
  //   ok(await page.locator('#e-phone').isVisible(), 'bad phone shows error on blur');
  //   await page.fill('#f-phone', '8605550100');
  //   ok(!(await page.locator('#e-phone').isVisible()), 'error clears once fixed');
  // Success says nothing was sent:
  //   ok(/nothing was sent/i.test(await page.locator(CONFIG.success).innerText()), 'success says nothing was sent');
  // A filter chip:
  //   await page.click('.chip >> nth=1'); ok((await page.locator('.chip >> nth=1').getAttribute('aria-pressed')) === 'true', 'chip pressed');
}

// ---- EDIT ME: states outside the panels. Starts from a fresh page load. Examples: ----
async function extra(page) {
  // A filter chip changes what shows, and a live region says so:
  //   await page.locator('.chips').scrollIntoViewIfNeeded(); await settle(page);
  //   await page.click('.chip >> nth=1'); await settle(page);
  //   ok((await page.locator('.chip >> nth=1').getAttribute('aria-pressed')) === 'true', 'chip pressed');
  //   ok(/Showing/.test(await page.locator('[aria-live]').innerText()), 'live region announces the change');
  //   await shot(page, 'filter-changed');
  // A menu link closes the menu and lands on its section, below the sticky header:
  //   await page.click('[data-open="menu"]'); await settle(page); await page.click('#menu a[href="#services"]'); await settle(page);
  //   ok(await page.evaluate(() => { const t = document.querySelector('#services').getBoundingClientRect().top; return t >= 0 && t < 140; }), 'menu link lands on the section');
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['iPhone 13'] });
  await ctx.addInitScript(colourTools);
  const page = await ctx.newPage();
  page.setDefaultTimeout(ACTION_TIMEOUT);
  const errors = [];
  const NOISE = /transition was (aborted|skipped)/i;   // leaving a page during its crossfade: the browser's note, not a fault
  page.on('pageerror', e => { if (!NOISE.test(e.message)) errors.push(e.message); });
  // Errors from another site's embed (a map's tiles) are that site's, not the page's: count only this site's own.
  page.on('console', m => { if (m.type() !== 'error' || NOISE.test(m.text())) return; const src = (m.location() || {}).url || ''; if (src && !src.startsWith(new URL(url).origin)) return; errors.push(m.text()); });
  await page.goto(url, { waitUntil: 'load' }); await settle(page);
  await shot(page, '00-top');

  // Menu: opens, Esc closes, focus returns
  if (await exists(page, CONFIG.menuOpener)) {
    const opener = page.locator(CONFIG.menuOpener).first();
    await opener.click(); await settle(page);
    ok(await isOpen(page, CONFIG.menu), 'menu opens'); await shot(page, '01-menu-open');
    await page.keyboard.press('Escape'); await settle(page);
    ok(!(await isOpen(page, CONFIG.menu)), 'Esc closes menu');
    ok(await opener.evaluate(el => el === document.activeElement), 'focus returns to the menu button');
  }

  // Sticky bar: hidden at top, shown after the hero, hidden over closing band and footer
  if (await exists(page, CONFIG.bar)) {
    const on = () => page.evaluate(([s, c]) => document.querySelector(s).classList.contains(c), [CONFIG.bar, CONFIG.barOnClass]);
    if (!CONFIG.heroCta) { ok(await on(), 'docked bar shown from the start'); await page.evaluate(() => scrollTo(0, 900)); await settle(page); }
    else ok(!(await on()), 'bar hidden while hero buttons are visible');
    if (CONFIG.heroCta) await page.evaluate(s => { const h = document.querySelector(s); scrollTo(0, h.getBoundingClientRect().bottom + scrollY + 200); }, CONFIG.heroCta); await settle(page);
    ok(await on(), 'bar shown further down'); await shot(page, '02-bar-shown');
    // check.js sees the page at the top, where the bar is hidden, so its buttons are checked here
    const low = await page.evaluate(s => [...document.querySelectorAll(s + ' a, ' + s + ' button')].map(b => {
      const r = __ct.ratio(__ct.px(getComputedStyle(b).color), __ct.bgOf(b));
      return r < 4.5 ? `"${b.innerText.trim().slice(0, 30)}" ${r.toFixed(2)}:1` : null; }).filter(Boolean), CONFIG.bar);
    ok(low.length === 0, 'bar buttons readable on the bar (text contrast ≥ 4.5:1)' + (low.length ? ' — low: ' + low.join(', ') : ''));
    if (await exists(page, CONFIG.closing)) {
      await page.locator(CONFIG.closing).scrollIntoViewIfNeeded(); await settle(page);
      ok(!(await on()), 'bar hidden over the closing band');
    }
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await settle(page);
    ok(!(await on()), 'bar hidden over the footer');
    await page.evaluate(() => scrollTo(0, 0)); await settle(page);
  }

  // Form panel: opens, bar hidden while open, page-specific steps, Esc + focus return
  if (await exists(page, CONFIG.formOpener)) {
    const opener = page.locator(CONFIG.formOpener + ' >> visible=true').first();
    await opener.click(); await settle(page);
    ok(await isOpen(page, CONFIG.form), 'form panel opens'); await shot(page, '03-form-open');
    if (await exists(page, CONFIG.bar)) ok(!(await page.evaluate(([s, c]) => document.querySelector(s).classList.contains(c), [CONFIG.bar, CONFIG.barOnClass])), 'bar hidden while the panel is open');
    try { await pageSpecific(page); } catch (e) { ok(false, 'pageSpecific() stopped: ' + String(e.message).split('\n')[0] + ' (check the selector, then the screenshot)'); }
    await page.keyboard.press('Escape'); await settle(page);
    ok(!(await isOpen(page, CONFIG.form)), 'Esc closes the form panel');
    ok(await opener.evaluate(el => el === document.activeElement), 'focus returns to the form opener');
  } else {
    try { await pageSpecific(page); } catch (e) { ok(false, 'pageSpecific() stopped: ' + String(e.message).split('\n')[0]); }
  }

  // States outside the panels
  try { await page.goto(url, { waitUntil: 'load' }); await settle(page); await extra(page); }
  catch (e) { ok(false, 'extra() stopped: ' + String(e.message).split('\n')[0] + ' (check the selector, then the screenshot)'); }

  // Other ways into a panel (CONFIG.flows)
  for (const f of CONFIG.flows || []) {
    try {
      await page.goto(url, { waitUntil: 'load' }); await settle(page);
      if (f.before) await f.before(page);
      const opener = page.locator(f.opener).first();
      await opener.scrollIntoViewIfNeeded(); await settle(page);
      await opener.click(); await settle(page);
      ok(await isOpen(page, f.panel), `${f.name}: panel opens`); await shot(page, 'flow-' + slug(f.name));
      if (f.check) await f.check(page);
      await page.keyboard.press('Escape'); await settle(page);
      ok(!(await isOpen(page, f.panel)), `${f.name}: Esc closes it`);
      const back = f.focusReturn ? page.locator(f.focusReturn + ' >> visible=true').first() : opener;
      ok(await back.evaluate(el => el === document.activeElement), `${f.name}: focus returns to ${f.focusReturn || 'its opener'}`);
    } catch (e) { ok(false, `${f.name}: stopped: ` + String(e.message).split('\n')[0] + ' (check the selector, then the screenshot)'); }
  }

  // Keyboard, at phone and desktop widths: every focus stop shows a ring, and the ring contrasts
  // with the band behind it (3:1). Desktop also saves a close-up of one ring on a light band and one on a dark band.
  const desk = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
  await desk.addInitScript(colourTools);
  const dpage = await desk.newPage(); await dpage.goto(url, { waitUntil: 'load' }); await settle(dpage);
  for (const [p, label] of [[page, 'phone'], [dpage, 'desktop']]) {
    if (p === page) { await page.goto(url, { waitUntil: 'load' }); await settle(page); }
    const noRing = [], faint = [], picks = {};
    for (let i = 0; i < 120; i++) {
      await p.keyboard.press('Tab');
      // focus moving into an embedded frame (a map) settles a moment later, and the page may mark it by script
      if (await p.evaluate(() => document.activeElement && document.activeElement.tagName === 'IFRAME')) await p.waitForTimeout(250);
      const r = await p.evaluate(i => { const el = document.activeElement; if (!el || el === document.body) return null;
        if (el.hasAttribute('data-st-i')) return el.tagName === 'IFRAME' ? { inFrame: true } : { wrapped: true };   // back at a stop already seen, or tabbing inside a map
        el.setAttribute('data-st-i', i);
        const cs = getComputedStyle(el), inside = parseFloat(cs.outlineOffset) < 0 || /inset/.test(cs.boxShadow);
        // A ring drawn inside the element (negative offset, inset shadow) sits on the element's own fill.
        // A ring outside it sits on whatever is really behind it, which for a positioned element (a skip link
        // over the header) isn't its DOM parent: sample the page just outside the box.
        let under = null;
        if (!inside) {
          const b = el.getBoundingClientRect(), off = Math.max(0, parseFloat(cs.outlineOffset) || 0) + 1;
          for (const [x, y] of [[b.left - off, b.top + b.height / 2], [b.right + off, b.top + b.height / 2],
                                [b.left + b.width / 2, b.top - off], [b.left + b.width / 2, b.bottom + off]]) {
            if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
            under = document.elementsFromPoint(x, y).find(n => n !== el && !el.contains(n));
            if (under) break;
          }
        }
        const band = __ct.bgOf(inside ? el : (under || el.parentElement || el)), rc = __ct.ringColour(el), L = __ct.lum(band);
        const rr = rc && rc !== 'auto' && __ct.px(rc) ? __ct.ratio(__ct.px(rc), band) : null;
        return { ring: !!rc, rr, tone: L < 0.18 ? 'dark' : L > 0.5 ? 'light' : 'mid',
          name: (el.innerText || el.getAttribute('aria-label') || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 40) }; }, i);
      if (!r) continue;
      if (r.wrapped) break;
      if (r.inFrame) {   // Tab walks the embedded map's own controls: move focus to the stop after the frame and go on
        const moved = await p.evaluate(() => { const f = document.activeElement;
          const all = [...document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,summary,iframe,[tabindex]:not([tabindex="-1"])')].filter(e => !e.disabled && e.getClientRects().length);
          const n = all.slice(all.indexOf(f) + 1).find(e => !f.contains(e)); if (n) n.focus(); return !!n; });
        if (!moved) break;
        continue;
      }
      if (!r.ring) noRing.push(r.name);
      else if (r.rr !== null && r.rr < 3) faint.push(`${r.name} ${r.rr.toFixed(2)}:1`);
      if (r.ring && !picks[r.tone]) picks[r.tone] = i;
    }
    ok(noRing.length === 0, `${label}: focus ring on every tab stop` + (noRing.length ? ' — missing on: ' + [...new Set(noRing)].join(', ') : ''));
    ok(faint.length === 0, `${label}: focus ring contrasts with the band behind it (≥ 3:1)` + (faint.length ? ' — faint on: ' + [...new Set(faint)].join(', ') : ''));
    if (p === dpage) for (const tone of ['light', 'dark']) {
      if (picks[tone] === undefined) { console.log(`NOTE no focusable control sits on a ${tone} band, so no focus-${tone}.png (fine when the design puts none there)`); continue; }
      await dpage.keyboard.press('Tab');   // keyboard mode, so the next focus() shows :focus-visible
      await dpage.evaluate(i => { const el = document.querySelector(`[data-st-i="${i}"]`); el.focus(); el.scrollIntoView({ block: 'center' }); }, picks[tone]);
      await settle(dpage);
      const bb = await dpage.locator(`[data-st-i="${picks[tone]}"]`).boundingBox();
      if (bb) { const pad = 48, x = Math.max(0, bb.x - pad), y = Math.max(0, bb.y - pad);
        await dpage.screenshot({ path: path.join(out, `focus-${tone}.png`), clip: { x, y, width: Math.min(1280 - x, bb.width + pad * 2), height: Math.min(800 - y, bb.height + pad * 2) } }); }
    }
  }
  await desk.close();

  // Reduced motion: transitions/animations effectively off
  const rm = await browser.newContext({ ...devices['iPhone 13'], reducedMotion: 'reduce' });
  const p2 = await rm.newPage(); await p2.goto(url, { waitUntil: 'load' });
  // Lists what still moves: each transitioned property or animation name, its longest duration
  // and an element that has it, so a failure says what to fix.
  const moving = await p2.evaluate(() => {
    const found = {};
    const name = el => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : '');
    const note = (key, t, el) => { if (t > 0.01 && (!found[key] || t > found[key].t)) found[key] = { t, el: name(el) }; };
    document.querySelectorAll('*').forEach(el => {
      const s = getComputedStyle(el);
      const props = s.transitionProperty.split(',').map(x => x.trim()), durs = s.transitionDuration.split(',').map(parseFloat);
      props.forEach((pr, i) => note(pr, durs[i % durs.length], el));
      const names = s.animationName.split(',').map(x => x.trim()), adurs = s.animationDuration.split(',').map(parseFloat);
      names.forEach((n, i) => { if (n !== 'none') note('animation ' + n, adurs[i % adurs.length], el); });
    });
    return found;
  });
  const allowed = new Set(CONFIG.reducedMotionAllows || []);
  const maxFade = CONFIG.reducedMotionMaxFade ?? 0.3;
  const bad = Object.entries(moving).filter(([k, v]) => !allowed.has(k) || v.t > maxFade);
  const list = es => es.map(([k, v]) => `${k} ${v.t}s (${v.el})`).join('; ');
  ok(bad.length === 0, 'reduced motion: ' + (bad.length ? `still moving, or fading longer than ${maxFade}s: ` + list(bad) : 'nothing moves')
    + (bad.length < Object.keys(moving).length ? ' | allowed fades: ' + list(Object.entries(moving).filter(([k]) => allowed.has(k))) : ''));
  await rm.close();

  ok(errors.length === 0, 'no console/page errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
  console.log(`\n${pass} passed, ${fail} failed. Screenshots in ${out}/`);
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
