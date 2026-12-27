/* Spring Glen Veterinary Clinic: one script for every page. Every page reads whole without it. */
(function () {
  var d = document, root = d.documentElement, reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var each = function (sel, fn) { [].forEach.call(d.querySelectorAll(sel), fn); };

  /* Header: part of the opening; it comes back as a slim bar once the opening's own buttons have gone */
  var hdr = d.querySelector('.hdr'), cta = d.getElementById('hero-cta') || d.querySelector('.sign'), leaving = 0;
  function showBar(on) {
    clearTimeout(leaving);
    if (on) {
      hdr.classList.add('fix'); hdr.classList.remove('out');
      requestAnimationFrame(function () { requestAnimationFrame(function () { hdr.classList.add('in'); }); });
    } else if (hdr.classList.contains('fix')) {
      hdr.classList.remove('in'); hdr.classList.add('out');
      leaving = setTimeout(function () { hdr.classList.remove('fix', 'out'); }, reduce.matches ? 0 : 220);
    }
  }
  if (hdr && cta && 'IntersectionObserver' in window)
    new IntersectionObserver(function (es) { es.forEach(function (e) { showBar(!e.isIntersecting && e.boundingClientRect.top < 0); }); }).observe(cta);

  /* Phone bar */
  var bar = { el: d.getElementById('bar'), hero: true, close: false, foot: false, sync: function () {
    if (!this.el) return;
    var on = !this.hero && !this.close && !this.foot && !d.querySelector('dialog[open]');
    this.el.classList.toggle('on', on); this.el.inert = !on;
  } };
  if ('IntersectionObserver' in window) {
    var own = d.getElementById('hero-cta'), end = d.getElementById('closing'), foot = d.querySelector('footer');
    if (own) new IntersectionObserver(function (es) { es.forEach(function (e) { bar.hero = e.isIntersecting || e.boundingClientRect.top > 0; }); bar.sync(); }).observe(own);
    if (end) new IntersectionObserver(function (es) { es.forEach(function (e) { bar.close = e.isIntersecting; if (hdr) hdr.classList.toggle('hush', e.isIntersecting); }); bar.sync(); }).observe(end);
    if (foot) new IntersectionObserver(function (es) { es.forEach(function (e) { bar.foot = e.isIntersecting; }); bar.sync(); }).observe(foot);
  }

  /* What we do: the panel under the header's button */
  each('.svc', function (box) {
    var b = box.querySelector('button'), t = 0;
    var set = function (on) { box.classList.toggle('is-open', on); b.setAttribute('aria-expanded', on ? 'true' : 'false'); };
    b.addEventListener('click', function () { clearTimeout(t); set(!box.classList.contains('is-open')); });
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
      box.addEventListener('mouseenter', function () { clearTimeout(t); t = setTimeout(function () { set(true); }, 140); });
      box.addEventListener('mouseleave', function () { clearTimeout(t); t = setTimeout(function () { set(false); }, 220); });
    }
    box.addEventListener('focusout', function (e) { if (!box.contains(e.relatedTarget)) set(false); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('is-open')) { set(false); b.focus(); } });
    d.addEventListener('click', function (e) { if (!box.contains(e.target)) set(false); });
  });

  /* Menu */
  var opener = null;
  function openSheet(dlg, from) {
    opener = from; dlg.classList.remove('is-out'); dlg.showModal(); root.style.overflow = 'hidden';
    requestAnimationFrame(function () { requestAnimationFrame(function () { dlg.classList.add('is-in'); }); });
    var h = dlg.querySelector('.p-head h2'); if (h) h.focus({ preventScroll: true });
    bar.sync();
  }
  function closeSheet(dlg, then) {
    if (!dlg.open) return;
    dlg.classList.remove('is-in'); dlg.classList.add('is-out');
    setTimeout(function () {
      dlg.close(); dlg.classList.remove('is-out'); root.style.overflow = ''; bar.sync();
      if (then) then(); else if (opener) opener.focus({ preventScroll: true });
    }, reduce.matches ? 0 : 220);
  }
  each('dialog.sheet', function (dlg) {
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); closeSheet(dlg); });
    dlg.addEventListener('click', function (e) {
      var c = e.target.closest('[data-close]'), a = e.target.closest('a[href*="#"]');
      if (c) return closeSheet(dlg);
      if (a && a.pathname === location.pathname && a.hash) {
        e.preventDefault();
        closeSheet(dlg, function () { var t = d.querySelector(a.hash); if (!t) return;
          t.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' }); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); });
      }
    });
  });
  each('[data-open]', function (b) { b.addEventListener('click', function () { openSheet(d.getElementById(b.dataset.open), b); }); });

  /* Which vaccines would yours get? */
  var vax = d.getElementById('vax');
  if (vax) (function () {
    var seg = vax.querySelector('.seg'), ques = vax.querySelector('.life'), leg = ques.querySelector('legend'), lists = vax.querySelectorAll('.vlist'), kind = 0, ans = { 0: '', 1: '' };
    var ask = ['Does he board, or spend his days around other dogs?', 'Does she go outside?'];
    var blank = 'This one depends on your answer.';
    function slot(moved) {
      var s = lists[kind].querySelector('.slot'), a = ans[kind];
      s.className = 'slot' + (a === 'yes' ? ' yes' : '') + (moved ? ' new' : '');
      s.querySelector('b').textContent = a === 'yes' ? s.dataset.name : a === 'no' ? 'Maybe nothing more' : 'One more?';
      s.querySelector('span').textContent = a === 'yes' ? s.dataset.yes : a === 'no' ? s.dataset.no : blank;
      [].forEach.call(ques.querySelectorAll('.yn button'), function (b) { b.setAttribute('aria-pressed', b.dataset.v === a ? 'true' : 'false'); });
    }
    function pick(k, moved) {
      kind = k; seg.dataset.on = k; leg.textContent = ask[k];
      [].forEach.call(seg.querySelectorAll('button'), function (b, i) { b.setAttribute('aria-pressed', i === k ? 'true' : 'false'); });
      [].forEach.call(lists, function (l, i) { l.hidden = i !== k; l.classList.toggle('new', !!moved && i === k); });
      slot(false);
    }
    [].forEach.call(seg.querySelectorAll('button'), function (b, i) { b.addEventListener('click', function () { if (i !== kind) pick(i, true); }); });
    [].forEach.call(ques.querySelectorAll('.yn button'), function (b) { b.addEventListener('click', function () {
      if (ans[kind] === b.dataset.v) return; ans[kind] = b.dataset.v; slot(false); void vax.offsetWidth; slot(true);
      /* on a phone the answer can sit under the bar: bring it just into view */
      lists[kind].querySelector('.slot').scrollIntoView({ block: 'nearest' }); }); });
    pick(0, false);
  })();

  /* Ask for a visit: three short steps, on the booking page only */
  var form = d.getElementById('ask-form');
  if (form) (function () {
    var steps = form.querySelectorAll('.step'), back = d.getElementById('back'), next = d.getElementById('next'), num = d.getElementById('step-n'), step = 1, last = steps.length;
    var val = function (n) { var c = form.querySelector('input[name="' + n + '"]:checked'); return c ? c.value : ''; };
    var label = function (n) { var c = form.querySelector('input[name="' + n + '"]:checked'); return c ? c.closest('label').textContent.trim() : ''; };
    var txt = function (id) { return d.getElementById(id).value.trim(); };
    var isPhone = function (v) { var n = v.replace(/\D/g, ''); if (n.length === 11 && n[0] === '1') n = n.slice(1); return n.length === 10; };
    var checks = {
      'f-pet': function (v) { return v.trim().length > 0; },
      'f-name': function (v) { return v.trim().length > 1; },
      'f-phone': isPhone,
      'f-email': function (v) { return !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }
    };
    function check(id, report) {
      var el = d.getElementById(id), ok = checks[id](el.value), err = d.getElementById(el.dataset.err);
      if (report || el.getAttribute('aria-invalid') === 'true') { el.setAttribute('aria-invalid', ok ? 'false' : 'true'); err.hidden = ok; }
      return ok;
    }
    /* a message that appears on the way to a button would push the button out from under the press */
    var pressing = false;
    form.addEventListener('pointerdown', function (e) { pressing = !!e.target.closest('button'); }, true);
    d.addEventListener('pointerup', function () { pressing = false; });
    Object.keys(checks).forEach(function (id) {
      var el = d.getElementById(id);
      el.addEventListener('blur', function () { if (el.value && !pressing) check(id, true); });
      el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') check(id, false); });
    });
    function words() {
      var w = val('work');
      d.getElementById('urgent').hidden = w !== 'ill';
      d.getElementById('more-l').firstChild.textContent = w === 'food' ? 'Which food or medicine, or what would you like help with? ' : w === 'ill' ? 'What have you noticed? ' : 'Anything we should know? ';
      var c = d.getElementById('chosen'); c.hidden = !w; c.querySelector('b').textContent = label('work');
    }
    function show(n, focus) {
      step = n;
      [].forEach.call(steps, function (s) { s.hidden = +s.dataset.step !== n; s.classList.toggle('go-in', !!focus && +s.dataset.step === n); });
      num.textContent = 'Step ' + n + ' of ' + last; back.hidden = n === 1; next.textContent = n === last ? 'Send my request' : 'Next';
      if (focus) {
        var h = form.querySelector('.step[data-step="' + n + '"] h3'); h.focus({ preventScroll: true });
        var y = d.getElementById('ask').getBoundingClientRect().top; if (y < 60) scrollTo({ top: scrollY + y - 84, behavior: reduce.matches ? 'auto' : 'smooth' });
      }
    }
    back.addEventListener('click', function () { show(step - 1, true); });
    form.addEventListener('change', function (e) { if (e.target.type === 'radio') { var er = d.getElementById(e.target.name + '-err'); if (er) er.hidden = true; words(); } });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var cur = form.querySelector('.step[data-step="' + step + '"]');
      var miss = (cur.dataset.require || '').split(/\s+/).filter(function (n) { return n && !val(n); });
      miss.forEach(function (n) { d.getElementById(n + '-err').hidden = false; });
      if (miss.length) { form.querySelector('input[name="' + miss[0] + '"]').focus({ preventScroll: true });
        d.getElementById(miss[0] + '-err').scrollIntoView({ block: 'center', behavior: reduce.matches ? 'auto' : 'smooth' }); }
      var bad = null;
      [].forEach.call(cur.querySelectorAll('input,textarea'), function (f) { if (checks[f.id] && !check(f.id, true) && !bad) bad = f; });
      if (bad && !miss.length) bad.focus();
      if (miss.length || bad) return;
      if (step < last) return show(step + 1, true);
      var ph = txt('f-phone').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, ''), days = [].map.call(form.querySelectorAll('input[name=day]:checked'), function (c) { return c.value; });
      var sum = d.getElementById('sum'); sum.textContent = '';
      [['For', label('work')], ['Who', txt('f-pet') + ', a ' + val('pet')], ['Note', txt('f-more')], ['Days', days.join(', ')], ['You', txt('f-name')],
        ['Phone', '(' + ph.slice(0, 3) + ') ' + ph.slice(3, 6) + '-' + ph.slice(6)], ['Email', txt('f-email')]].forEach(function (r) {
        if (!r[1]) return; var w = d.createElement('div'), a = d.createElement('dt'), b = d.createElement('dd'); a.textContent = r[0]; b.textContent = r[1]; w.append(a, b); sum.append(w); });
      d.getElementById('form-steps').hidden = true; d.getElementById('done').hidden = false; d.getElementById('done-h').focus({ preventScroll: true });
      d.getElementById('ask').scrollIntoView({ block: 'start', behavior: reduce.matches ? 'auto' : 'smooth' });
    });
    var pre = new URLSearchParams(location.search).get('work'), r = pre && form.querySelector('input[name="work"][value="' + pre.replace(/[^a-z]/g, '') + '"]');
    if (r) { r.checked = true; show(r.value === 'ill' ? 1 : 2, false); } else show(1, false);
    words();
  })();

  /* An embedded map never shows its own focus ring */
  var f = d.querySelector('.map iframe');
  if (f) { var mark = function () { f.classList.toggle('in-focus', d.activeElement === f); };
    addEventListener('blur', function () { setTimeout(mark, 0); }); addEventListener('focus', mark);
    d.addEventListener('focusin', mark); d.addEventListener('focusout', function () { setTimeout(mark, 0); }); }
})();

