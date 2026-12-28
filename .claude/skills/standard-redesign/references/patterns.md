# Behaviour patterns

Tested, accessible behaviour code for the parts of a site that have to *work*: open it when you build one of these parts, not before. It doesn't set the look, and its timings give way to `motion.md`.

- Copy what you need.
- Rename the classes to fit your markup.
- Restyle everything.

The CSS here is only the structure the behaviour depends on: positioning, hiding and transitions. Colours, radii, shadows and type are yours to choose from this business.

Use only what the site needs. Adding a component because it's here is the template trap.

The code is plain ES5-style JS, so there's no build step, and it all runs inside one IIFE at the end of `<body>`.

## Contents
1. Base: tokens, focus, reduced motion
2. Header edge on scroll, services menu
3. Slide-over panel (menu, booking, quote)
4. Phone action bar
5. Filter chips (reviews, gallery, services)
6. Forms: blur validation, step forms, prefill and success
7. Small helpers: phone format, open-now from real hours

---

## 1. Base

```css
:root{
  --out:cubic-bezier(.16,1,.3,1);   /* enter: map to motion.md's --ease-out or --ease-sheet */
  --in:cubic-bezier(.7,0,.84,0);    /* exit: map to motion.md's --ease-in */
  /* the durations below are placeholders: motion.md §2 and §3 set the real curves and durations, and win */
}
html{scroll-padding-top:88px}       /* = sticky header height + a little, so anchors don't hide under it */
:focus-visible{outline:3px solid var(--focus);outline-offset:3px;border-radius:4px}
/* switch --focus to a light colour on EVERY dark surface: the header, dark bands, the closing band,
   the footer, the phone bar and dark panels. Missing the header is the usual slip.
   One way: give each dark surface a class such as .on-dark{--focus:#fff} */

@media (prefers-reduced-motion:reduce){   /* nothing moves; fades and colour changes stay (motion.md, Reduced motion) */
  *,*::before,*::after{animation:none!important;scroll-behavior:auto!important;
    transition-property:opacity,color,background-color,border-color,box-shadow,text-decoration-color!important;transition-duration:.2s!important}
}
```

```js
(function(){
  var d=document, root=d.documentElement; root.classList.add('js');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)');
  /* …components below… */
})();
```

Any entrance animation should only hide its content under `.js`, so the page still reads if the script fails.

---

## 2. Header edge on scroll

The header shows an edge (a border or shadow) only once the page has scrolled. At the top it sits flat on the opening. **The main button isn't in the header while the opening shows it** (each action once per screen, `direction.md` §6): it arrives when the opening's own has scrolled away.

```js
var hdr=d.querySelector('.hdr');
var onScroll=function(){hdr.classList.toggle('is-stuck',scrollY>8)};
addEventListener('scroll',onScroll,{passive:true}); onScroll();
```
```css
.hdr{position:sticky;top:0;z-index:40;border-bottom:1px solid transparent;transition:border-color .2s var(--out),box-shadow .2s var(--out)}
.hdr.is-stuck{border-bottom-color:var(--line)}
/* the header's copy of the main action: its place is kept, so nothing shifts when it arrives */
.hdr .late{visibility:hidden;opacity:0;transition:opacity .2s var(--out),visibility 0s linear .2s}
.hdr.has-action .late{visibility:visible;opacity:1;transition:opacity .2s var(--out)}
```
```js
// #hero-cta wraps the opening's own buttons (on the phone too)
var cta=d.getElementById('hero-cta');
if(cta&&'IntersectionObserver' in window)new IntersectionObserver(function(es){es.forEach(function(e){
  hdr.classList.toggle('has-action',!e.isIntersecting&&e.boundingClientRect.top<0)})}).observe(cta);
else hdr.classList.add('has-action');
```
Inner pages with no buttons in their opening start with `has-action` on.

**Services menu** (desktop): a button that opens a small panel; `pages.md` §3 has what goes in it.

