/* Spring Glen Veterinary Clinic: shared behaviour. Plain ES5-style, no build step. */
(function(){
  var d=document, root=d.documentElement; root.classList.add('js');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)');
  var $=function(s,c){return (c||d).querySelector(s)}, $$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};

  /* header hairline once the page scrolls */
  var hdr=$('.hdr');
  if(hdr){var onScroll=function(){hdr.classList.toggle('is-stuck',scrollY>8)}; addEventListener('scroll',onScroll,{passive:true}); onScroll();}

  /* nav pill: placed behind the current item without moving, slides only when the width changes it */
  var nav=$('.nav'), pill=nav&&$('.nav-pill',nav);
  function placePill(){
    if(!pill) return; var cur=nav.querySelector(':scope > a[aria-current="page"]')||nav.querySelector('.nav-svc[data-current] > button');
    if(!cur||!cur.offsetWidth){pill.classList.remove('is-on'); return;}
    var box=cur.closest('.nav-svc')?cur.closest('.nav-svc'):cur;
    pill.style.width=cur.offsetWidth+'px'; pill.style.transform='translateX('+(box.offsetLeft+(cur===box?0:cur.offsetLeft))+'px)'; pill.classList.add('is-on');
  }
  if(pill){placePill(); requestAnimationFrame(function(){requestAnimationFrame(function(){pill.classList.add('is-ready')})});
    addEventListener('resize',placePill); if(d.fonts&&d.fonts.ready) d.fonts.ready.then(placePill);}

  /* services menu: click / Enter, or hover after a short delay; Esc, outside click and focus leaving close it */
  $$('.nav-svc').forEach(function(w){
    var b=$('button',w), m=$('.svc-menu',w), t=null;
    function set(open){b.setAttribute('aria-expanded',open?'true':'false'); m.classList.toggle('is-open',open);}
    b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});
    if(matchMedia('(hover:hover) and (pointer:fine)').matches){
      w.addEventListener('mouseenter',function(){clearTimeout(t); t=setTimeout(function(){set(true)},120)});
      w.addEventListener('mouseleave',function(){clearTimeout(t); t=setTimeout(function(){set(false)},220)});
    }
    w.addEventListener('keydown',function(e){if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true'){set(false); b.focus();}});
    w.addEventListener('focusout',function(e){if(!w.contains(e.relatedTarget)) set(false)});
    d.addEventListener('click',function(e){if(!w.contains(e.target)) set(false)});
  });

  /* slide-over menu on native <dialog> */
  var opener=null;
  function openSheet(dlg,from){
    opener=from||d.activeElement; dlg.classList.remove('is-out'); dlg.showModal(); root.style.overflow='hidden';
    requestAnimationFrame(function(){requestAnimationFrame(function(){dlg.classList.add('is-in')})});
    var h=$('.p-head h2',dlg); h&&h.focus({preventScroll:true}); if(window.bar) bar.sync();
  }
  function closeSheet(dlg,thenFn){
    if(!dlg.open) return; dlg.classList.remove('is-in'); dlg.classList.add('is-out');
    setTimeout(function(){dlg.close(); dlg.classList.remove('is-out'); root.style.overflow=''; if(window.bar) bar.sync();
      if(thenFn) thenFn(); else if(opener&&opener.focus) opener.focus({preventScroll:true});}, reduce.matches?0:220);
  }
  $$('dialog.sheet').forEach(function(dlg){
    dlg.addEventListener('cancel',function(e){e.preventDefault(); closeSheet(dlg)});
    dlg.addEventListener('click',function(e){
      var c=e.target.closest('[data-close]'); if(!c) return;
      var href=c.getAttribute('href');
      if(href&&href.charAt(0)==='#'){e.preventDefault(); closeSheet(dlg,function(){var t=d.querySelector(href); if(!t) return;
        t.scrollIntoView({behavior:reduce.matches?'auto':'smooth'}); t.setAttribute('tabindex','-1'); t.focus({preventScroll:true});});}
      else if(!href) closeSheet(dlg);
    });
  });
  $$('[data-open]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault(); openSheet(d.getElementById(b.getAttribute('data-open')),b)})});

  /* phone action bar: after the hero buttons scroll away; hidden over the closing band, the footer and open panels */
  var barEl=d.getElementById('bar');
  if(barEl){
    var bar=window.bar={el:barEl,hero:true,close:false,foot:false,sync:function(){
      var on=!this.hero&&!this.close&&!this.foot&&!this.form&&!d.querySelector('dialog[open]');
      this.el.classList.toggle('on',on); this.el.inert=!on; if(on) this.el.removeAttribute('aria-hidden'); else this.el.setAttribute('aria-hidden','true');}};
    if('IntersectionObserver' in window){
      var heroCta=d.getElementById('hero-cta'), closing=d.getElementById('closing'), foot=$('footer');
      if(heroCta) new IntersectionObserver(function(es){es.forEach(function(e){bar.hero=e.isIntersecting||e.boundingClientRect.top>0}); bar.sync()}).observe(heroCta); else bar.hero=false;
      if(closing) new IntersectionObserver(function(es){es.forEach(function(e){bar.close=e.isIntersecting}); bar.sync()}).observe(closing);
      if(foot) new IntersectionObserver(function(es){es.forEach(function(e){bar.foot=e.isIntersecting}); bar.sync()}).observe(foot);
      $$('form').forEach(function(f){new IntersectionObserver(function(es){es.forEach(function(e){bar.form=e.isIntersecting}); bar.sync()}).observe(f)});
    }
    bar.sync();
  }

  /* hours: mark today's row (America/New_York). No "open now": the hours are still to be confirmed. */
  var wd=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());
  $$('.hours tr[data-day="'+wd+'"]').forEach(function(r){r.classList.add('is-today')});

  /* segmented tabs with a sliding thumb */
  $$('[data-tabs]').forEach(function(box){
    var list=$('.tabs',box), tabs=$$('[role="tab"]',box), thumb=$('.tab-thumb',box);
    function place(t){if(!thumb) return; thumb.style.width=t.offsetWidth+'px'; thumb.style.transform='translate('+t.offsetLeft+'px,'+(t.offsetTop-5)+'px)';}
    function select(t,focus){
      if(t.getAttribute('aria-selected')==='true'){if(focus) t.focus(); return;}
      clearTimeout(box._arr); box._arr=setTimeout(function(){t.classList.add('is-arrived')}, list.classList.contains('is-ready')&&!reduce.matches?420:0);
      tabs.forEach(function(x){var on=x===t; x.setAttribute('aria-selected',on?'true':'false'); x.tabIndex=on?0:-1; if(!on) x.classList.remove('is-arrived');
        var p=d.getElementById(x.getAttribute('aria-controls')); p.hidden=!on;
        if(on&&root.classList.contains('motion')){p.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:500,easing:'cubic-bezier(.23,1,.32,1)'});}});
      place(t); if(focus) t.focus();
    }
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){select(t)});
      t.addEventListener('keydown',function(e){var k=e.key, n=null;
        if(k==='ArrowRight'||k==='ArrowDown') n=tabs[(i+1)%tabs.length]; else if(k==='ArrowLeft'||k==='ArrowUp') n=tabs[(i-1+tabs.length)%tabs.length];
        else if(k==='Home') n=tabs[0]; else if(k==='End') n=tabs[tabs.length-1];
        if(n){e.preventDefault(); select(n,true);}});
    });
    var cur=tabs.filter(function(t){return t.getAttribute('aria-selected')==='true'})[0]||tabs[0];
    place(cur); cur.classList.add('is-arrived'); list.classList.add('has-thumb');
    requestAnimationFrame(function(){requestAnimationFrame(function(){list.classList.add('is-ready')})});
    addEventListener('resize',function(){list.classList.remove('is-ready'); place($('[aria-selected="true"]',box)); requestAnimationFrame(function(){list.classList.add('is-ready')})});
    if(d.fonts&&d.fonts.ready) d.fonts.ready.then(function(){place($('[aria-selected="true"]',box))});
  });

  /* lazy images fade in over their placeholder (never the hero) */
  if(root.classList.contains('motion')){
    $$('img[loading="lazy"]').forEach(function(img){
      if(img.complete&&img.naturalWidth) return;
      img.classList.add('fade');
      var done=function(){img.classList.add('fade-in'); img.classList.remove('fade');};
      img.addEventListener('load',done,{once:true}); img.addEventListener('error',done,{once:true});
    });
  }

  /* map iframe focus ring (an iframe never matches :focus-visible) */
  var f=$('.map iframe');
  if(f){var mark=function(){f.classList.toggle('in-focus',d.activeElement===f)};
    addEventListener('blur',function(){setTimeout(mark,0)}); addEventListener('focus',mark);
    d.addEventListener('focusin',mark); d.addEventListener('focusout',function(){setTimeout(mark,0)});}

  /* request form (book page) */
  var form=d.getElementById('req-form');
  if(form){
    var steps=$$('.step',form), stepN=d.getElementById('step-n'), next=d.getElementById('next'), back=d.getElementById('back'), step=1, last=steps.length;
    var chip=d.getElementById('for-chip'), forLabel=d.getElementById('for-label');
    function val(n){var c=form.querySelector('input[name="'+n+'"]:checked'); return c?c.value:''}
    function show(n,focus){
      step=n;
      steps.forEach(function(s){var on=+s.getAttribute('data-step')===n; s.hidden=!on; if(on&&focus){s.classList.remove('is-entering'); void s.offsetWidth; s.classList.add('is-entering');}});
      stepN.textContent='Step '+n+' of '+last; back.hidden=n===1; next.textContent=n===last?'Send my request':'Continue';
      if(focus){var h=$('.step[data-step="'+n+'"] h3',form); h&&h.focus({preventScroll:true});
        var top=form.getBoundingClientRect().top; if(top<0) form.scrollIntoView({block:'start',behavior:reduce.matches?'auto':'smooth'});}
    }
    function isPhone(v){var n=v.replace(/\D/g,''); if(n.length===11&&n[0]==='1') n=n.slice(1); return n.length===10}
    function optional(fn){return function(v){return !v.trim()||fn(v)}}
    var checks={
      'f-name':function(v){return v.trim().length>1},
      'f-phone':isPhone,
      'f-email':optional(function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())}),
      'f-pet':function(v){return v.trim().length>0}
    };
    function check(id,report){
      var el=d.getElementById(id), ok=checks[id](el.value), err=d.getElementById(el.getAttribute('data-err'));
      if(report||el.getAttribute('aria-invalid')==='true'){el.setAttribute('aria-invalid',ok?'false':'true'); err.hidden=ok;}
      return ok;
    }
    Object.keys(checks).forEach(function(id){var el=d.getElementById(id); if(!el) return;
      el.addEventListener('blur',function(){if(el.value) check(id,true)});
      el.addEventListener('input',function(){if(el.getAttribute('aria-invalid')==='true') check(id,false)});});
    form.addEventListener('change',function(e){if(e.target.type==='radio'){var er=d.getElementById(e.target.name+'-err'); if(er) er.hidden=true;}});
    back.addEventListener('click',function(){show(step-1,true)});
    function labelOf(name){var c=form.querySelector('input[name="'+name+'"]:checked'); return c?$('label[for="'+c.id+'"]',form).textContent.trim():''}
    function setChip(){var v=labelOf('visit'); if(v&&step>1){forLabel.textContent='For: '+v; chip.hidden=false;} else chip.hidden=true;}
    d.getElementById('for-change').addEventListener('click',function(){show(1,true); setChip();});
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var cur=$('.step[data-step="'+step+'"]',form);
      var miss=(cur.getAttribute('data-require')||'').split(/\s+/).filter(function(n){return n&&!val(n)});
      miss.forEach(function(n){d.getElementById(n+'-err').hidden=false});
      var bad=[]; $$('input,textarea',cur).forEach(function(f){if(checks[f.id]&&!check(f.id,true)) bad.push(f);});
      miss.forEach(function(n){bad.push(form.querySelector('input[name="'+n+'"]'))});
      if(bad.length){
        bad.sort(function(a,b){return a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1});
        var first=bad[0], er=first.type==='radio'?d.getElementById(first.name+'-err'):d.getElementById(first.getAttribute('data-err'));
        first.focus({preventScroll:true}); (er||first).scrollIntoView({block:'center',behavior:reduce.matches?'auto':'smooth'}); return;}
      if(step<last){show(step+1,true); setChip(); return;}
      success();
    });
    function fmtPhone(v){var g=v.replace(/\D/g,'').replace(/^1(?=\d{10}$)/,''); return g.length===10?'('+g.slice(0,3)+') '+g.slice(3,6)+'-'+g.slice(6):v.trim();}
    function success(){
      var name=d.getElementById('f-name').value.trim().split(/\s+/)[0];
      var p=d.getElementById('done-p'), nb=d.createElement('span'); nb.className='nowrap'; nb.textContent=fmtPhone(d.getElementById('f-phone').value);
      p.textContent=''; p.append('Thanks, '+name+'. Your request is ready for the front desk, with your number ',nb,'.');
      var dl=d.getElementById('done-list'); dl.textContent='';
      [['Visit for',labelOf('visit')],['Pet',d.getElementById('f-pet').value.trim()+(val('species')?' ('+labelOf('species').toLowerCase()+')':'')],['When suits',d.getElementById('f-when').value.trim()||'Any time'],['Email',d.getElementById('f-email').value.trim()||'Not given']]
        .forEach(function(r){var w=d.createElement('div'), dt=d.createElement('dt'), dd=d.createElement('dd'); dt.textContent=r[0]; dd.textContent=r[1]; w.append(dt,dd); dl.append(w);});
      d.getElementById('form-steps').hidden=true; chip.hidden=true; d.getElementById('done').hidden=false;
      d.getElementById('done-h').focus({preventScroll:true});
      var fr=form.getBoundingClientRect(); if(fr.top<0||fr.top>innerHeight*0.6) form.closest('.req').scrollIntoView({block:'start',behavior:reduce.matches?'auto':'smooth'});
    }
    /* ?visit=dental opens the form on its second step with the visit chosen */
    var q=(location.search.match(/[?&]visit=([a-z-]+)/)||[])[1];
    var r=q&&form.querySelector('input[name="visit"][value="'+q+'"]');
    if(r){r.checked=true; show(2,false); setChip();} else show(1,false);
  }
})();
