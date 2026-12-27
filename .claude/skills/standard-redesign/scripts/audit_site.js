#!/usr/bin/env node
// Audit a business's CURRENT website the way a customer meets it: on a phone, on a mobile network.
// The findings feed the owner pitch ("issues you never knew you had"), so every number here is measured, not guessed.
//
// Usage: node audit_site.js <url> <out-dir>
// Writes <out-dir>/audit.json, <out-dir>/audit.md and screenshots:
//   phone-first.png (390x664 at 2x, what a phone shows before scrolling), phone-full.png (first 9000px), desktop-first.png (1440x900).
// Run it on the new site too (served locally): the pitch compares the two with the same measurements and the same screenshots.
// Needs Playwright (require('playwright')). If the page needs JavaScript to render, it gets it, like a real browser.
// The browser keeps its own identity on a phone-sized screen. Never give it a borrowed user-agent string or a stealth plugin.
// If the site answers it with a human check or a refusal, the script says so and measures nothing: don't measure a copy fetched another way.

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const [, , url, out] = process.argv;
if (!url || !out) { console.error('Usage: node audit_site.js <url> <out-dir>'); process.exit(2); }
fs.mkdirSync(out, { recursive: true });

(async () => {
  const R = { url, measuredAt: new Date().toISOString(), network: 'Throttled like a slow 4G phone connection (1.6 Mbps down, 150 ms latency, CPU slowed 4x)' };
  const b = await chromium.launch();
  try {
    // ---- Phone, throttled ----
    const ctx = await b.newContext({ viewport: { width: 390, height: 664 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const p = await ctx.newPage();
    const cdp = await ctx.newCDPSession(p);
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    let bytes = 0, requests = 0; const failed = [];
    cdp.on('Network.requestWillBeSent', () => requests++);
    cdp.on('Network.loadingFinished', e => { bytes += e.encodedDataLength || 0; });
    const netFailed = new Set(); const otherFailed = new Map();
    // a refusal by this machine's network shows as a tunnel, proxy or connection error; anything else (an aborted request, a site's own block) is not ours to fix
    const OURS = /TUNNEL|PROXY|CONNECTION_REFUSED|CONNECTION_RESET|CONNECTION_CLOSED|NAME_NOT_RESOLVED|ADDRESS_UNREACHABLE|INTERNET_DISCONNECTED/i;
    p.on('response', r => { if (r.status() >= 400) failed.push(r.status() + ' ' + r.url().slice(0, 120)); });
    p.on('requestfailed', r => { try { const h = new URL(r.url()).host; const why = (r.failure() || {}).errorText || ''; if (!h) return; if (OURS.test(why)) netFailed.add(h); else otherFailed.set(h, why); } catch (e) {} });
    await p.addInitScript(() => {
      window.__lcp = 0;
      try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true }); } catch (e) {}
    });
    const t0 = Date.now();
    let resp;
    try { resp = await p.goto(url, { waitUntil: 'load', timeout: 90000 }); }
    catch (e) { R.error = 'The page did not load: ' + e.message.split('\n')[0]; }
    R.loadSeconds = +((Date.now() - t0) / 1000).toFixed(1);
    if (resp) { R.status = resp.status(); R.finalUrl = p.url(); R.https = p.url().startsWith('https:'); }
    await p.waitForTimeout(2500);
    if (!R.error) {
      // a human check or a refusal: the site doesn't want automated visitors, so stop here
      const gate = await p.evaluate(() => { const t = (document.body && document.body.innerText || '').trim(); return { words: t.split(/\s+/).length, hit: /confirm (that )?you('| a)re (a )?human|verify (that )?you('| a)re (a )?human|are you a robot|checking your browser|just a moment|captcha|access denied|request blocked|unusual traffic/i.test(t + ' ' + document.title) }; });
      if ([401, 403, 429, 503].includes(R.status) || (gate.hit && gate.words < 400)) R.refused = `The site answered this browser with ${gate.hit ? 'a human check' : 'an error ' + R.status} instead of its page.`;
    }
    if (R.refused) await p.screenshot({ path: path.join(out, 'phone-first.png') });
    if (!R.error && !R.refused) {
      // a number on screen that the page's own code doesn't hold was swapped in by a call-tracking script: it isn't the business's real number
      const tens = t => [...new Set((t.match(/\(?\d{3}\)?[\s.\u00a0-]{0,2}\d{3}[\s.\u00a0-]\d{4}|tel:[+\d().\s-]{10,20}/g) || []).map(x => x.replace(/\D/g, '').slice(-10)).filter(x => x.length === 10))];
      const code = resp ? await resp.text().catch(() => '') : '', shown = tens(await p.evaluate(() => (document.body.innerText || '') + ' ' + [...document.querySelectorAll('a[href^="tel:"]')].map(a => a.getAttribute('href')).join(' ')));
      R.phoneNumbersShown = shown; const inCode = new Set([...tens(code), ...tens(code.replace(/<[^>]+>/g, '')), ...(code.match(/\d{10,11}/g) || []).map(x => x.slice(-10))]);
      R.numbersSwappedIn = code ? shown.filter(x => !inCode.has(x)) : [];
      R.lcpSeconds = +((await p.evaluate(() => window.__lcp)) / 1000).toFixed(1);
      R.transferKB = Math.round(bytes / 1024); R.requests = requests; R.failedRequests = failed.slice(0, 10);
      // often this machine's network, not the site: never report these as the site's fault. Tracking and analytics hosts don't change what a visitor sees.
      const TRACK = /google-analytics|googletagmanager|doubleclick|googlesyndication|googleadservices|facebook\.net|connect\.facebook|pinterest|p\.typekit\.net|hotjar|clarity\.ms|segment|mixpanel|tiktok|bing\.com|ads\.|pixel|stats\.|analytics|gaug\.es|plausible|matomo/i;
      R.hostsThatFailedHere = [...netFailed].filter(h => !TRACK.test(h));
      R.trackingHostsBlockedHere = [...netFailed].filter(h => TRACK.test(h));
      R.otherFailedHosts = [...otherFailed].filter(([h]) => !TRACK.test(h)).map(([h, why]) => `${h} (${why})`);
      await p.screenshot({ path: path.join(out, 'phone-first.png') });
      Object.assign(R, await p.evaluate(() => {
        const W = innerWidth, H = innerHeight;
        const vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0; };
        // In the first screen = on screen AND not hidden behind a menu, a cookie notice or a banner (the top element at its centre is it or inside it).
        const inFirst = e => {
          const r = e.getBoundingClientRect();
          if (!vis(e) || r.top >= H || r.bottom <= 0 || r.left >= W || r.right <= 0) return false;
          const x = Math.min(Math.max((r.left + r.right) / 2, 1), W - 1), y = Math.min(Math.max((r.top + r.bottom) / 2, 1), H - 1);
          const hit = document.elementFromPoint(x, y);
          return !!hit && (hit === e || e.contains(hit) || hit.contains(e));
        };
        // Fixed or sticky layers taller than a header that cover the first screen (cookie notices, announcement bars, chat bubbles, pop-ups)
        // measured by what is painted on top, point by point: a transparent container around a small banner counts only where the banner shows
        const layerOf = e => { let top = null; for (let p = e; p && p !== document.body; p = p.parentElement) { const s = getComputedStyle(p); if (s.position === 'fixed' || s.position === 'sticky') top = p; } return top; };
        const alpha = c => { const m = /rgba?\(([^)]+)\)/.exec(c || ''); if (!m) return c && c !== 'transparent' ? 1 : 0; const v = m[1].split(/[,/ ]+/).filter(Boolean); return v.length > 3 ? parseFloat(v[3]) : 1; };
        const painted = (e, layer) => { if (/^(img|picture|svg|video|canvas|iframe|path|input|button)$/i.test(e.tagName)) return true; for (let p = e; p; p = p.parentElement) { const s = getComputedStyle(p); if (alpha(s.backgroundColor) > 0.1 || s.backgroundImage !== 'none') return true; if (p === layer) return false; } return false; };
        const NX = 39, NY = 66, tally = new Map();
        for (let iy = 0; iy < NY; iy++) for (let ix = 0; ix < NX; ix++) {
          const hit = document.elementFromPoint((ix + 0.5) * W / NX, (iy + 0.5) * H / NY), layer = hit && layerOf(hit);
          if (!layer || !painted(hit, layer)) continue;
          const t = tally.get(layer) || { n: 0, y0: iy, y1: iy }; t.n++; t.y0 = Math.min(t.y0, iy); t.y1 = Math.max(t.y1, iy); tally.set(layer, t);
        }
        const covers = [...tally].map(([e, t]) => ({ share: t.n / (NX * NY), h: (t.y1 - t.y0 + 1) * H / NY, text: (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 70) }))
          .filter(c => c.h > 90 && c.share > 0.08 && c.text);
        const links = [...document.querySelectorAll('a[href]')];
        const tel = links.filter(a => a.href.startsWith('tel:'));
        const maps = links.filter(a => /google\.[a-z.]+\/maps|maps\.google|goo\.gl\/maps|maps\.app\.goo\.gl|\/\/g\.page\/|maps\.apple\.com/.test(a.href));
        const text = document.body.innerText || '';
        const ctaWords = /book|appointment|schedule|estimate|quote|call|contact|request|order|reserve/i;
        const firstCtas = [...document.querySelectorAll('a,button')].filter(e => inFirst(e) && ctaWords.test(e.innerText || e.getAttribute('aria-label') || '')).map(e => (e.innerText || e.getAttribute('aria-label')).trim().replace(/\s+/g, ' ').slice(0, 40));
        // smallest readable text
        const sizes = []; const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) { const n = walker.currentNode; if (n.textContent.trim().length < 3) continue; const el = n.parentElement; if (!el || !vis(el)) continue; sizes.push(parseFloat(getComputedStyle(el).fontSize)); }
        const small = sizes.filter(s => s < 12).length;
        // links inside running text are exempt, as in check.js and WCAG 2.2
        const taps = [...document.querySelectorAll('a,button,input,select')].filter(vis).filter(e => !(e.tagName === 'A' && e.closest('p,li'))).map(e => e.getBoundingClientRect()).filter(r => r.height < 24 || r.width < 24).length;
        const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent).join(' ');
        const years = (text.match(/(?:©|copyright)\s*(?:\d{4}\s*[-–]\s*)?(\d{4})/i) || [])[1];
        const bare = h => h.replace(/^www\./, ''); const navLinks = new Set(links.filter(a => bare(a.host) === bare(location.host) && !a.hash).map(a => a.pathname)).size;
        const imgs = [...document.images];
        return {
          title: document.title, metaDescription: (document.querySelector('meta[name=description]') || {}).content || '',
          viewportMeta: !!document.querySelector('meta[name=viewport]'),
          sidewaysScroll: document.documentElement.scrollWidth > W + 2, pageWidth: document.documentElement.scrollWidth,
          h1: [...document.querySelectorAll('h1')].map(h => h.innerText.trim().slice(0, 80)),
          h1Visible: [...document.querySelectorAll('h1')].filter(vis).length,
          telLinks: tel.length, telInFirstScreen: tel.some(inFirst),
          // a call link placed in the first screen but covered by a pop-up, banner or menu
          telCoveredInFirstScreen: tel.some(e => { const r = e.getBoundingClientRect(); return vis(e) && r.top < H && r.bottom > 0 && r.left < W && r.right > 0 && !inFirst(e); }),
          // how far down a phone visitor scrolls before the number shows, as text and as a tap-to-call link (an icon-only call button in the first screen counts as reachable)
          phoneTextAtPx: (() => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (!/\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/.test(n.textContent)) continue; const el = n.parentElement; if (el && vis(el)) return Math.round(el.getBoundingClientRect().top + scrollY); } return null; })(),
          telLinkAtPx: (() => { const t = tel.filter(vis).map(a => Math.round(a.getBoundingClientRect().top + scrollY)); return t.length ? Math.min(...t) : null; })(), phoneTextInFirstScreen: /\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/.test([...document.querySelectorAll('body *')].filter(e => inFirst(e) && e.children.length === 0).map(e => e.innerText).join(' ')),
          mapsLinks: maps.length, mapsInFirstScreen: maps.some(inFirst), mapEmbed: !!document.querySelector('iframe[src*="google.com/maps"],iframe[src*="maps.google"]'),
          ctasInFirstScreen: firstCtas,
          mentionsReviews: /review|★|stars?\b|rated/i.test(text), mentionsRating: /\b[1-5]\.\d\s*(?:★|stars?|out of)/i.test(text) || /\b[1-5]\.\d\b[^.]{0,40}\breviews?\b/i.test(text) || [...document.querySelectorAll('[aria-label],[title]')].some(e => /\b[1-5]\.\d\b.{0,20}(?:out of|stars?)/i.test(e.getAttribute('aria-label') || e.title)),
          // any business type (AutoRepair, Dentist, Plumber...) counts when it gives an address
          localBusinessSchema: /"@type"/.test(ld) && /"address"/.test(ld),
          copyrightYear: years ? +years : null, internalPages: navLinks,
          textSamples: sizes.length, textUnder12px: small, tapTargetsUnder24px: taps,
          brokenImages: imgs.filter(i => i.complete && i.naturalWidth === 0 && (i.currentSrc || i.getAttribute('src')) && i.getClientRects().length).length, images: imgs.length,
          iframes: [...document.querySelectorAll('iframe')].map(f => (f.src || '').split('/')[2]).filter(Boolean),
          wordCount: text.split(/\s+/).length,
          coveringLayers: covers.map(c => ({ text: c.text, percentOfScreen: Math.round(c.share * 100) })),
        };
      }));
      const fullH = await p.evaluate(() => document.documentElement.scrollHeight);
      await p.screenshot({ path: path.join(out, 'phone-full.png'), fullPage: true, clip: { x: 0, y: 0, width: 390, height: Math.min(fullH, 9000) } }).catch(() => {});
    }
    await ctx.close();
    // ---- Desktop, unthrottled ----
    if (!R.error && !R.refused) {
      const d = await b.newPage({ viewport: { width: 1440, height: 900 } });
      await d.goto(url, { waitUntil: 'load', timeout: 60000 }).catch(() => {});
      await d.waitForTimeout(2000);
      await d.screenshot({ path: path.join(out, 'desktop-first.png') });
      await d.close();
    }
  } finally { await b.close(); }

  // ---- Findings in plain words ----
  const F = [];
  const add = (sev, what, why) => F.push({ sev, what, why });
  if (R.refused) { /* nothing measured */ }
  else if (R.error) add('critical', R.error, 'Anyone who clicks the website link on Google, a directory or a business card gets nothing.');
  else {
    if (R.status >= 400) add('critical', `The site answers with an error (${R.status}).`, 'Visitors and Google see a broken page.');
    const localPreview = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])[:/]/.test(R.finalUrl || url);
    if (!R.https && !localPreview) add('high', 'The site is not served over a secure (https) address.', 'Browsers label it "Not secure" next to the address.');
    if (!R.viewportMeta || R.sidewaysScroll) add('high', `On a phone the page is not laid out for the screen${R.sidewaysScroll ? ` (it is ${R.pageWidth}px wide on a 390px phone, so it slides sideways)` : ' (no mobile viewport setting)'}.`, 'Most local searches happen on phones.');
    if (R.lcpSeconds >= 4) add('high', `On a phone connection the main content takes about ${R.lcpSeconds} seconds to appear.`, 'People leave slow pages before they see the phone number.');
    else if (R.lcpSeconds >= 2.5) add('medium', `On a phone connection the main content takes about ${R.lcpSeconds} seconds to appear.`, 'Google treats over 2.5 seconds as needing improvement.');
    const scr = px => (px / 664).toFixed(1);
    if (R.phoneTextAtPx != null && R.phoneTextAtPx > 664 && !(R.telLinkAtPx != null && R.telLinkAtPx <= 664)) add('high', `On a phone the phone number first appears ${R.phoneTextAtPx}px down the page (${scr(R.phoneTextAtPx)} screens of 390×664)${R.telLinkAtPx == null ? ', and nowhere as a tap-to-call link' : R.telLinkAtPx > R.phoneTextAtPx ? `; the first tap-to-call link is ${R.telLinkAtPx}px down (${scr(R.telLinkAtPx)} screens)` : ''}.`, 'A visitor ready to call has to scroll that far to find the number.');
    else if (R.phoneTextAtPx == null && R.telLinkAtPx == null) add('high', 'There is no phone number on the page.', 'Calling is the main way people contact a local business from a phone.');
    if (!R.telInFirstScreen && R.telCoveredInFirstScreen) add('high', 'The tap-to-call link on the first phone screen is hidden under a layer that covers it (see the covering-layer finding).', 'Calling is the main way people contact a local business from a phone.');
    else if (!R.telInFirstScreen) add('high', R.telLinks ? 'The phone number is not a tap-to-call button on the first phone screen.' : 'There is no tap-to-call link anywhere on the page.', 'Calling is the main way people contact a local business from a phone.');
    if (!R.mapsLinks && !R.mapEmbed) add('medium', 'There is no one-tap link to directions in Google Maps (leave this out for a business that goes to its customers).', 'Someone ready to visit has to search the name again, and Maps may show a competitor or an ad first.');
    if (!R.mentionsReviews) add('high', 'No reviews or rating appear on the page.', 'Star ratings are one of the first things people check before choosing a local business.');
    if (R.coveringLayers && R.coveringLayers.length) add('high', `On a phone, ${R.coveringLayers.map(c => `a layer covering about ${c.percentOfScreen}% of the first screen ("${c.text}…")`).join(' and ')}.`, 'Whatever covers the first screen is what the visitor reads first, before the business.');
    const fmt = x => `(${x.slice(0, 3)}) ${x.slice(3, 6)}-${x.slice(6)}`;
    if (R.numbersSwappedIn && R.numbersSwappedIn.length) add('info', `${R.numbersSwappedIn.map(fmt).join(', ')} is on the page but not in its code: a script put it there, usually call tracking.`, 'Find the real number before using any on the new site (local-search.md §3).');
    if (R.phoneNumbersShown && R.phoneNumbersShown.length > 1) add('info', `The page shows ${R.phoneNumbersShown.length} phone numbers: ${R.phoneNumbersShown.map(fmt).join(', ')}.`, 'Check which one the Google listing and the shop use.');
    if (!R.ctasInFirstScreen.length) add('medium', 'The first phone screen has no clear action (call, book, estimate).', 'Visitors have to hunt for the next step.');
    if (R.textUnder12px > R.textSamples * 0.2) add('medium', `${R.textUnder12px} of ${R.textSamples} pieces of text are smaller than 12px on a phone.`, 'Hard to read without zooming.');
    if (R.tapTargetsUnder24px > 5) add('low', `${R.tapTargetsUnder24px} links or buttons are smaller than 24px.`, 'Easy to mis-tap on a phone.');
    if (!R.title || R.title.length < 15) add('medium', 'The page title is missing or too short to say what the business does and where.', 'The title is the blue link people see in Google.');
    if (!R.metaDescription) add('low', 'There is no search description.', 'Google writes its own snippet, often from random text on the page.');
    if (!R.localBusinessSchema) add('low', 'The page does not describe the business to search engines in their structured format (name, address, phone, hours).', 'It helps Google match the site to the business listing.');
    if (R.internalPages <= 2) add('medium', 'There is no separate page for each service.', 'Someone searching for one service in town finds nothing that answers exactly that.');
    if (R.copyrightYear && R.copyrightYear < new Date().getFullYear() - 2) add('low', `The footer says © ${R.copyrightYear}.`, 'It tells visitors the site hasn\'t been looked after.');
    if (R.brokenImages) add(R.hostsThatFailedHere.length ? 'unverified' : 'medium', `${R.brokenImages} images failed to load${R.hostsThatFailedHere.length ? ` here, but this machine could not reach ${R.hostsThatFailedHere.join(', ')}, so it may be our network, not the site. Check on a real phone before you mention it` : ''}.`, 'Broken images make a business look closed or careless.');
    if (R.h1Visible !== 1) add('low', R.h1Visible ? `The page shows ${R.h1Visible} main headings (H1)${R.h1.length > R.h1Visible ? ` (plus ${R.h1.length - R.h1Visible} hidden ones, not counted)` : ''}, where one is expected.` : `The page shows no main heading (H1)${R.h1.length ? ` (it has ${R.h1.length} hidden ones)` : ''}.`, 'The main heading tells Google and screen readers what the page is about.');
    if (R.iframes.length) add('info', `Content loaded from other sites: ${[...new Set(R.iframes)].join(', ')}.`, 'Embedded widgets are often slow, blank or broken on phones; check them in the screenshots.');
  }
  R.findings = F;
  fs.writeFileSync(path.join(out, 'audit.json'), JSON.stringify(R, null, 2));
  const md = [`# Site audit`, ``, `${url}, measured ${R.measuredAt.slice(0, 10)}. ${R.network}.`, ``,
    R.hostsThatFailedHere && R.hostsThatFailedHere.length ? `**Blocked here:** this machine could not reach ${R.hostsThatFailedHere.join(', ')} (tracking and analytics hosts are left out of this list: they don't change what a visitor sees). If any of them serves the site's fonts, images or booking widget, the screenshots and timings differ from what customers get: ask for access to those hosts (gather.md, Network access) and run this again, or don't use the screenshots to show how the site looks. A review or social widget's host (Yelp, Instagram, Facebook) usually fails because that site refuses robots, not because of this network: don't ask for it, and don't call the widget broken in the pitch.\n` : '',
    R.otherFailedHosts && R.otherFailedHosts.length ? `**Failed, not because of this network:** ${R.otherFailedHosts.join(', ')}. These were refused or cut off by the site or the browser itself (an aborted request, a bot block), so asking for network access won't change them.\n` : '',
    R.refused ? `**${R.refused}** Nothing was measured. This is the site refusing automated visitors, not this network: don't work around it (no copy fetched another way, no borrowed identity). Leave the measured comparisons and the current-site compares out of the pitch, say why in DESIGN.md, and build the pitch on what you could see (the listing, the pages gather read). phone-first.png shows what the browser got.` : R.error ? `**${R.error}**` : `Load: ${R.loadSeconds}s to load, main content at ${R.lcpSeconds}s, ${R.transferKB} KB in ${R.requests} requests. Title: "${R.title}". H1: ${R.h1.length ? R.h1.map(h => '"' + h + '"').join(', ') : 'none'}.`, ``,
    `## Findings, most serious first`, ``,
    ...['critical', 'high', 'medium', 'low', 'info', 'unverified'].flatMap(s => F.filter(f => f.sev === s).map(f => `- **${s}**: ${f.what} ${f.why}`)),
    ``, `Screenshots: phone-first.png, phone-full.png, desktop-first.png. Check every finding against them before using it; a script can misread a page.`].join('\n');
  fs.writeFileSync(path.join(out, 'audit.md'), md);
  console.log(md);
})();