```html
<div class="svc"><button type="button" id="svc-btn" aria-expanded="false" aria-controls="svc-menu">Services</button>
  <div class="svc-menu" id="svc-menu"><a href="…"><b>Name</b><span>One line</span></a> …</div></div>
```
```css
.svc{position:relative}
.svc-menu{position:absolute;top:calc(100% + 10px);left:0;visibility:hidden;opacity:0;transform:translateY(-6px);transition:opacity .15s var(--in),transform .15s var(--in),visibility 0s linear .15s}
.svc.is-open .svc-menu,html:not(.js) .svc:focus-within .svc-menu{visibility:visible;opacity:1;transform:none;transition:opacity .25s var(--out),transform .25s var(--out),visibility 0s}
```
```js
var svc=d.querySelector('.svc'),sb=d.getElementById('svc-btn'),st;
var setSvc=function(on){svc.classList.toggle('is-open',on);sb.setAttribute('aria-expanded',on?'true':'false')};
sb.addEventListener('click',function(){clearTimeout(st);setSvc(!svc.classList.contains('is-open'))});
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  svc.addEventListener('pointerenter',function(){clearTimeout(st);st=setTimeout(function(){setSvc(true)},140)});
  svc.addEventListener('pointerleave',function(){clearTimeout(st);st=setTimeout(function(){setSvc(false)},220)});
}
svc.addEventListener('focusout',function(e){if(!svc.contains(e.relatedTarget))setSvc(false)});
svc.addEventListener('keydown',function(e){if(e.key==='Escape'){setSvc(false);sb.focus()}});
d.addEventListener('click',function(e){if(!svc.contains(e.target))setSvc(false)});
```

---

## 3. Slide-over panel

The panel is built on native `<dialog>`, which gives focus containment and Esc for free. It slides in on enter and out faster on exit (motion.md sets the durations). Esc works at any time.

Focus goes to the panel's heading when it opens and back to the opener when it closes. Links inside that point at an in-page `#id` close the panel first, then scroll.

```html
<button type="button" data-open="menu" aria-haspopup="dialog">Menu</button>

<dialog class="sheet" id="menu" aria-labelledby="menu-h">
  <div class="scrim" data-close></div>
  <div class="panel">
    <div class="p-head">
      <h2 id="menu-h" tabindex="-1">Menu</h2>
      <button type="button" aria-label="Close" data-close><!-- svg x --></button>
    </div>
    <nav class="p-body">
      <a href="#work" data-close>Our work</a>
      …
    </nav>
  </div>
</dialog>
```
```css
dialog.sheet{padding:0;border:0;margin:0;width:100%;height:100%;max-width:none;max-height:none;background:transparent;overflow:clip}
dialog.sheet::backdrop{background:transparent}
.scrim{position:absolute;inset:0;background:rgb(0 0 0/.45);opacity:0;transition:opacity .2s var(--out)}
.panel{position:absolute;top:0;right:0;bottom:0;width:min(460px,100%);display:flex;flex-direction:column;overflow:clip;
       transform:translateX(100%);transition:transform .3s var(--out)}
.p-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain}
.sheet.is-in .scrim{opacity:1}
.sheet.is-in .panel{transform:none}
.sheet.is-out .scrim{opacity:0;transition:opacity .15s var(--in)}
.sheet.is-out .panel{transform:translateX(100%);transition:transform .15s var(--in)}
```
```js
var opener=null;
function openSheet(dlg,from){
  opener=from||d.activeElement; dlg.classList.remove('is-out');
  dlg.showModal(); root.style.overflow='hidden';
  requestAnimationFrame(function(){requestAnimationFrame(function(){dlg.classList.add('is-in')})});
  var h=dlg.querySelector('.p-head h2'); h&&h.focus({preventScroll:true});
  if(window.bar) bar.sync();
}
function closeSheet(dlg,thenFn){
  if(!dlg.open) return;
  dlg.classList.remove('is-in'); dlg.classList.add('is-out');
  setTimeout(function(){
    dlg.close(); dlg.classList.remove('is-out'); root.style.overflow='';
    if(window.bar) bar.sync();
    if(thenFn) thenFn(); else if(opener&&opener.focus) opener.focus({preventScroll:true});
  }, reduce.matches?0:150);
}
d.querySelectorAll('dialog.sheet').forEach(function(dlg){
  dlg.addEventListener('cancel',function(e){e.preventDefault(); closeSheet(dlg)});   // Esc → animated close
  dlg.addEventListener('click',function(e){
    var c=e.target.closest('[data-close]'); if(!c) return;
    var href=c.getAttribute('href');
    if(href&&href.charAt(0)==='#'){
      e.preventDefault();
      closeSheet(dlg,function(){var t=d.querySelector(href); if(!t) return;
        t.scrollIntoView({behavior:reduce.matches?'auto':'smooth'});
        t.setAttribute('tabindex','-1'); t.focus({preventScroll:true});});
    } else closeSheet(dlg);
  });
});
d.querySelectorAll('[data-open]').forEach(function(b){
  // b may be an <a href="mailto:…"> fallback: cancel the link and open the panel instead
  b.addEventListener('click',function(e){e.preventDefault(); openSheet(d.getElementById(b.dataset.open),b)});
});
```