/* Live hours, worked out in the clinic's own time zone from its published week */
(function () {
  var d = document, data = d.getElementById('hours-data'), spots = d.querySelectorAll('[data-now]'), rows = d.querySelectorAll('[data-day]');
  if (!data || !(spots.length || rows.length) || !window.Intl) return;
  var H; try { H = JSON.parse(data.textContent); } catch (e) { return; }
  var mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var fmt = function (m) { var h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 && h < 24 ? 'pm' : 'am'; h = h % 12 || 12; return h + (mm ? ':' + String(mm).padStart(2, '0') : '') + ap; };
  var now = function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: H.tz, weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min: (+p.hour % 24) * 60 + (+p.minute), ymd: Date.UTC(+p.year, +p.month - 1, +p.day) };
  };
  // k days after today: that date's holiday hours if given, else the week's hours
  var slots = function (n, k) {
    var key = new Date(n.ymd + k * 864e5).toISOString().slice(0, 10);
    if (H.dates && H.dates[key]) return H.dates[key];
    return (H.days && H.days[String((n.day + k) % 7)]) || [];
  };
  var status = function () {
    var n = now(), today = slots(n, 0), i, s;
    for (i = 0; i < today.length; i++) {
      s = today[i];
      if (n.min >= s[0] && n.min < s[1]) {
        var later = today[i + 1], soon = s[1] - n.min <= 30;
        return { tpl: soon ? 'soon' : 'open', v: { close: fmt(s[1]), then: later ? ', then ' + fmt(later[0]) + ' to ' + fmt(later[1]) : '' },
          k: soon ? 'is-open is-soon' : 'is-open', state: soon ? 'Closing soon' : 'Open now',
          next: soon ? 'Closes at ' + fmt(s[1]) : 'Until ' + fmt(s[1]) + (later ? ', then ' + fmt(later[0]) + ' to ' + fmt(later[1]) : ''),
          short: soon ? 'at ' + fmt(s[1]) : 'until ' + fmt(s[1]) };
      }
    }
    for (i = 0; i < today.length; i++) {
      if (n.min < today[i][0]) {
        var back = i > 0;
        return { tpl: 'closed', v: { open: fmt(today[i][0]), when: 'today' }, k: 'is-closed', state: 'Closed now', next: (back ? 'Back at ' : 'Opens at ') + fmt(today[i][0]), short: (back ? 'back at ' : 'opens at ') + fmt(today[i][0]) };
      }
    }
    for (var k = 1; k <= 28; k++) {   // past a week for a holiday break
      var dd = (n.day + k) % 7, sl = slots(n, k);
      if (sl.length) {
        var on = new Date(n.ymd + k * 864e5), when = k === 1 ? 'tomorrow' : names[dd] + (k > 6 ? ', ' + mon[on.getUTCMonth()] + ' ' + on.getUTCDate() + ',' : '');
        return { tpl: 'closed', v: { open: fmt(sl[0][0]), when: when }, k: 'is-closed', state: 'Closed now', next: 'Opens ' + when + ' at ' + fmt(sl[0][0]), short: 'opens ' + when + ' at ' + fmt(sl[0][0]) };
      }
    }
    return null;
  };
  var table = function (n) {
    rows.forEach(function (r) {
      // one row can stand for several days (data-day="1 2 3 4 5"): the coming holidays among them follow its usual hours
      var ks = r.getAttribute('data-day').trim().split(/\s+/).map(function (d) { return (+d - n.day + 7) % 7; }).sort(function (a, b) { return a - b; }), many = ks.length > 1;
      var day = function (k) { return new Date(n.ymd + k * 864e5); }, hol = function (k) {
        var x = H.dates && H.dates[day(k).toISOString().slice(0, 10)];
        return x && !x.length && !(H.days && H.days[String((n.day + k) % 7)] || []).length ? undefined : x;   // closed on a day that is always closed isn't a holiday
      };
      var cell = r.querySelector('[data-hours]'), today = ks[0] === 0, on = function (k) { return mon[day(k).getUTCMonth()] + ' ' + day(k).getUTCDate(); };
      r.classList.toggle('is-today', today);
      if (today) r.setAttribute('aria-current', 'date'); else r.removeAttribute('aria-current');
      if (!cell) return;
      if (cell.getAttribute('data-week') == null) cell.setAttribute('data-week', cell.textContent);
      // days in a row with the same hours read as one stretch: "Closed Dec 28 to Jan 1 (holiday)"
      var runs = [];
      ks.forEach(function (k) {
        var h = hol(k), last = runs[runs.length - 1]; if (!h) return;
        var t = h.length ? h.map(function (s) { return fmt(s[0]) + ' to ' + fmt(s[1]); }).join(', ') : 'Closed';
        if (last && last.t === t && last.to === k - 1) last.to = k; else runs.push({ t: t, from: k, to: k });
      });
      var note = runs.map(function (u) { return u.t + (u.from === u.to ? ' on ' + on(u.from) : (u.t === 'Closed' ? ' ' : ', ') + on(u.from) + ' to ' + on(u.to)) + ' (holiday)'; }).join('. ');
      cell.textContent = !note ? cell.getAttribute('data-week') : (many ? cell.getAttribute('data-week') + '. ' : '') + note;
    });
  };
  var paint = function () {
    if (rows.length) table(now());
    var st = status(); if (!st) return;
    spots.forEach(function (el) {
      var short = el.getAttribute('data-now') === 'short', a = el.querySelector('.now-state'), b = el.querySelector('.now-next');
      el.classList.remove('is-open', 'is-soon', 'is-closed');
      st.k.split(' ').forEach(function (c) { el.classList.add(c); });
      var own = H.say && H.say[st.tpl];
      if (own) {
        if (a) a.textContent = own.replace(/\{(\w+)\}/g, function (m, k) { return st.v[k] != null ? st.v[k] : ''; });
        if (b) b.textContent = '';
      } else {
        if (a) a.textContent = st.state + (short && b && st.k !== 'is-open' ? ',' : '');
        if (b) b.textContent = short ? st.short : st.next;
      }
      el.hidden = false;
    });
  };
  paint(); setInterval(paint, 60000);
})();
