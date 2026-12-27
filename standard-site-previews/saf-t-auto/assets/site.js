(function(){
  var d=document,root=d.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)');
  var $=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};

  /* masthead: a hairline once the page has moved */
  var rail=$('#rail'),onScroll=function(){rail.classList.toggle('is-stuck',scrollY>8)};
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  /* the dock on phones, and the rail's own actions on a desktop: each hides where the page shows the same actions */
  var bar={el:$('#bar'),seen:[],sync:function(){
    var open=!!$('dialog[open]'),near=this.seen.length>0;
    if(this.el){this.el.classList.toggle('on',!near&&!open);this.el.inert=near||open}
    rail.classList.toggle('quiet',near);
  }};
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      var i=bar.seen.indexOf(e.target);
      if(e.isIntersecting&&i<0)bar.seen.push(e.target);
      if(!e.isIntersecting&&i>-1)bar.seen.splice(i,1)});bar.sync()});
    $$('[data-acts]').forEach(function(e){io.observe(e)});
  }
  bar.sync();

  /* the phone menu */
  var opener=null;
  function openSheet(dlg,from){
    opener=from;dlg.classList.remove('is-out');dlg.showModal();root.style.overflow='hidden';
    requestAnimationFrame(function(){requestAnimationFrame(function(){dlg.classList.add('is-in')})});
    var h=$('.p-head h2',dlg);if(h)h.focus({preventScroll:true});bar.sync();
  }
  function closeSheet(dlg){
    if(!dlg.open)return;dlg.classList.remove('is-in');dlg.classList.add('is-out');
    setTimeout(function(){dlg.close();dlg.classList.remove('is-out');root.style.overflow='';bar.sync();if(opener)opener.focus({preventScroll:true})},reduce.matches?0:220);
  }
  $$('dialog.sheet').forEach(function(dlg){
    $$('.p-body li',dlg).forEach(function(l,i){l.style.setProperty('--i',i)});
    dlg.addEventListener('cancel',function(e){e.preventDefault();closeSheet(dlg)});
    dlg.addEventListener('click',function(e){if(e.target.closest('[data-close]'))closeSheet(dlg)});
  });
  $$('[data-open]').forEach(function(b){b.addEventListener('click',function(){openSheet(d.getElementById(b.dataset.open),b)})});

  /* strips you move sideways */
  $$('[data-strip]').forEach(function(nav){
    var s=d.getElementById(nav.dataset.strip),p=$('[data-dir="-1"]',nav),n=$('[data-dir="1"]',nav);
    var sync=function(){p.setAttribute('aria-disabled',s.scrollLeft<8);n.setAttribute('aria-disabled',s.scrollLeft>s.scrollWidth-s.clientWidth-8)};
    var t;s.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(sync,80)},{passive:true});
    [p,n].forEach(function(b){b.addEventListener('click',function(){
      if(b.getAttribute('aria-disabled')==='true')return;
      var w=s.firstElementChild.getBoundingClientRect().width+22,by=Math.max(w,Math.floor(s.clientWidth*.7/w)*w);
      s.scrollBy({left:by*b.dataset.dir,behavior:reduce.matches?'auto':'smooth'})})});
    sync();addEventListener('resize',sync);
  });

  /* read a brake pad */
  var box=$('#reader');
  if(box){
    var input=$('input',box),mm=$('.mm b',box),word=$('.word b',box),what=$('.what',box),cells=$$('.cell',box);
    var SAY={
      green:'Plenty left. The technician measures the pad, marks it green and records it on your inspection.',
      yellow:'Between 4 and 5 mm. Worn, but not worn out. It’s marked on your inspection, so you know it’s coming.',
      red:'3 mm or less. You see the photo, hear what the repair involves and get the estimate. We start when you say yes.'};
    var mark=function(v){return v>5?'green':v>3?'yellow':'red'};
    var set=function(v){
      var m=mark(v);box.dataset.mark=m;box.style.setProperty('--mm',v);mm.textContent=v;
      word.textContent=m.charAt(0).toUpperCase()+m.slice(1);what.textContent=SAY[m];
      input.setAttribute('aria-valuetext',v+(v===1?' millimeter':' millimeters')+' left, '+m);
      cells.forEach(function(c,i){c.classList.toggle('on',i<v)});
    };
    var read=function(){set(12-(+input.value))};
    input.addEventListener('input',read);read();
    /* once, as it first comes into view: a new pad wears down to 3 mm. It stops the moment it is touched. */
    if(root.classList.contains('motion')&&'IntersectionObserver' in window){
      var tm=null,stop=function(){clearInterval(tm);tm=null;box.classList.add('live');done=true},done=false;
      ['pointerdown','keydown','focus'].forEach(function(ev){input.addEventListener(ev,stop)});
      var seen=new IntersectionObserver(function(es){
        if(!es[0].isIntersecting||done)return;seen.disconnect();done=true;
        input.value=0;read();requestAnimationFrame(function(){box.classList.add('live');
          setTimeout(function(){if(!box.classList.contains('live'))return;tm=setInterval(function(){
            if(+input.value>=9){stop();return}input.value=+input.value+1;read()},190)},450)});
      },{threshold:.55});seen.observe(box);
    }else box.classList.add('live');
  }

  /* a map marks its own focus */
  var f=$('.map iframe');
  if(f){var mk=function(){f.classList.toggle('in-focus',d.activeElement===f)};
    addEventListener('blur',function(){setTimeout(mk,0)});addEventListener('focus',mk);
    d.addEventListener('focusin',mk);d.addEventListener('focusout',function(){setTimeout(mk,0)})}
})();

/* the live hours line, in the shop’s own time zone */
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