If one panel opens another (for example a menu item that opens the booking panel), close the first and open the second in `thenFn`. That way two dialogs are never stacked.

---

## 4. Phone action bar

On phones only, a bar fixed to the bottom shows the one or two main actions. It appears **only after the opening's own buttons have scrolled away**, because two copies of the same buttons on one screen are noise.

It doesn't repeat what the header carries: give it the other actions (design.md §9). It hides:

- over the closing call-to-action band, which already shows the same actions;
- over the footer;
- while any panel is open.

```html
<div class="bar" id="bar" inert>
  <a class="btn primary" href="tel:+15550100199">Call (555) 010-0199</a>
  <button class="btn" type="button" data-open="book">Book</button>
</div>
```
```css
.bar{position:fixed;left:0;right:0;bottom:0;z-index:45;display:grid;grid-template-columns:1.4fr 1fr;gap:8px;
     padding:10px 12px calc(10px + env(safe-area-inset-bottom));
     transform:translateY(110%);visibility:hidden;transition:transform .2s var(--in),visibility 0s linear .2s}
.bar.on{transform:none;visibility:visible;transition:transform .3s var(--out),visibility 0s}
.bar .btn{min-height:50px}
@media (min-width:760px){.bar{display:none}}
```
If customers come to the business, one of the bar's buttons is Directions, linking to Google Maps (see design.md, "Location and hours"). With three actions (Call, Book, Directions), make Directions a compact icon-and-word button so all three fit at 360px.

Don't add bottom padding to `body` for the bar. The bar hides over the footer, so the end of the page is never covered. Padding on `body` would also show the body's colour as a strip under a dark footer.

The bar's buttons sit on the bar's own background, not on the section behind it. Give the secondary button a style that reads on that background: an outline in the bar's own colour disappears. `scripts/states_template.js` checks their contrast while the bar is showing, because `check.js` sees the page at the top, where the bar is hidden.
```js
var bar=window.bar={el:d.getElementById('bar'),hero:true,close:false,foot:false,sync:function(){
  var open=!!d.querySelector('dialog[open]');
  var on=!this.hero&&!this.close&&!this.foot&&!open;
  this.el.classList.toggle('on',on); this.el.inert=!on;
}};
if('IntersectionObserver' in window){
  // hero: "still visible or not yet reached" both count as showing the hero buttons
  var own=d.getElementById('hero-cta'); if(!own)bar.hero=false;   // docked: no buttons in the opening
  else new IntersectionObserver(function(es){es.forEach(function(e){bar.hero=e.isIntersecting||e.boundingClientRect.top>0}); bar.sync()}).observe(own);
  new IntersectionObserver(function(es){es.forEach(function(e){bar.close=e.isIntersecting}); bar.sync()})
    .observe(d.getElementById('closing'));
  new IntersectionObserver(function(es){es.forEach(function(e){bar.foot=e.isIntersecting}); bar.sync()})
    .observe(d.querySelector('footer'));
}
bar.sync();
```

What the bar contains comes from the ranked contact paths, not from this example. A walk-in shop might show "Directions" and "Call". A clinic might show "Book" and "Call".

---

## 5. Filter chips

Use these only when there are enough items for filtering to help, roughly eight or more, and the categories come from the content: the review themes you counted, or the kinds of work in the photos.

- Chips are toggle buttons with `aria-pressed`.
- The result count is announced through a live region.
- Re-entry uses a short stagger of 30ms per item and stays under about 200ms in total.

```html
<div class="chips" role="group" aria-label="Show reviews about">
  <button type="button" class="chip" data-f="all" aria-pressed="true">All</button>
  <button type="button" class="chip" data-f="gentle" aria-pressed="false">Gentle care</button>
</div>
<p class="sr-only" id="f-status" aria-live="polite"></p>
<div id="f-grid">
  <article class="item" data-t="all gentle">…</article>
</div>
```
```css
.item.in{animation:item .2s var(--out) both;animation-delay:calc(min(var(--i,0),6)*30ms)}
@keyframes item{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
```
```js
var grid=d.getElementById('f-grid'), items=[].slice.call(grid.querySelectorAll('.item')), status=d.getElementById('f-status');
d.querySelectorAll('.chip').forEach(function(c){
  c.addEventListener('click',function(){
    if(c.getAttribute('aria-pressed')==='true') return;
    d.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});
    var f=c.dataset.f, i=0;
    items.forEach(function(it){
      var on=it.dataset.t.split(' ').indexOf(f)>-1;
      it.hidden=!on; it.classList.remove('in');
      if(on){it.style.setProperty('--i',i++); void it.offsetWidth; it.classList.add('in');}
    });
    status.textContent='Showing '+i+': '+c.textContent+'.';
  });
});
```

