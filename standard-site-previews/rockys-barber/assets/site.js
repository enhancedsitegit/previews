/* Rocky's Barber Shop: header, services menu, phone menu, phone bar, price board, hours. The page works without it. */
(function () {
  var d = document, de = d.documentElement;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || d).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var raf2 = function (f) { requestAnimationFrame(function () { requestAnimationFrame(f); }); };

  /* Header: glass and a hairline once the page scrolls (the one scroll listener) */
  var hdr = $('.hdr');
  if (hdr) {
    var stuck = function () { hdr.classList.toggle('is-stuck', scrollY > 8); };
    addEventListener('scroll', stuck, { passive: true }); stuck();
  }

  /* Current-page pill: placed once without moving, then it may slide when the width changes */
  var nav = $('.nav'), pill = nav && $('.pill', nav);
  var place = function () {
    if (!pill) return;
    var cur = $('[aria-current="page"], [data-current]', nav);
    if (!cur || !cur.offsetWidth) { pill.classList.remove('on'); return; }
    var x = cur.getBoundingClientRect().left - nav.getBoundingClientRect().left;
    pill.style.width = cur.offsetWidth + 'px';
    pill.style.transform = 'translateX(' + x + 'px)';
    pill.classList.add('on');
  };
  if (pill) {
    place(); raf2(function () { pill.classList.add('anim'); });
    addEventListener('resize', place);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(place);
  }

  /* Services menu: click or Enter, hover after a short delay; Esc, click outside or focus leaving closes it */
  var svc = $('.svc'), sb = svc && $('.svc-btn', svc);
  if (svc && sb) {
    var openT, closeT, hoverAt = 0, fine = matchMedia('(hover: hover) and (pointer: fine)');
    var set = function (o) { svc.classList.toggle('open', o); sb.setAttribute('aria-expanded', o ? 'true' : 'false'); };
    sb.addEventListener('click', function () {
      clearTimeout(openT);
      var isOpen = svc.classList.contains('open');
      if (isOpen && Date.now() - hoverAt < 500) return; // opened by hover a moment ago: keep it open
      set(!isOpen);
    });
    svc.addEventListener('mouseenter', function () { if (!fine.matches) return; clearTimeout(closeT); openT = setTimeout(function () { hoverAt = Date.now(); set(true); }, 140); });
    svc.addEventListener('mouseleave', function () { if (!fine.matches) return; clearTimeout(openT); closeT = setTimeout(function () { set(false); }, 220); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && svc.classList.contains('open')) { set(false); sb.focus(); } });
    d.addEventListener('click', function (e) { if (!svc.contains(e.target)) set(false); });
    svc.addEventListener('focusout', function (e) { if (e.relatedTarget && !svc.contains(e.relatedTarget)) set(false); });
  }

  /* Phone menu: a slide-over dialog. Without JS the menu button is a link to the footer's page list. */
  var sheet = $('#menu'), opener = null;
  var closeMenu = function () {
    if (!sheet || !sheet.open || sheet.classList.contains('is-out')) return;
    sheet.classList.remove('is-in'); sheet.classList.add('is-out');
    setTimeout(function () {
      sheet.close(); sheet.classList.remove('is-out'); de.classList.remove('menu-open'); updBar();
      if (opener) opener.focus();
    }, reduce.matches ? 0 : 220);
  };
  if (sheet && sheet.showModal) {
    $$('[data-open="menu"]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault(); opener = b;
        sheet.classList.remove('is-out'); sheet.showModal(); de.classList.add('menu-open'); updBar();
        raf2(function () { sheet.classList.add('is-in'); });
      });
    });
    sheet.addEventListener('cancel', function (e) { e.preventDefault(); closeMenu(); });
    $$('[data-close]', sheet).forEach(function (b) { b.addEventListener('click', closeMenu); });
    sheet.addEventListener('click', function (e) { if (e.target.classList.contains('scrim')) closeMenu(); });
    $$('a[href*="#"]', sheet).forEach(function (a) {
      a.addEventListener('click', function () { if (a.pathname === location.pathname) { opener = null; closeMenu(); } });
    });
  }

  /* Phone bar: shows once the hero's buttons have scrolled away; hides over the closing band, the footer and the menu */
  var bar = $('#bar'), seen = { hero: true, closing: false, foot: false };
  function updBar() {
    if (!bar) return;
    bar.classList.toggle('on', !seen.hero && !seen.closing && !seen.foot && !de.classList.contains('menu-open'));
  }
  if (bar && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        var k = en.target.getAttribute('data-watch');
        seen[k] = en.isIntersecting || (k === 'hero' && en.boundingClientRect.top > 0);
      });
      updBar();
    });
    [['#hero-cta', 'hero'], ['#closing', 'closing'], ['#ftr', 'foot']].forEach(function (w) {
      var el = $(w[0]); if (el) { el.setAttribute('data-watch', w[1]); io.observe(el); }
    });
  }

  /* Price board: online or walk-in prices */
  var board = $('.board');
  if (board) {
    var note = $('.board-note', board);
    $$('input[name="mode"]', board).forEach(function (r) {
      r.addEventListener('change', function () {
        var walk = $('#m-walk', board).checked;
        if (note) note.textContent = walk ? 'Walk-in prices: $5 less than online, our rule for walk-ins.' : 'Online prices, as on our booking page.';
        if (de.classList.contains('motion')) $$('.b-price', board).forEach(function (p) { p.classList.remove('swap'); void p.offsetWidth; p.classList.add('swap'); });
      });
    });
  }

  /* Hours table: mark today, in Milford's time zone */
  var rows = $$('.hours tr[data-day]');
  if (rows.length && window.Intl) {
    try {
      var wd = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short' }).format(new Date());
      var n = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(wd);
      rows.forEach(function (r) { if (+r.getAttribute('data-day') === n) { r.classList.add('today'); r.setAttribute('aria-current', 'date'); } });
    } catch (e) {}
  }

  /* Map: show a focus ring on the frame when it has keyboard focus */
  var f = $('.map iframe');
  if (f) {
    var mark = function () { f.classList.toggle('in-focus', d.activeElement === f); };
    addEventListener('blur', function () { setTimeout(mark, 0); }); addEventListener('focus', mark);
    d.addEventListener('focusin', mark); d.addEventListener('focusout', function () { setTimeout(mark, 0); });
  }
})();
