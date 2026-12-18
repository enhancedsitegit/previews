/* Rocky's Barber Shop: one script for every page. Plain ES5, no libraries. */
(function () {
  var d = document, root = d.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var fine = matchMedia('(hover: hover) and (pointer: fine)');
  var EXIT = function () { return reduce.matches ? 0 : 220; };

  /* Header hairline once scrolled (the one passive scroll listener) */
  var hdr = d.querySelector('.hdr');
  if (hdr) { var onScroll = function () { hdr.classList.toggle('is-stuck', scrollY > 8); }; addEventListener('scroll', onScroll, { passive: true }); onScroll(); }

  /* Current-page pill behind the nav: placed without moving, slides only when the width changes it */
  var nav = d.querySelector('.nav'), pill = nav && nav.querySelector('.pill');
  if (pill) {
    var cur = nav.querySelector('.nav-link[aria-current="page"],.nav-link[data-current]');
    var place = function () {
      if (!cur || !cur.offsetWidth) { pill.classList.remove('on'); return; }
      pill.style.width = cur.offsetWidth + 'px';
      pill.style.transform = 'translateX(' + (cur.getBoundingClientRect().left - nav.getBoundingClientRect().left) + 'px)';
      pill.classList.add('on');
    };
    place();
    requestAnimationFrame(function () { requestAnimationFrame(function () { pill.classList.add('anim'); }); });
    addEventListener('resize', place);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { pill.classList.remove('anim'); place(); requestAnimationFrame(function () { pill.classList.add('anim'); }); });
  }

  /* Services menu: click or Enter, hover after a short delay; Esc, click outside or focus leaving closes it */
  var sb = d.querySelector('[data-svc]'), sm = d.getElementById('svc-menu');
  if (sb && sm) {
    var li = sb.closest('.has-menu'), ht;
    var setMenu = function (open) { sm.classList.toggle('open', open); sb.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    sb.addEventListener('click', function () { clearTimeout(ht); setMenu(sb.getAttribute('aria-expanded') !== 'true'); });
    li.addEventListener('mouseenter', function () { if (!fine.matches) return; clearTimeout(ht); ht = setTimeout(function () { setMenu(true); }, 140); });
    li.addEventListener('mouseleave', function () { if (!fine.matches) return; clearTimeout(ht); ht = setTimeout(function () { setMenu(false); }, 220); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sb.getAttribute('aria-expanded') === 'true') { setMenu(false); sb.focus(); } });
    d.addEventListener('click', function (e) { if (!li.contains(e.target)) setMenu(false); });
    li.addEventListener('focusout', function (e) { if (e.relatedTarget && !li.contains(e.relatedTarget)) setMenu(false); });
  }

  /* Slide-over panels (the phone menu) */
  var opener = null;
  function openSheet(dlg, from) {
    opener = from || d.activeElement; dlg.classList.remove('is-out');
    dlg.querySelectorAll('.m-group li').forEach(function (l, i) { l.style.setProperty('--i', i); });
    dlg.showModal(); root.style.overflow = 'hidden';
    requestAnimationFrame(function () { requestAnimationFrame(function () { dlg.classList.add('is-in'); }); });
    var h = dlg.querySelector('.p-head h2'); if (h) h.focus({ preventScroll: true });
    if (window.bar) bar.sync();
  }
  function closeSheet(dlg, thenFn) {
    if (!dlg.open) return;
    dlg.classList.remove('is-in'); dlg.classList.add('is-out');
    setTimeout(function () {
      dlg.close(); dlg.classList.remove('is-out'); root.style.overflow = '';
      if (window.bar) bar.sync();
      if (thenFn) thenFn(); else if (opener && opener.focus) opener.focus({ preventScroll: true });
    }, EXIT());
  }
  d.querySelectorAll('dialog.sheet').forEach(function (dlg) {
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); closeSheet(dlg); });
    dlg.addEventListener('click', function (e) {
      var c = e.target.closest('[data-close]'); if (!c) return;
      var href = c.getAttribute('href');
      if (href && href.charAt(0) === '#') {
        e.preventDefault();
        closeSheet(dlg, function () { var t = d.querySelector(href); if (!t) return; t.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' }); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); });
      } else if (!href) { closeSheet(dlg); }
    });
  });
  d.querySelectorAll('[data-open]').forEach(function (b) {
    b.addEventListener('click', function (e) { var t = d.getElementById(b.getAttribute('data-open')); if (!t) return; e.preventDefault(); openSheet(t, b); });
  });

  /* Phone action bar: only after the hero's own buttons have gone, never over the closing band, the footer or a panel */
  var barEl = d.getElementById('bar');
  if (barEl) {
    var bar = window.bar = { el: barEl, hero: true, close: false, foot: false, sync: function () {
      var open = !!d.querySelector('dialog[open]');
      var on = !this.hero && !this.close && !this.foot && !open;
      this.el.classList.toggle('on', on); this.el.inert = !on;
    } };
    if ('IntersectionObserver' in window) {
      var watch = function (el, key, heroLike) {
        if (!el) { bar[key] = false; return; }
        new IntersectionObserver(function (es) { es.forEach(function (e) { bar[key] = heroLike ? (e.isIntersecting || e.boundingClientRect.top > 0) : e.isIntersecting; }); bar.sync(); }).observe(el);
      };
      watch(d.getElementById('hero-cta'), 'hero', true);
      watch(d.getElementById('closing'), 'close');
      watch(d.querySelector('.ftr'), 'foot');
    } else { bar.hero = false; }
    bar.sync();
  }

  /* Hours: mark today's row, in the shop's time zone. No "open now" claim. */
  var hrs = d.querySelectorAll('.hours tr[data-day]');
  if (hrs.length) {
    try {
      var wd = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short' }).format(new Date());
      var idx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(wd);
      hrs.forEach(function (r) { if (r.getAttribute('data-day').split(',').indexOf(String(idx)) > -1) r.classList.add('today'); });
    } catch (e) {}
  }

  /* Map: show a ring while it holds focus (an iframe never matches :focus-visible) */
  var f = d.querySelector('.map iframe');
  if (f) {
    var mark = function () { f.classList.toggle('in-focus', d.activeElement === f); };
    addEventListener('blur', function () { setTimeout(mark, 0); }); addEventListener('focus', mark);
    d.addEventListener('focusin', mark); d.addEventListener('focusout', function () { setTimeout(mark, 0); });
  }

  /* Lazy photos fade in over their placeholder once loaded */
  d.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
    if (img.complete && img.naturalWidth) return;
    img.classList.add('lz');
    var done = function () { img.classList.add('ld'); };
    img.addEventListener('load', done); img.addEventListener('error', done);
  });

  /* Gallery: filter chips */
  var chips = d.querySelectorAll('.chip[data-f]'), status = d.getElementById('f-status');
  if (chips.length) {
    var tiles = [].slice.call(d.querySelectorAll('.grid[data-filter] .tile'));
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        if (c.getAttribute('aria-pressed') === 'true') return;
        chips.forEach(function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
        var fl = c.getAttribute('data-f'), i = 0;
        tiles.forEach(function (t) {
          var on = (t.getAttribute('data-t') || '').split(' ').indexOf(fl) > -1;
          t.hidden = !on; t.classList.remove('in');
          if (on) { t.style.setProperty('--i', i++); void t.offsetWidth; t.classList.add('in'); }
        });
        var n = tiles.filter(function (t) { return !t.hidden && !t.classList.contains('quote'); }).length;
        if (status) status.textContent = 'Showing ' + n + ' photo' + (n === 1 ? '' : 's') + ': ' + c.getAttribute('data-label') + '.';
      });
    });
  }

  /* Gallery: a photo opens larger in a dialog (without JS the link opens the photo itself) */
  var lb = d.getElementById('lb');
  if (lb) {
    var lbImg = lb.querySelector('.lb-img img'), lbCap = lb.querySelector('.lb-cap'), lbSvc = lb.querySelector('.lb-svc'), lbOpener = null, lbList = [], lbAt = 0;
    /* focus goes back to the photo that opened the view, even after Next and Previous */
    var show = function (a) {
      lbImg.src = a.getAttribute('href'); lbImg.alt = a.querySelector('img').alt;
      lb.querySelector('.lb-card').style.width = 'min(' + (a.getAttribute('data-max') || 426) + 'px, 100%)';
      lbCap.textContent = a.getAttribute('data-cap');
      lbSvc.href = a.getAttribute('data-go'); lbSvc.querySelector('span').textContent = a.getAttribute('data-go-label');
    };
    var lbOpen = function (a) {
      lbOpener = a; lbList = [].slice.call(d.querySelectorAll('.tile:not([hidden]) a[data-lb]')); lbAt = lbList.indexOf(a);
      show(a); lb.classList.remove('is-out'); lb.showModal(); root.style.overflow = 'hidden';
      requestAnimationFrame(function () { requestAnimationFrame(function () { lb.classList.add('is-in'); }); });
      lbCap.focus({ preventScroll: true }); if (window.bar) bar.sync();
    };
    var lbClose = function () {
      if (!lb.open) return; lb.classList.remove('is-in'); lb.classList.add('is-out');
      setTimeout(function () { lb.close(); lb.classList.remove('is-out'); root.style.overflow = ''; if (window.bar) bar.sync(); if (lbOpener) lbOpener.focus({ preventScroll: true }); }, EXIT());
    };
    var step = function (n) { if (!lbList.length) return; lbAt = (lbAt + n + lbList.length) % lbList.length; show(lbList[lbAt]); };
    d.querySelectorAll('a[data-lb]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); lbOpen(a); }); });
    lb.addEventListener('cancel', function (e) { e.preventDefault(); lbClose(); });
    lb.querySelector('.lb-close').addEventListener('click', lbClose);
    lb.querySelector('.lb-box').addEventListener('click', function (e) { if (e.target === e.currentTarget) lbClose(); });
    lb.querySelector('.lb-prev').addEventListener('click', function () { step(-1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { step(1); });
    lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1); });
  }
})();