The pressed chip needs a clear selected state that doesn't rely on colour alone: a fill change and a weight change, or a check mark.

---

## 6. Forms

The rules, whatever the form:

- Every field has a visible `<label>`. A placeholder is only a format hint.
- Ask only what the business needs to reply.
- Use the right `type`, `inputmode` and `autocomplete` on every field: `tel`, `email`, `name` and `street-address`.
- **Validate on blur, and clear the error as soon as it's fixed.** Never validate while someone is still typing their first attempt.
- On submit, show every error and focus the first one.
- Error text says what to do ("Enter a 10-digit phone number"). It never blames ("Invalid input").
- The submit button says what happens ("Send my request", "Ask for a quote").
- Mark optional fields "(optional)" in the label. Validate them only when something has been typed.
- **Preview:** on success, say plainly that nothing was sent.
- **No-JS and launch fallback:** every button that opens a form is a real link underneath, for example `href="mailto:…?subject=Estimate"` or `tel:`, and the script takes it over. If the script fails, people can still get in touch.
  - Wiring the form to deliver at launch isn't part of the preview build. List it in Facts to confirm: "connect the form to a form-to-email service". If it takes photos, that service must accept file uploads.

### Field validation

```html
<div class="field">
  <label for="f-phone">Phone</label>
  <p class="hint" id="h-phone">We only call about this estimate.</p>   <!-- optional -->
  <input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" aria-describedby="h-phone e-phone" data-err="e-phone">
  <p class="err" id="e-phone" hidden>Enter a 10-digit phone number so we can call you back.</p>
</div>
```
```css
.field input[aria-invalid="true"]{border-color:var(--error)}
.err[hidden]{display:none}
```
```js
function isPhone(v){var n=v.replace(/\D/g,''); if(n.length===11&&n[0]==='1') n=n.slice(1); return n.length===10}
function optional(fn){return function(v){return !v.trim()||fn(v)}}   // blank is fine; if typed, it must be valid
var checks={
  'f-name': function(v){return v.trim().length>1},
  'f-email':function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())},
  'f-phone':optional(isPhone)       // use isPhone directly when the phone number is required
};
function check(id,report){
  var el=d.getElementById(id), ok=checks[id](el.value), err=d.getElementById(el.dataset.err);   // data-err, because aria-describedby may also list a hint
  if(report||el.getAttribute('aria-invalid')==='true'){el.setAttribute('aria-invalid',ok?'false':'true'); err.hidden=ok;}
  return ok;
}
Object.keys(checks).forEach(function(id){
  var el=d.getElementById(id); if(!el) return;
  el.addEventListener('blur',function(){if(el.value) check(id,true)});
  el.addEventListener('input',function(){if(el.getAttribute('aria-invalid')==='true') check(id,false)});
});
```

### Step form (only when the business needs several answers)

Use steps when the reply depends on more than contact details, for example "what's wrong → when → where".

- Each step has a heading that receives focus.
- A visible "Step 2 of 3" label. Each new step starts scrolled to the top of the panel.
- For a choice step, put its error message **between the question and the options**, not after them. Otherwise, with many options, the error sits off-screen when it appears.
- A Back button.
- An **urgency callout** that appears on the answers where a phone call would be faster.

```js
var form=d.getElementById('req-form'), steps=form.querySelectorAll('.step'), stepN=d.getElementById('step-n'),
    next=d.getElementById('next'), back=d.getElementById('back'), step=1, last=steps.length;
function val(n){var c=form.querySelector('input[name="'+n+'"]:checked'); return c?c.value:''}
function show(n,focus){
  step=n;
  var body=form.closest('.p-body')||form.closest('.panel'); if(body) body.scrollTop=0;   // new step starts at the top
  steps.forEach(function(s){s.hidden=+s.dataset.step!==n});
  stepN.textContent='Step '+n+' of '+last;
  back.hidden=n===1; next.textContent=n===last?'Send my request':'Continue';
  if(focus){var h=form.querySelector('.step[data-step="'+n+'"] h3'); h&&h.focus({preventScroll:true});}
}
back.addEventListener('click',function(){show(step-1,true)});
form.addEventListener('change',function(e){   // a choice error clears as soon as one is picked
  if(e.target.type==='radio'){var er=d.getElementById(e.target.name+'-err'); if(er) er.hidden=true;}
});
form.addEventListener('submit',function(e){
  e.preventDefault();
  var cur=form.querySelector('.step[data-step="'+step+'"]');
  // data-require lists this step's required choice groups by name: data-require="need" or data-require="species seen"
  var miss=(cur.dataset.require||'').split(/\s+/).filter(function(n){return n&&!val(n)});
  miss.forEach(function(n){d.getElementById(n+'-err').hidden=false});
  if(miss.length){var er=d.getElementById(miss[0]+'-err'); form.querySelector('input[name="'+miss[0]+'"]').focus({preventScroll:true});
    er.scrollIntoView({block:'nearest',behavior:reduce.matches?'auto':'smooth'}); return;}
  // check this step's own fields before moving on, on every step, not only the last
  var bad=null; cur.querySelectorAll('input,textarea,select').forEach(function(f){ if(checks[f.id]&&!check(f.id,true)&&!bad) bad=f; });
  if(bad){bad.focus(); return;}
  if(step<last){show(step+1,true); return;}
  success();
});
```

