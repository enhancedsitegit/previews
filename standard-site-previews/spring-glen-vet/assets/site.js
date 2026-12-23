/* Spring Glen Veterinary Clinic: one script for every page. The pages work without it. */
(function () {
  var d = document, w = window, html = d.documentElement;
  var reduce = function () { return w.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var TZ = 'America/New_York';
  var todayNY = function () { return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'short' }).format(new Date())); };

  /* Header hairline once the page scrolls */
  var hdr = $('.hdr');
  if (hdr) {
    var stuck = function () { hdr.classList.toggle('is-stuck', w.scrollY > 4); };
    w.addEventListener('scroll', stuck, { passive: true }); stuck();
  }

  /* Nav pill behind the current page: placed once without moving, then only follows width changes */
  var nav = $('.nav'), pill = nav && $('.nav-pill', nav);
  if (pill) {
    var placePill = function () {
      var cur = $('[aria-current=page], .is-current', nav);
      if (!cur || cur.closest('.svc-menu')) { cur = $('.is-current', nav); }
      if (!cur) { pill.classList.remove('on'); return; }
      var nb = nav.getBoundingClientRect(), cb = cur.getBoundingClientRect();
      if (!cb.width) return;
      pill.style.width = cb.width + 'px';
      pill.style.transform = 'translateX(' + (cb.left - nb.left) + 'px)';
      pill.classList.add('on');
    };
    placePill();
    requestAnimationFrame(function () { requestAnimationFrame(function () { pill.classList.add('anim'); }); });
    w.addEventListener('resize', placePill);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(placePill);
  }

  /* Services menu: click or Enter, hover after a short delay; Escape, a click outside or leaving focus closes it */
  var svcBtn = $('.nav-svc > button'), svc = $('#svc-menu');
  if (svcBtn && svc) {
    var t1, t2;
    var setOpen = function (open) { svc.classList.toggle('open', open); svcBtn.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    svcBtn.addEventListener('click', function () { setOpen(svcBtn.getAttribute('aria-expanded') !== 'true'); });
    var wrapEl = svcBtn.parentElement;
    if (w.matchMedia('(hover:hover) and (pointer:fine)').matches) {
      wrapEl.addEventListener('mouseenter', function () { clearTimeout(t2); t1 = setTimeout(function () { setOpen(true); }, 140); });
      wrapEl.addEventListener('mouseleave', function () { clearTimeout(t1); t2 = setTimeout(function () { setOpen(false); }, 220); });
    }
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && svc.classList.contains('open')) { setOpen(false); svcBtn.focus(); } });
    d.addEventListener('click', function (e) { if (!wrapEl.contains(e.target)) setOpen(false); });
    wrapEl.addEventListener('focusout', function (e) { if (!wrapEl.contains(e.relatedTarget)) setOpen(false); });
  }

  /* Slide-over menu */
  var menu = $('#menu'), opener = null;
  if (menu && menu.showModal) {
    $$('.p-body nav a', menu).forEach(function (a, i) { a.style.setProperty('--i', i); });
    var closeMenu = function () {
      if (!menu.open || menu.classList.contains('is-out')) return;
      menu.classList.remove('is-in'); menu.classList.add('is-out');
      setTimeout(function () { menu.close(); menu.classList.remove('is-out'); if (opener) opener.focus(); }, reduce() ? 0 : 220);
    };
    $$('[data-open="menu"]').forEach(function (b) {
      b.addEventListener('click', function () {
        opener = b; menu.showModal();
        requestAnimationFrame(function () { requestAnimationFrame(function () { menu.classList.add('is-in'); }); });
      });
    });
    menu.addEventListener('cancel', function (e) { e.preventDefault(); closeMenu(); });
    $$('[data-close]', menu).forEach(function (b) { b.addEventListener('click', closeMenu); });
    $('.scrim', menu).addEventListener('click', closeMenu);
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { if ((a.getAttribute('href') || '').charAt(0) === '#') closeMenu(); }); });
    w.addEventListener('resize', function () { if (w.innerWidth >= 1024 && menu.open) { menu.classList.remove('is-in'); menu.close(); } });
  }

  /* Phone action bar: shows once the hero's buttons scroll away, hides over the closing section, forms and the footer */
  var bar = $('#bar'), anchor = $('#hero-cta');
  if (bar && anchor && 'IntersectionObserver' in w) {
    var past = false, covered = new Set();
    var paint = function () { var on = past && covered.size === 0 && !(menu && menu.open); bar.classList.toggle('on', on); bar.toggleAttribute('inert', !on); };
    new IntersectionObserver(function (es) { es.forEach(function (e) { past = !e.isIntersecting && e.boundingClientRect.top < 0; }); paint(); }).observe(anchor);
    var hide = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) covered.add(e.target); else covered.delete(e.target); }); paint(); });
    $$('#closing, .ftr, form').forEach(function (el) { hide.observe(el); });
    bar.setAttribute('inert', '');
  }

  /* Hours table: mark today */
  var day = todayNY();
  $$('.hours tr[data-day]').forEach(function (tr) { if (+tr.getAttribute('data-day') === day) tr.classList.add('today'); });

  /* Lazy map: the iframe is only added when the map nears the screen */
  $$('.map[data-src]').forEach(function (m) {
    var load = function () {
      if (m.querySelector('iframe')) return;
      var f = d.createElement('iframe');
      f.src = m.getAttribute('data-src'); f.title = m.getAttribute('data-title') || 'Map'; f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade'; f.setAttribute('allowfullscreen', '');
      f.addEventListener('focus', function () { f.classList.add('in-focus'); });
      f.addEventListener('blur', function () { f.classList.remove('in-focus'); });
      m.appendChild(f);
    };
    if ('IntersectionObserver' in w) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { load(); io.disconnect(); } }, { rootMargin: '300px 0px' });
      io.observe(m);
    } else load();
  });

  /* Signature: Dog / Cat guide (segmented tabs; both panels show without JavaScript) */
  $$('[data-guide]').forEach(function (g) {
    var tabs = $$('[role=tab]', g), thumb = $('.seg-thumb', g), panels = $$('.pet', g);
    var place = function (tab, animate) {
      if (!thumb) return;
      if (!animate) thumb.style.transition = 'none';
      thumb.style.width = tab.offsetWidth + 'px';
      thumb.style.transform = 'translateX(' + (tab.offsetLeft - 5) + 'px)';
      thumb.classList.toggle('cat', tab.getAttribute('data-pet') === 'cat');
      if (!animate) { thumb.offsetWidth; thumb.style.transition = ''; }
    };
    var select = function (tab, focus) {
      if (tab.getAttribute('aria-selected') === 'true') { if (focus) tab.focus(); return; }
      tabs.forEach(function (t) { var on = t === tab; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; t.classList.remove('settled'); });
      panels.forEach(function (p) {
        var on = p.id === tab.getAttribute('aria-controls');
        p.hidden = !on; p.classList.remove('in');
        if (on) { p.offsetWidth; p.classList.add('in'); }
      });
      place(tab, true);
      var done = function () { if (tab.getAttribute('aria-selected') === 'true') tab.classList.add('settled'); };
      if (reduce() || !thumb) done(); else setTimeout(done, 420);
      if (focus) tab.focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t, false); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = null;
        if (k === 'ArrowRight' || k === 'ArrowDown') n = tabs[(i + 1) % tabs.length];
        if (k === 'ArrowLeft' || k === 'ArrowUp') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (k === 'Home') n = tabs[0]; if (k === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
    var first = tabs[0];
    panels.forEach(function (p) { p.hidden = p.id !== first.getAttribute('aria-controls'); });
    first.classList.add('settled');
    place(first, false);
    w.addEventListener('resize', function () { var cur = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0]; if (cur) place(cur, false); });
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { var cur = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0]; if (cur) place(cur, false); });
  });

  /* Visit request form (booking page). A preview: it shows what would be sent and sends nothing. */
  var form = $('#request-form');
  if (form) {
    var steps = $$('.step', form), at = 0;
    var back = $('#back'), next = $('#next'), count = $('#step-count'), done = $('#done');
    var LABEL = { wellness: 'Wellness visit and vaccines', sick: 'My pet is unwell', dental: 'Dental care', surgery: 'Spay, neuter or surgery', 'end-of-life': 'End-of-life care', other: 'Something else' };
    var q = new URLSearchParams(w.location.search), qPet = q.get('pet'), qWork = q.get('work');
    var err = function (name, on) {
      var e = $('#e-' + name), f = form.elements[name];
      if (e) e.hidden = !on;
      if (f && f.length && !f.tagName) { var box = f[0].closest('.opts'); if (box) box.classList.toggle('bad', on); }
      else if (f) f.setAttribute('aria-invalid', on ? 'true' : 'false');
    };
    var val = function (name) { var f = form.elements[name]; return f ? (f.value || '').trim() : ''; };
    var rules = {
      pet: function () { return !!val('pet'); },
      reason: function () { return !!val('reason'); },
      petname: function () { return val('petname').length > 0; },
      name: function () { return val('name').length > 1; },
      phone: function () { return val('phone').replace(/\D/g, '').length >= 10; },
      email: function () { var v = val('email'); return !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
    };
    var check = function (name) { var okk = rules[name](); err(name, !okk); return okk; };
    Object.keys(rules).forEach(function (name) {
      var f = form.elements[name]; if (!f) return;
      var list = f.length && !f.tagName ? Array.prototype.slice.call(f) : [f];
      list.forEach(function (el) {
        if (el.type === 'radio') el.addEventListener('change', function () { err(name, false); });
        else {
          el.addEventListener('blur', function () { if (el.value.trim()) check(name); });
          el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true' && rules[name]()) err(name, false); });
        }
      });
    });
    var show = function (i, move) {
      steps.forEach(function (s, k) { s.hidden = k !== i; s.classList.remove('in'); });
      if (move !== false) { steps[i].offsetWidth; steps[i].classList.add('in'); }
      at = i;
      back.hidden = i === 0;
      next.textContent = i === steps.length - 1 ? 'Send request' : 'Next';
      count.textContent = 'Step ' + (i + 1) + ' of ' + steps.length;
      if (move !== false) {
        var h = $('legend', steps[i]); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
        if (form.getBoundingClientRect().top < 80) form.scrollIntoView({ block: 'start', behavior: reduce() ? 'auto' : 'smooth' });
      }
    };
    var chip = $('#for-chip'), chipText = $('#for-text');
    var paintChip = function () {
      var p = val('pet'), r = val('reason');
      if (p && r) { chipText.textContent = 'For: ' + (p === 'dog' ? 'a dog' : 'a cat') + ', ' + LABEL[r].toLowerCase(); chip.hidden = false; } else chip.hidden = true;
    };
    if (qPet && form.elements.pet) { var pr = form.querySelector('input[name=pet][value="' + qPet + '"]'); if (pr) pr.checked = true; }
    if (qWork && form.elements.reason) { var rr = form.querySelector('input[name=reason][value="' + qWork + '"]'); if (rr) rr.checked = true; }
    paintChip();
    show(qPet && qWork && val('pet') && val('reason') ? 1 : 0, false);
    if (chip) $('button', chip).addEventListener('click', function () { show(0); });
    form.addEventListener('change', paintChip);
    back.addEventListener('click', function () { if (at > 0) show(at - 1); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var need = at === 0 ? ['pet', 'reason'] : at === 1 ? ['petname'] : ['name', 'phone', 'email'];
      var bad = need.filter(function (n) { return !check(n); });
      if (bad.length) { var f = form.elements[bad[0]]; (f.length && !f.tagName ? f[0] : f).focus(); return; }
      if (at < steps.length - 1) { show(at + 1); return; }
      var rows = [
        ['Pet', (val('pet') === 'dog' ? 'Dog' : 'Cat') + ', ' + val('petname') + (val('age') ? ' (' + val('age') + ')' : '')],
        ['Visit', LABEL[val('reason')]],
        ['Notes', val('notes') || 'None given'],
        ['Best times', val('times') || 'Any time we are open'],
        ['Name', val('name')], ['Phone', val('phone')], ['Email', val('email') || 'Not given']
      ];
      var dl = $('dl', done); dl.textContent = '';
      rows.forEach(function (r) { var dt = d.createElement('dt'), dd = d.createElement('dd'); dt.textContent = r[0]; dd.textContent = r[1]; dl.appendChild(dt); dl.appendChild(dd); });
      form.hidden = true; done.hidden = false;
      var h = $('h3', done); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
      if (done.getBoundingClientRect().top < 80) done.scrollIntoView({ block: 'start', behavior: reduce() ? 'auto' : 'smooth' });
    });
    var again = $('#again');
    if (again) again.addEventListener('click', function () { form.reset(); paintChip(); done.hidden = true; form.hidden = false; show(0); });
  }
})();
