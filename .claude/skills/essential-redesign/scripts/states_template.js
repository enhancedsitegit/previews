#!/usr/bin/env node
/*
  States + keyboard + motion pass for an Essential page: a TEMPLATE.

  1. Copy it next to your notes:  cp states_template.js <work-dir>/states.js
  2. Edit CONFIG to match your page (set a selector to null to skip that check).
  3. Add this page's own steps in pageSpecific() (form steps, errors, filters …).
  4. Run:  node <work-dir>/states.js http://localhost:<port>/<folder>/ <out-dir>

  It prints PASS/FAIL lines and writes phone screenshots of each state to <out-dir>.
  A FAIL can be a wrong selector in CONFIG. Check the screenshot before blaming the page.
*/
const { chromium, devices } = require('playwright');
const ACTION_TIMEOUT = 5000;   // fail fast on a wrong selector
const fs = require('fs'), path = require('path');

const CONFIG = {
  menuOpener: '[data-open="menu"]',         // button that opens the phone menu (null if none)
  menu: '#menu',                            // the menu <dialog>
  formOpener: '[data-open="request"]',      // a visible button that opens the main form panel (null if the form is inline)
  form: '#request',                         // the form's <dialog> (or the inline form's wrapper)
  next: '#next',                            // the button that advances / submits
  success: '#done',                         // element shown on success
  bar: '#bar',                              // phone action bar (null if none)
  barOnClass: 'on',                         // class the bar gets when shown
  heroCta: '#hero-cta',                     // the hero's own buttons
  closing: '#closing',                      // closing call-to-action band (bar hides over it)
};

const url = process.argv[2], out = process.argv[3] || 'states-out';
if (!url) { console.error('Usage: node states.js <url> <out-dir>'); process.exit(1); }
fs.mkdirSync(out, { recursive: true });
let pass = 0, fail = 0;
const ok = (cond, msg) => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + msg); };
const shot = (page, name) => page.screenshot({ path: path.join(out, name + '.png') });
const exists = async (page, sel) => sel && (await page.locator(sel).count()) > 0;
const isOpen = (page, sel) => page.evaluate(s => { const d = document.querySelector(s); return !!(d && (d.open || (!d.hidden && getComputedStyle(d).display !== 'none'))); }, sel);
const settle = page => page.waitForTimeout(450);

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

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['iPhone 13'] });
  const page = await ctx.newPage();
  page.setDefaultTimeout(ACTION_TIMEOUT);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));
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
    ok(!(await on()), 'bar hidden while hero buttons are visible');
    await page.evaluate(s => { const h = document.querySelector(s); scrollTo(0, h.getBoundingClientRect().bottom + scrollY + 200); }, CONFIG.heroCta); await settle(page);
    ok(await on(), 'bar shown once hero buttons scroll away'); await shot(page, '02-bar-shown');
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
    const opener = page.locator(CONFIG.formOpener + ':visible').first();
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

  // Keyboard: every focus stop shows a visible ring (outline or box-shadow)
  await page.evaluate(() => { document.activeElement && document.activeElement.blur(); scrollTo(0, 0); });
  const noRing = [];
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press('Tab');
    const r = await page.evaluate(() => { const el = document.activeElement; if (!el || el === document.body) return null;
      const s = getComputedStyle(el), ring = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || (s.boxShadow && s.boxShadow !== 'none');
      return { ring, name: (el.innerText || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 40) }; });
    if (r && !r.ring) noRing.push(r.name);
  }
  ok(noRing.length === 0, 'focus ring visible on the first 40 tab stops' + (noRing.length ? ' — missing on: ' + [...new Set(noRing)].join(', ') : ''));

  // Reduced motion: transitions/animations effectively off
  const rm = await browser.newContext({ ...devices['iPhone 13'], reducedMotion: 'reduce' });
  const p2 = await rm.newPage(); await p2.goto(url, { waitUntil: 'load' });
  const longest = await p2.evaluate(() => { let m = 0; document.querySelectorAll('*').forEach(el => { const s = getComputedStyle(el);
    const t = Math.max(...s.transitionDuration.split(',').map(parseFloat), ...s.animationDuration.split(',').map(parseFloat)); if (t > m) m = t; }); return m; });
  ok(longest <= 0.01, `reduced motion: longest transition/animation ${longest}s`);
  await rm.close();

  ok(errors.length === 0, 'no console/page errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
  console.log(`\n${pass} passed, ${fail} failed. Screenshots in ${out}/`);
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