### Prefill from a service row

Every service, offer or price row can open the form with that choice already made. The person then starts at the next step and sees a removable "For: …" chip.

```html
<a href="mailto:owner@example.com?subject=Replacing%20a%20gate" data-request="gate" data-label="Replacing a gate">Ask about this</a>
```
```js
d.querySelectorAll('[data-request]').forEach(function(b){
  b.addEventListener('click',function(e){
    e.preventDefault();
    form.reset();
    var r=form.querySelector('input[name="need"][value="'+b.dataset.request+'"]'); if(r) r.checked=true;
    d.getElementById('for-label').textContent='For: '+b.dataset.label; d.getElementById('for-chip').hidden=false;
    show(r?2:1,false); openSheet(d.getElementById('request'),b);
  });
});
```

### Success (preview-honest)

```js
function success(){
  var name=d.getElementById('f-name').value.trim().split(/\s+/)[0];
  var ph=fmtPhone(d.getElementById('f-phone').value);
  var p=d.getElementById('done-p'), nb=d.createElement('span'); nb.style.whiteSpace='nowrap'; nb.textContent=ph;
  p.textContent=''; p.append('Thanks, '+name+'. We’ll call you at ',nb,'.');   // the reply promise must match what the business really does
  // optional: a <dl> summary of their answers, built with textContent (never innerHTML with user input)
  d.getElementById('form-steps').hidden=true; d.getElementById('done').hidden=false;
  d.getElementById('done-h').focus({preventScroll:true});
}
```
```html
<div id="done" hidden>
  <h3 id="done-h" tabindex="-1">Request ready</h3>
  <p id="done-p"></p>
  <p class="preview-note">This is a preview of the new site, so nothing was sent. On the live site this goes straight to the owner.</p>
</div>
```

---

## 7. Small helpers

```js
function fmtPhone(v){
  var dg=v.replace(/\D/g,'').replace(/^1(?=\d{10}$)/,'');
  return dg.length===10?'('+dg.slice(0,3)+') '+dg.slice(3,6)+'-'+dg.slice(6):v.trim();
}
```

**Open now, computed from the real hours in the business's time zone.** Use this only for hours the owner has confirmed.
- Hours that come only from the old site are still the business's own fact: show them as published and list them in Facts to confirm (SKILL.md, "Honesty"). Marking today's row is fine.
- Don't turn unconfirmed hours into live claims such as "Open now" or "Closes at 6 today". If the old hours are stale, those are the lines that send someone to a locked door.
- Leave the hours off only when the sources disagree or none give them. Say how to find out instead ("Call ahead for showroom hours"), and list them in Facts to confirm.

```js
var HOURS={1:[9,17],2:[9,17],3:[9,17],4:[9,17],5:[9,17],6:[10,14]};   // 0=Sun … from the facts, never guessed
function openState(tz){
  var p=new Intl.DateTimeFormat('en-US',{timeZone:tz,weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date());
  var g=function(t){return (p.find(function(x){return x.type===t})||{}).value};
  var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')), h=+g('hour')+(+g('minute'))/60, span=HOURS[day];
  return span&&h>=span[0]&&h<span[1]?{open:true,until:span[1]}:{open:false};
}
// var s=openState('America/New_York'); el.textContent = s.open ? 'Open until '+fmtHour(s.until) : 'Closed now';
```

- Render the result into an element that is still useful without JS, for example the plain hours.
- Never write "Open 24/7" or "Same-day" unless the facts say so.

**Phone numbers never break across lines.** Wrap every visible number in `white-space:nowrap`, or put it inside a button that doesn't wrap.
