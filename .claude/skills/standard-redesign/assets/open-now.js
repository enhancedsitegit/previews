/* Live open-now status, computed in the business's own time zone from its confirmed hours.
   Use it only when the hours are confirmed (design.md §11). The page is whole without it: every
   [data-now] element starts with the hidden attribute and this script shows it.

   In the page, once, before this script:
     <script type="application/json" id="hours-data">
       {"tz":"America/New_York","days":{"1":[[540,780],[840,1020]],"2":[[540,1020]],"6":[[600,840]]}}
     </script>
   Days: 0 is Sunday … 6 is Saturday; a missing day is closed. Each slot is [open, close] in minutes after
   midnight (9am = 540, 1pm = 780, 5:30pm = 1050). A lunch break is two slots.
   Holiday hours the listing shows (optional): "dates": {"2026-12-24":[[480,780]],"2026-12-25":[]} replaces the
   week's hours on those dates; [] is closed. Add only dates the listing or the business states.

   Hours table (optional): give each day's row data-day="0" … "6" and its hours cell data-hours, with the
   week's hours written in the HTML as usual. A row for several days lists them: data-day="1 2 3 4 5". Today's row gets is-today and aria-current="date"; a row whose
   coming date has holiday hours shows them ("Closed on Dec 25 (holiday)") and goes back after that date.

   Where it shows, as many places as the design needs:
     <div data-now hidden><span class="now-dot" aria-hidden="true"></span><b class="now-state"></b> <span class="now-next"></span></div>
   Full form (default):  "Open now" + "Until 1pm, then 2pm to 5pm" / "Closing soon" + "Closes at 5pm" /
                         "Closed now" + "Back at 2pm", "Opens at 9am", "Opens tomorrow at 9am", "Opens Monday at 9am".
   Short form (data-now="short", for one line): "Open now until 5pm", "Closing soon, at 5pm", "Closed now, opens at 9am".
   The element gets is-open, is-soon (30 minutes or less to closing) or is-closed for styling, and updates every minute.

   In the business's own words (optional): add "say" to the hours data, one sentence per state, and the
   whole sentence goes in .now-state (.now-next is emptied). Placeholders: {close} the closing time, {open}
   the next opening time, {when} "today", "tomorrow", a day name, or
   a day and date when it is a week or more away, {then} ", then 2pm to 5pm" when the
   day has a second slot.
     "say": {"open": "The ovens are on until {close}", "soon": "Last loaves before {close}",
             "closed": "Back {when} at {open}"}
   The default wording is the same on every site this studio builds, so a second site in the portfolio
   gives it away; write the business's own. */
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
