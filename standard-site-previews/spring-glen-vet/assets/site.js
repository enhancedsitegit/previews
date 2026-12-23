/* Spring Glen Veterinary Clinic: shared behaviour for every page */
(function () {
  var d = document, root = d.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- header edge on scroll ---- */
  var hdr = d.querySelector('.hdr');
  if (hdr) { var onScroll = function () { hdr.classList.toggle('is-stuck', scrollY > 8); }; addEventListener('scroll', onScroll, { passive: true }); onScroll(); }

  /* ---- nav pill: placed without moving, slides only when the layout changes ---- */
  var nav = d.querySelector('.nav'), pill = nav && nav.querySelector('.pill');
  function placePill(anim) {
    if (!pill) return;
    var cur = nav.querySelector(':scope > [aria-current="page"]') || nav.querySelector('.svc.is-current > button');
    if (!cur || !cur.offsetWidth) { pill.classList.remove('on'); return; }
    pill.classList.toggle('anim', !!anim && !reduce.matches);
    var nr = nav.getBoundingClientRect(), cr = cur.getBoundingClientRect();
    pill.style.width = cr.width + 'px';
    pill.style.transform = 'translateX(' + (cr.left - nr.left) + 'px)';
    pill.classList.add('on');
  }
  if (pill) {
    placePill(false);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { placePill(false); });
    var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { placePill(true); }, 60); });
  }

  /* ---- services menu: click or Enter, hover after a short delay; Esc, outside click and focus leaving close it ---- */
  d.querySelectorAll('.svc').forEach(function (svc) {
    var btn = svc.querySelector('button'), panel = svc.querySelector('.svc-panel'), t;
    var set = function (open) { svc.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', function () { set(!svc.classList.contains('open')); });
    var fine = matchMedia('(hover: hover) and (pointer: fine)');
    svc.addEventListener('mouseenter', function () { if (!fine.matches) return; clearTimeout(t); t = setTimeout(function () { set(true); }, 140); });
    svc.addEventListener('mouseleave', function () { if (!fine.matches) return; clearTimeout(t); t = setTimeout(function () { set(false); }, 220); });
    svc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && svc.classList.contains('open')) { set(false); btn.focus(); } });
    svc.addEventListener('focusout', function () { setTimeout(function () { if (!svc.contains(d.activeElement)) set(false); }, 0); });
    d.addEventListener('click', function (e) { if (!svc.contains(e.target)) set(false); });
  });

  /* ---- slide-over panel (phone menu) ---- */
  var opener = null;
  function openSheet(dlg, from) {
    opener = from || d.activeElement; dlg.classList.remove('is-out');
    dlg.showModal(); root.style.overflow = 'hidden';
    dlg.querySelectorAll('.p-body li').forEach(function (li, i) { li.style.setProperty('--i', Math.min(i, 10)); });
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
    }, reduce.matches ? 0 : 220);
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
    b.addEventListener('click', function (e) { var t = d.getElementById(b.dataset.open); if (!t || !t.showModal) return; e.preventDefault(); openSheet(t, b); });
  });

  /* ---- phone action bar ---- */
  var barEl = d.getElementById('bar');
  if (barEl) {
    var bar = window.bar = { el: barEl, hero: true, close: false, foot: false, sync: function () {
      var open = !!d.querySelector('dialog[open]');
      var on = !this.hero && !this.close && !this.foot && !open;
      this.el.classList.toggle('on', on); this.el.inert = !on;
    } };
    if ('IntersectionObserver' in window) {
      var watch = function (el, key) { if (!el) { bar[key] = false; return; } new IntersectionObserver(function (es) { es.forEach(function (e) { bar[key] = key === 'hero' ? (e.isIntersecting || e.boundingClientRect.top > 0) : e.isIntersecting; }); bar.sync(); }).observe(el); };
      watch(d.getElementById('hero-cta'), 'hero'); watch(d.getElementById('closing'), 'close'); watch(d.querySelector('footer'), 'foot');
    } else { bar.hero = false; }
    bar.sync();
  }

  /* ---- segmented tabs with a sliding thumb ---- */
  d.querySelectorAll('.seg').forEach(function (seg) {
    var tabs = [].slice.call(seg.querySelectorAll('[role=tab]')), thumb = seg.querySelector('.thumb');
    function place() { var a = seg.querySelector('[aria-selected=true]'); if (!a || !thumb) return; thumb.style.width = a.offsetWidth + 'px'; thumb.style.transform = 'translateX(' + (a.offsetLeft) + 'px)'; }
    function select(tab, focus) {
      if (tab.getAttribute('aria-selected') === 'true') return;
      tabs.forEach(function (t) {
        var on = t === tab, p = d.getElementById(t.getAttribute('aria-controls'));
        t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
        if (p) { p.hidden = !on; p.classList.remove('in'); if (on) { void p.offsetWidth; p.classList.add('in'); } }
      });
      place(); if (focus) tab.focus();
    }
    tabs.forEach(function (t) { var p = d.getElementById(t.getAttribute('aria-controls')); if (p) p.hidden = t.getAttribute('aria-selected') !== 'true'; });
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return;
        e.preventDefault(); select(tabs[(i + k + tabs.length) % tabs.length], true);
      });
    });
    place();
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(place);
    addEventListener('resize', place);
    requestAnimationFrame(function () { requestAnimationFrame(function () { seg.classList.add('ready'); }); });
  });

  /* ---- request form (booking page): steps, blur validation, ?work= prefill, preview-honest success ---- */
  var form = d.getElementById('req-form');
  if (form) {
    var steps = form.querySelectorAll('.step'), stepN = d.getElementById('step-n'), next = d.getElementById('next'), back = d.getElementById('back');
    var step = 1, last = steps.length, chip = d.getElementById('for-chip'), urgent = d.getElementById('urgent');
    var isPhone = function (v) { var n = v.replace(/\D/g, ''); if (n.length === 11 && n[0] === '1') n = n.slice(1); return n.length === 10; };
    var checks = {
      'f-pet': function (v) { return v.trim().length > 0; },
      'f-name': function (v) { return v.trim().length > 1; },
      'f-phone': isPhone,
      'f-email': function (v) { return !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }
    };
    var check = function (id, report) {
      var el = d.getElementById(id), ok = checks[id](el.value), err = d.getElementById(el.dataset.err);
      if (report || el.getAttribute('aria-invalid') === 'true') { el.setAttribute('aria-invalid', ok ? 'false' : 'true'); err.hidden = ok; if (!ok) el.setAttribute('aria-describedby', err.id); else el.removeAttribute('aria-describedby'); }
      return ok;
    };
    Object.keys(checks).forEach(function (id) {
      var el = d.getElementById(id); if (!el) return;
      el.addEventListener('blur', function () { if (el.value) check(id, true); });
      el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') check(id, false); });
    });
    var val = function (n) { var c = form.querySelector('input[name="' + n + '"]:checked'); return c ? c.value : ''; };
    var show = function (n, focus) {
      step = n;
      steps.forEach(function (s) { var on = +s.dataset.step === n; s.hidden = !on; s.classList.remove('in'); if (on && focus) { void s.offsetWidth; s.classList.add('in'); } });
      stepN.textContent = 'Step ' + n + ' of ' + last;
      back.hidden = n === 1; next.textContent = n === last ? 'Send my request' : 'Continue';
      if (focus) { var h = form.querySelector('.step[data-step="' + n + '"] h3'); if (h) h.focus({ preventScroll: true });
        var card = d.getElementById('request'), top = card.getBoundingClientRect().top; if (top < 70) card.scrollIntoView({ block: 'start', behavior: reduce.matches ? 'auto' : 'smooth' }); }
    };
    var syncNeed = function () {
      var v = val('need'); if (urgent) urgent.hidden = v !== 'sick';
      next.disabled = v === 'sick'; next.setAttribute('aria-disabled', String(v === 'sick'));
    };
    form.addEventListener('change', function (e) {
      if (e.target.type === 'radio') { var er = d.getElementById(e.target.name + '-err'); if (er) er.hidden = true; }
      if (e.target.name === 'need') syncNeed();
    });
    back.addEventListener('click', function () { show(step - 1, true); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var cur = form.querySelector('.step[data-step="' + step + '"]');
      var miss = (cur.dataset.require || '').split(/\s+/).filter(function (n) { return n && !val(n); });
      miss.forEach(function (n) { d.getElementById(n + '-err').hidden = false; });
      if (miss.length) { var er = d.getElementById(miss[0] + '-err'); form.querySelector('input[name="' + miss[0] + '"]').focus({ preventScroll: true }); er.scrollIntoView({ block: 'nearest', behavior: reduce.matches ? 'auto' : 'smooth' }); return; }
      if (step === 1 && val('need') === 'sick') return;
      var bad = null; cur.querySelectorAll('input,textarea').forEach(function (f) { if (checks[f.id] && !check(f.id, true) && !bad) bad = f; });
      if (bad) { bad.focus(); return; }
      if (step < last) { show(step + 1, true); return; }
      success();
    });
    var success = function () {
      var first = d.getElementById('f-name').value.trim().split(/\s+/)[0];
      var p = d.getElementById('done-p'); p.textContent = 'Thanks, ' + first + '. Here’s what we would receive:';
      var dl = d.getElementById('done-dl'); dl.textContent = '';
      var needEl = form.querySelector('input[name="need"]:checked');
      [['Visit for', needEl ? needEl.dataset.label : ''], ['Pet', d.getElementById('f-pet').value.trim() + ' (' + val('species').toLowerCase() + ')'],
       ['Phone', (function (v) { var n = v.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, ''); return n.length === 10 ? '(' + n.slice(0, 3) + ') ' + n.slice(3, 6) + '-' + n.slice(6) : v; })(d.getElementById('f-phone').value.trim())], ['Email', d.getElementById('f-email').value.trim()], ['Best times', d.getElementById('f-when').value.trim()],
       ['Notes', d.getElementById('f-note').value.trim()]].forEach(function (r) {
        if (!r[1]) return; var dt = d.createElement('dt'), dd = d.createElement('dd'); dt.textContent = r[0]; dd.textContent = r[1]; dl.append(dt, dd); });
      d.getElementById('form-steps').hidden = true; var done = d.getElementById('done'); done.hidden = false; done.classList.add('step', 'in');
      d.getElementById('done-h').focus({ preventScroll: true });
    };
    var setChip = function (r) {
      if (!r) { chip.hidden = true; return; }
      d.getElementById('for-label').textContent = 'For: ' + r.dataset.label; chip.hidden = false;
    };
    d.getElementById('for-x').addEventListener('click', function () { form.querySelectorAll('input[name="need"]').forEach(function (x) { x.checked = false; }); setChip(null); syncNeed(); show(1, true); });
    var work = new URLSearchParams(location.search).get('work');
    var pre = work && form.querySelector('input[name="need"][value="' + CSS.escape(work) + '"]');
    if (pre && work !== 'sick') { pre.checked = true; setChip(pre); show(2, false); } else { show(1, false); }
    form.querySelectorAll('input[name="need"]').forEach(function (x) { x.addEventListener('change', function () { if (step === 1) setChip(null); }); });
  }

  /* ---- hours: mark today's row (the date in Hamden, not a claim about being open) ---- */
  var rows = d.querySelectorAll('.hours tr[data-day]');
  if (rows.length && window.Intl) {
    var wd = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short' }).format(new Date());
    var idx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(wd);
    rows.forEach(function (r) { if (+r.dataset.day === idx) r.classList.add('today'); });
  }

  /* ---- map: plain tint with a pin until it loads; focus ring by script ---- */
  var f = d.querySelector('.map iframe');
  if (f) {
    f.addEventListener('load', function () { f.parentNode.classList.add('loaded'); });
    var mark = function () { f.classList.toggle('in-focus', d.activeElement === f); };
    addEventListener('blur', function () { setTimeout(mark, 0); }); addEventListener('focus', mark);
    d.addEventListener('focusin', mark); d.addEventListener('focusout', function () { setTimeout(mark, 0); });
  }
})();
