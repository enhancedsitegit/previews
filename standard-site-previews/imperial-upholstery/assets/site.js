/* Imperial Decorating & Upholstering: shared behaviour. Plain ES5, no libraries. */
(function () {
  var d = document, root = d.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var fine = matchMedia('(hover: hover) and (pointer: fine)');
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return [].slice.call((c || d).querySelectorAll(s)); }

  /* header edge once scrolled */
  var hdr = $('.hdr');
  if (hdr) {
    var onScroll = function () { hdr.classList.toggle('is-stuck', scrollY > 8); };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* current-page pill behind the nav */
  var nav = $('.nav'), pill = $('.nav-pill');
  function placePill(anim) {
    if (!nav || !pill) return;
    var cur = $('.nav-a[aria-current="page"], .nav-a.is-current', nav);
    if (!cur || !cur.offsetWidth) { pill.classList.remove('on'); return; }
    pill.classList.toggle('anim', !!anim);
    pill.style.width = cur.offsetWidth + 'px';
    pill.style.transform = 'translateX(' + cur.offsetLeft + 'px)';
    pill.classList.add('on');
  }
  placePill(false);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { placePill(false); });
  var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { placePill(!reduce.matches); }, 80); });

  /* services menu */
  var svcBtn = $('.svc-btn'), svcMenu = $('#svc-menu'), svcWrap = $('.svc'), hoverT = null;
  function svcOpen(open, focusBack) {
    if (!svcBtn) return;
    svcBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    svcMenu.classList.toggle('open', open);
    if (!open && focusBack) svcBtn.focus();
  }
  if (svcBtn) {
    svcBtn.addEventListener('click', function () { svcOpen(svcBtn.getAttribute('aria-expanded') !== 'true'); });
    svcWrap.addEventListener('keydown', function (e) { if (e.key === 'Escape' && svcMenu.classList.contains('open')) { e.preventDefault(); svcOpen(false, true); } });
    svcWrap.addEventListener('focusout', function () { setTimeout(function () { if (!svcWrap.contains(d.activeElement)) svcOpen(false); }, 0); });
    d.addEventListener('click', function (e) { if (!svcWrap.contains(e.target)) svcOpen(false); });
    svcWrap.addEventListener('mouseenter', function () { if (!fine.matches) return; clearTimeout(hoverT); hoverT = setTimeout(function () { svcOpen(true); }, 140); });
    svcWrap.addEventListener('mouseleave', function () { if (!fine.matches) return; clearTimeout(hoverT); hoverT = setTimeout(function () { svcOpen(false); }, 220); });
  }

  /* slide-over sheets (phone menu) */
  var opener = null;
  function openSheet(dlg, from) {
    opener = from || d.activeElement; dlg.classList.remove('is-out');
    dlg.showModal(); root.style.overflow = 'hidden';
    requestAnimationFrame(function () { requestAnimationFrame(function () { dlg.classList.add('is-in'); }); });
    var h = $('.p-head h2', dlg); if (h) h.focus({ preventScroll: true });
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
  $$('dialog.sheet').forEach(function (dlg) {
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); closeSheet(dlg); });
    dlg.addEventListener('click', function (e) {
      var c = e.target.closest('[data-close]'); if (!c) return;
      var href = c.getAttribute('href');
      if (href && href.charAt(0) === '#') {
        e.preventDefault();
        closeSheet(dlg, function () { var t = $(href); if (!t) return; t.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' }); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); });
      } else if (!href) { closeSheet(dlg); }
    });
  });
  $$('[data-open]').forEach(function (b) {
    b.addEventListener('click', function (e) { var t = d.getElementById(b.getAttribute('data-open')); if (!t) return; e.preventDefault(); openSheet(t, b); });
  });

  /* phone action bar */
  var barEl = $('#bar');
  if (barEl) {
    var bar = window.bar = { el: barEl, hero: true, close: false, foot: false, sync: function () {
      var open = !!$('dialog[open]');
      var on = !this.hero && !this.close && !this.foot && !open;
      this.el.classList.toggle('on', on); this.el.inert = !on;
    } };
    if ('IntersectionObserver' in window) {
      var hc = $('#hero-cta'), cl = $('#closing'), ft = $('footer');
      if (hc) new IntersectionObserver(function (es) { es.forEach(function (e) { bar.hero = e.isIntersecting || e.boundingClientRect.top > 0; }); bar.sync(); }).observe(hc); else bar.hero = false;
      if (cl) new IntersectionObserver(function (es) { es.forEach(function (e) { bar.close = e.isIntersecting; }); bar.sync(); }).observe(cl);
      if (ft) new IntersectionObserver(function (es) { es.forEach(function (e) { bar.foot = e.isIntersecting; }); bar.sync(); }).observe(ft);
    } else { bar.hero = false; }
    bar.sync();
  }

  /* lazy images fade in over their placeholder */
  if (root.classList.contains('motion')) {
    $$('img[loading="lazy"]').forEach(function (im) {
      if (im.closest('.no-fade')) return;
      if (im.complete && im.naturalWidth) return;
      im.classList.add('lz');
      var done = function () { im.classList.add('ld'); };
      im.addEventListener('load', done); im.addEventListener('error', done);
    });
  }

  /* hours: mark today (America/New_York) */
  var hrs = $$('table.hours');
  if (hrs.length) {
    var wd = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'long' }).format(new Date());
    hrs.forEach(function (t) { $$('tr[data-day]', t).forEach(function (r) { r.classList.toggle('today', r.getAttribute('data-day') === wd); }); });
  }

  /* map: visible focus ring on the iframe */
  var mf = $('.map iframe');
  if (mf) {
    var mark = function () { mf.classList.toggle('in-focus', d.activeElement === mf); };
    addEventListener('blur', function () { setTimeout(mark, 0); }); addEventListener('focus', mark);
    d.addEventListener('focusin', mark); d.addEventListener('focusout', function () { setTimeout(mark, 0); });
  }

  /* services index: the photo beside the list follows hover and focus */
  var show = $('.svc-show');
  if (show) {
    var imgs = $$('img', show);
    $$('.svc-row a').forEach(function (a) {
      var on = function () {
        var k = a.getAttribute('data-k');
        imgs.forEach(function (im) { im.classList.toggle('on', im.getAttribute('data-k') === k); });
        $$('.svc-row a').forEach(function (x) { if (x === a) x.setAttribute('data-on', ''); else x.removeAttribute('data-on'); });
      };
      a.addEventListener('mouseenter', on); a.addEventListener('focus', on);
    });
  }

  /* gallery: filter chips + viewer */
  $$('[data-gal]').forEach(function (gal) {
    var items = $$('.gal-item', gal), status = $('.gal-status', gal);
    $$('.chip', gal).forEach(function (c) {
      c.addEventListener('click', function () {
        if (c.getAttribute('aria-pressed') === 'true') return;
        $$('.chip', gal).forEach(function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
        var f = c.getAttribute('data-f'), i = 0;
        items.forEach(function (it) {
          var on = it.getAttribute('data-t').split(' ').indexOf(f) > -1;
          it.hidden = !on; it.classList.remove('in');
          if (on) { it.style.setProperty('--i', i++); void it.offsetWidth; it.classList.add('in'); }
        });
        if (status) status.textContent = 'Showing ' + i + ' photos: ' + c.getAttribute('data-label') + '.';
      });
    });
  });
  var viewer = $('#viewer');
  if (viewer) {
    var vImg = null, vH = $('.v-side h2', viewer), vP = $('.v-side p', viewer), vLink = $('.v-link', viewer), vCount = $('.v-count', viewer);
    var list = [], idx = 0, vOpener = null;
    function visible() { return $$('.gal-a').filter(function (a) { var li = a.closest('.gal-item'); return !li.hidden && a.offsetParent !== null; }); }
    function fill(i) {
      idx = (i + list.length) % list.length; var a = list[idx];
      if (!vImg) { vImg = d.createElement('img'); vImg.decoding = 'async'; $('.v-ph', viewer).appendChild(vImg); }
      vImg.removeAttribute('src');
      vImg.width = +a.getAttribute('data-w'); vImg.height = +a.getAttribute('data-h');
      vImg.style.maxWidth = Math.round(+a.getAttribute('data-w') / 1.5) + 'px';
      vImg.src = a.getAttribute('href'); vImg.alt = a.getAttribute('data-alt');
      vH.textContent = a.getAttribute('data-title'); vP.textContent = a.getAttribute('data-cap');
      vLink.href = a.getAttribute('data-svc'); vLink.querySelector('span').textContent = a.getAttribute('data-svc-name');
      vCount.textContent = (idx + 1) + ' of ' + list.length;
    }
    $$('.gal-a').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault(); list = visible(); vOpener = a; fill(list.indexOf(a));
        viewer.showModal(); root.style.overflow = 'hidden'; if (window.bar) bar.sync();
        $('.v-close', viewer).focus({ preventScroll: true });
      });
    });
    function vClose() { viewer.close(); }
    viewer.addEventListener('close', function () { root.style.overflow = ''; if (window.bar) bar.sync(); if (vOpener) vOpener.focus({ preventScroll: true }); });
    $('.v-close', viewer).addEventListener('click', vClose);
    $('.v-prev', viewer).addEventListener('click', function () { fill(idx - 1); });
    $('.v-next', viewer).addEventListener('click', function () { fill(idx + 1); });
    viewer.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); fill(idx - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); fill(idx + 1); }
    });
    viewer.addEventListener('click', function (e) { if (e.target === viewer) vClose(); });
  }

  /* estimate form */
  var form = $('#req-form');
  if (form) {
    var steps = $$('.step', form), stepN = $('#step-n'), next = $('#next'), back = $('#back'), step = 1, last = steps.length;
    var WORK = { upholstery: 'Re-upholstery', antique: 'Antique restoration', repair: 'Furniture repair', cane: 'Cane or rush seat', foam: 'Cushion foam', pillows: 'Custom pillows', unsure: 'Not sure yet' };
    function val(n) { var c = form.querySelector('input[name="' + n + '"]:checked'); return c ? c.value : ''; }
    function show(n, focus) {
      step = n;
      steps.forEach(function (s) { var on = +s.getAttribute('data-step') === n; s.hidden = !on; s.classList.toggle('in', on && focus); });
      stepN.textContent = 'Step ' + n + ' of ' + last;
      back.hidden = n === 1; next.querySelector('span').textContent = n === last ? 'Review my request' : 'Continue';
      if (focus) { var h = $('.step[data-step="' + n + '"] h2', form); if (h) { h.focus({ preventScroll: true }); form.scrollIntoView({ block: 'start', behavior: reduce.matches ? 'auto' : 'smooth' }); } }
    }
    function isPhone(v) { var n = v.replace(/\D/g, ''); if (n.length === 11 && n[0] === '1') n = n.slice(1); return n.length === 10; }
    var checks = {
      'f-desc': function (v) { return v.trim().length > 2; },
      'f-first': function (v) { return v.trim().length > 0; },
      'f-last': function (v) { return v.trim().length > 0; },
      'f-email': function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); },
      'f-phone': isPhone
    };
    function check(id, report) {
      var el = d.getElementById(id), ok = checks[id](el.value), er = d.getElementById(el.getAttribute('data-err'));
      if (report || el.getAttribute('aria-invalid') === 'true') { el.setAttribute('aria-invalid', ok ? 'false' : 'true'); er.hidden = ok; }
      return ok;
    }
    Object.keys(checks).forEach(function (id) {
      var el = d.getElementById(id); if (!el) return;
      el.addEventListener('blur', function () { if (el.value) check(id, true); });
      el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') check(id, false); });
    });
    form.addEventListener('change', function (e) {
      if (e.target.type === 'radio') { var er = d.getElementById(e.target.name + '-err'); if (er) er.hidden = true; }
      if (e.target.type === 'file') {
        var fl = $('#file-list'), names = [].map.call(e.target.files, function (f) { return f.name; });
        fl.textContent = names.length ? (names.length === 1 ? 'Added: ' : names.length + ' photos added: ') + names.join(', ') : '';
      }
    });
    back.addEventListener('click', function () { show(step - 1, true); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var cur = $('.step[data-step="' + step + '"]', form);
      var miss = (cur.getAttribute('data-require') || '').split(/\s+/).filter(function (n) { return n && !val(n); });
      miss.forEach(function (n) { d.getElementById(n + '-err').hidden = false; });
      if (miss.length) { var er = d.getElementById(miss[0] + '-err'); form.querySelector('input[name="' + miss[0] + '"]').focus({ preventScroll: true }); er.scrollIntoView({ block: 'nearest', behavior: reduce.matches ? 'auto' : 'smooth' }); return; }
      var bad = null; $$('input,textarea', cur).forEach(function (f) { if (checks[f.id] && !check(f.id, true) && !bad) bad = f; });
      if (bad) { bad.focus(); return; }
      if (step < last) { show(step + 1, true); return; }
      success();
    });
    function fmtPhone(v) { var dg = v.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, ''); return dg.length === 10 ? '(' + dg.slice(0, 3) + ') ' + dg.slice(3, 6) + '-' + dg.slice(6) : v.trim(); }
    function success() {
      var sum = $('#sum'); sum.textContent = '';
      var files = $('#f-photos').files, fn = files && files.length ? [].map.call(files, function (f) { return f.name; }).join(', ') : 'None added';
      [['For', WORK[val('work')] || ''], ['The piece', $('#f-desc').value.trim()], ['Photos', fn], ['Name', $('#f-first').value.trim() + ' ' + $('#f-last').value.trim()], ['Email', $('#f-email').value.trim()], ['Phone', fmtPhone($('#f-phone').value)]].forEach(function (r) {
        var div = d.createElement('div'), dt = d.createElement('dt'), dd = d.createElement('dd'); dt.textContent = r[0]; dd.textContent = r[1]; div.appendChild(dt); div.appendChild(dd); sum.appendChild(div);
      });
      $('#done-name').textContent = $('#f-first').value.trim();
      $('#form-steps').hidden = true; $('#done').hidden = false;
      $('#done-h').focus({ preventScroll: true }); $('#done').scrollIntoView({ block: 'start', behavior: reduce.matches ? 'auto' : 'smooth' });
    }
    $('#again').addEventListener('click', function () { form.reset(); $('#file-list').textContent = ''; $('#for-chip').hidden = true; $('#done').hidden = true; $('#form-steps').hidden = false; show(1, true); });
    /* prefill from ?work= */
    var m = /[?&]work=([a-z]+)/.exec(location.search), w = m && WORK[m[1]] ? m[1] : null;
    if (w) {
      var r = form.querySelector('input[name="work"][value="' + w + '"]'); if (r) r.checked = true;
      $('#for-label').textContent = 'For: ' + WORK[w]; $('#for-chip').hidden = false; show(2, false);
    } else show(1, false);
    $('#for-clear').addEventListener('click', function () { $$('input[name="work"]', form).forEach(function (x) { x.checked = false; }); $('#for-chip').hidden = true; show(1, true); });
  }
})();
