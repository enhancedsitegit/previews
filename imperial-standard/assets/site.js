(function(){
  var d=document, root=d.documentElement;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)');
  var motion=root.classList.contains('motion');

  /* header edge on scroll */
  var hdr=d.querySelector('.hdr');
  function onScroll(){hdr.classList.toggle('is-stuck',scrollY>8)}
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  /* phone action bar: hidden while the hero buttons, closing band or footer are on screen */
  var barEl=d.getElementById('bar'), st={hero:true,close:false,foot:false};
  function sync(){if(!barEl) return; var open=!!d.querySelector('dialog[open]');
    var on=!st.hero&&!st.close&&!st.foot&&!open; barEl.classList.toggle('on',on); barEl.inert=!on}
  function watch(el,k,fn){if(!el){st[k]=false; return} if(!('IntersectionObserver' in window)) return;
    new IntersectionObserver(function(es){es.forEach(function(e){st[k]=fn(e)}); sync()}).observe(el)}
  if(barEl){
    watch(d.getElementById('hero-cta'),'hero',function(e){return e.isIntersecting||e.boundingClientRect.top>0});
    watch(d.getElementById('closing'),'close',function(e){return e.isIntersecting});
    watch(d.querySelector('footer'),'foot',function(e){return e.isIntersecting});
    sync();
  }

  /* phone menu: a slide-over panel */
  var opener=null;
  function openSheet(dlg,from){
    opener=from||d.activeElement; dlg.classList.remove('is-out');
    dlg.showModal(); root.style.overflow='hidden';
    requestAnimationFrame(function(){requestAnimationFrame(function(){dlg.classList.add('is-in')})});
    var h=dlg.querySelector('.p-head h2'); h&&h.focus({preventScroll:true}); sync();
  }
  function closeSheet(dlg){
    if(!dlg.open) return;
    dlg.classList.remove('is-in'); dlg.classList.add('is-out');
    setTimeout(function(){dlg.close(); dlg.classList.remove('is-out'); root.style.overflow=''; sync();
      if(opener&&opener.focus) opener.focus({preventScroll:true})}, reduce.matches?0:220);
  }
  d.querySelectorAll('dialog.sheet').forEach(function(dlg){
    dlg.addEventListener('cancel',function(e){e.preventDefault(); closeSheet(dlg)});
    dlg.addEventListener('click',function(e){var c=e.target.closest('[data-close]'); if(c&&!c.getAttribute('href')) closeSheet(dlg)});
  });
  d.querySelectorAll('[data-open]').forEach(function(b){
    b.addEventListener('click',function(e){e.preventDefault(); openSheet(d.getElementById(b.dataset.open),b)});
  });

  /* services menu in the header */
  var fine=matchMedia('(hover:hover) and (pointer:fine)');
  d.querySelectorAll('.dd').forEach(function(dd){
    var b=dd.querySelector('.nav-b'), t=null;
    function set(o){clearTimeout(t); dd.classList.toggle('open',o); b.setAttribute('aria-expanded',o?'true':'false')}
    b.addEventListener('click',function(){set(!dd.classList.contains('open'))});
    dd.addEventListener('keydown',function(e){if(e.key==='Escape'&&dd.classList.contains('open')){set(false); b.focus()}});
    d.addEventListener('click',function(e){if(!dd.contains(e.target)) set(false)});
    dd.addEventListener('focusout',function(e){if(e.relatedTarget&&!dd.contains(e.relatedTarget)) set(false)});
    dd.addEventListener('mouseenter',function(){if(!fine.matches) return; clearTimeout(t); t=setTimeout(function(){set(true)},120)});
    dd.addEventListener('mouseleave',function(){if(!fine.matches) return; clearTimeout(t); t=setTimeout(function(){set(false)},220)});
  });

  /* the pill sits behind the current page in the nav */
  var nav=d.querySelector('.nav'), ind=nav&&nav.querySelector('.nav-ind');
  function placeInd(){
    var a=nav.querySelector(':scope>[aria-current],.is-cur');
    if(!a||!nav.offsetParent){ind.style.opacity=0; return}
    var x=a.getBoundingClientRect().left-nav.getBoundingClientRect().left;
    ind.style.setProperty('--x',x+'px'); ind.style.setProperty('--w',a.offsetWidth+'px'); ind.style.opacity=1;
    if(!ind.classList.contains('ready')) requestAnimationFrame(function(){requestAnimationFrame(function(){ind.classList.add('ready')})});
  }
  if(ind){nav.classList.add('has-ind'); placeInd(); addEventListener('resize',placeInd,{passive:true}); d.fonts&&d.fonts.ready.then(placeInd)}

  /* before and after: tabs */
  d.querySelectorAll('.ba-tabs').forEach(function(tl){
    var tabs=[].slice.call(tl.querySelectorAll('[role=tab]'));
    var thumb=d.createElement('span'); thumb.className='tab-thumb'; thumb.setAttribute('aria-hidden','true');
    tl.insertBefore(thumb,tl.firstChild); tl.classList.add('has-thumb');
    function placeThumb(){var t=tl.querySelector('[aria-selected="true"]'); if(!t) return;
      thumb.style.setProperty('--x',t.offsetLeft+'px'); thumb.style.setProperty('--w',t.offsetWidth+'px');
      if(!thumb.classList.contains('ready')) requestAnimationFrame(function(){thumb.classList.add('ready')})}
    placeThumb(); addEventListener('resize',placeThumb,{passive:true}); d.fonts&&d.fonts.ready.then(placeThumb);
    function sel(t,focus){
      if(t.getAttribute('aria-selected')==='true'){if(focus) t.focus(); return}
      tabs.forEach(function(x){var on=x===t, p=d.getElementById(x.getAttribute('aria-controls'));
        x.setAttribute('aria-selected',on); x.tabIndex=on?0:-1; p.hidden=!on;
        if(on){p.classList.add('swap'); hint(p.querySelector('.cmp'))}});
      placeThumb(); if(focus) t.focus({preventScroll:true});
      t.scrollIntoView({block:'nearest',inline:'nearest',behavior:motion?'smooth':'auto'});
    }
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){sel(t)});
      t.addEventListener('keydown',function(e){var k=e.key, n=null;
        if(k==='ArrowRight') n=tabs[(i+1)%tabs.length]; else if(k==='ArrowLeft') n=tabs[(i-1+tabs.length)%tabs.length];
        else if(k==='Home') n=tabs[0]; else if(k==='End') n=tabs[tabs.length-1];
        if(n){e.preventDefault(); sel(n,true)}});
    });
  });

  /* compare sliders */
  var touched=false;
  d.querySelectorAll('.cmp').forEach(function(c){var r=c.querySelector('input');
    function set(){c.style.setProperty('--p',r.value+'%')}
    r.addEventListener('input',function(){touched=true; c._stop&&c._stop(); set()});
    r.addEventListener('pointerdown',function(){touched=true; c._stop&&c._stop()}); set()});
  /* one slow nudge shows the slider can be dragged; never again once someone has used one */
  function hint(c){if(!c||!motion||touched) return; var r=c.querySelector('input'), base=+r.value, t0=null, run=true, dur=1400;
    c._stop=function(){run=false};
    function ease(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
    function f(ts){if(!run) return; if(t0===null) t0=ts; var k=Math.min((ts-t0)/dur,1), v=base+12*Math.sin(Math.PI*ease(k));
      c.style.setProperty('--p',v+'%'); if(k<1) requestAnimationFrame(f); else c.style.setProperty('--p',base+'%')}
    setTimeout(function(){requestAnimationFrame(f)},350)}
  if('IntersectionObserver' in window){
    var first=d.querySelector('.ba .case:not([hidden]) .cmp-wrap');
    if(first){var wio=new IntersectionObserver(function(es){if(es[0].isIntersecting){hint(first.querySelector('.cmp')); wio.disconnect()}},{threshold:.5}); wio.observe(first)}
  }

  /* images fade in when they arrive */
  if(motion) d.querySelectorAll('img[loading="lazy"]').forEach(function(img){
    if(img.closest('.cmp')) return; img.classList.add('lz');
    function ld(){img.classList.add('ld')}
    if(img.complete) ld(); else {img.addEventListener('load',ld,{once:true}); img.addEventListener('error',ld,{once:true})}});

  /* estimate form: three short steps, on its own page */
  var form=d.getElementById('est-form'); if(!form) return;
  var card=d.getElementById('f-card'), steps=form.querySelectorAll('.step'), stepN=d.getElementById('step-n'),
      next=d.getElementById('next'), back=d.getElementById('back'), chip=d.getElementById('for-chip'),
      chipLabel=d.getElementById('for-label'), done=d.getElementById('done'), formSteps=d.getElementById('form-steps'),
      step=1, last=steps.length;
  function chosen(){return form.querySelector('input[name="work"]:checked')}
  function show(n,focus){
    step=n;
    steps.forEach(function(s){s.hidden=+s.dataset.step!==n});
    stepN.textContent='Step '+n+' of '+last;
    back.hidden=n===1; next.textContent=n===last?'Send my request':'Continue';
    var c=chosen();
    if(n>1&&c){chipLabel.textContent='For: '+c.dataset.label; chip.hidden=false} else chip.hidden=true;
    if(focus){
      if(card.getBoundingClientRect().top<0) card.scrollIntoView({block:'start',behavior:reduce.matches?'auto':'smooth'});
      var h=form.querySelector('.step[data-step="'+n+'"] h3'); h&&h.focus({preventScroll:true});
    }
  }
  var want=new URLSearchParams(location.search).get('work');
  var pre=want&&form.querySelector('input[name="work"][value="'+want.replace(/[^a-z]/g,'')+'"]');
  if(pre){pre.checked=true; show(2,false)} else show(1,false);

  d.getElementById('for-change').addEventListener('click',function(){show(1,true)});
  back.addEventListener('click',function(){show(step-1,true)});

  function isPhone(v){var n=v.replace(/\D/g,''); if(n.length===11&&n[0]==='1') n=n.slice(1); return n.length===10}
  function optional(fn){return function(v){return !v.trim()||fn(v)}}
  var checks={
    'f-piece':function(v){return v.trim().length>=3},
    'f-name':function(v){return v.trim().length>1},
    'f-email':function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())},
    'f-phone':optional(isPhone)
  };
  function check(id,report){
    var el=d.getElementById(id), ok=checks[id](el.value), err=d.getElementById(el.dataset.err);
    if(report||el.getAttribute('aria-invalid')==='true'){el.setAttribute('aria-invalid',ok?'false':'true'); err.hidden=ok}
    return ok;
  }
  Object.keys(checks).forEach(function(id){var el=d.getElementById(id);
    el.addEventListener('blur',function(){if(el.value) check(id,true)});
    el.addEventListener('input',function(){if(el.getAttribute('aria-invalid')==='true') check(id,false)});
  });
  form.querySelectorAll('input[name="work"]').forEach(function(r){
    r.addEventListener('change',function(){d.getElementById('work-err').hidden=true; r.closest('.step').classList.remove('has-err')});
  });
  var photos=d.getElementById('f-photos'), photoList=d.getElementById('photo-list');
  photos.addEventListener('change',function(){var n=photos.files.length, names=[].map.call(photos.files,function(f){return f.name});
    photoList.textContent=n?(n+(n===1?' photo added: ':' photos added: ')+names.join(', ')):''});

  form.addEventListener('submit',function(e){
    e.preventDefault();
    var cur=form.querySelector('.step[data-step="'+step+'"]'), req=cur.dataset.require;
    if(req&&!chosen()){var er=d.getElementById(req+'-err'); er.hidden=false; cur.classList.add('has-err');
      cur.querySelector('input').focus({preventScroll:true}); er.scrollIntoView({block:'nearest',behavior:reduce.matches?'auto':'smooth'}); return}
    var bad=null;
    cur.querySelectorAll('[data-err]').forEach(function(el){if(checks[el.id]&&!check(el.id,true)&&!bad) bad=el});
    if(bad){bad.focus(); return}
    if(step<last){show(step+1,true); return}
    success();
  });
  function fmtPhone(v){var dg=v.replace(/\D/g,'').replace(/^1(?=\d{10}$)/,'');
    return dg.length===10?'('+dg.slice(0,3)+') '+dg.slice(3,6)+'-'+dg.slice(6):v.trim()}
  function success(){
    var name=d.getElementById('f-name').value.trim().split(/\s+/)[0];
    d.getElementById('done-p').textContent='Thanks, '+name+'. This is what would go to Imperial:';
    var dl=d.getElementById('done-dl'); dl.textContent='';
    var ph=d.getElementById('f-phone').value.trim(), n=photos.files.length;
    var rows=[['Work',chosen().dataset.label],['The piece',d.getElementById('f-piece').value.trim()],
              ['Photos',n?(n+(n===1?' photo':' photos')):'None added'],['Reply to',d.getElementById('f-email').value.trim()]];
    if(ph) rows.push(['Phone',fmtPhone(ph)]);
    rows.forEach(function(r){var dt=d.createElement('dt'), dd=d.createElement('dd'); dt.textContent=r[0]; dd.textContent=r[1];
      if(r[0]==='Phone') dd.style.whiteSpace='nowrap'; dl.append(dt,dd)});
    formSteps.hidden=true; done.hidden=false;
    if(card.getBoundingClientRect().top<0) card.scrollIntoView({block:'start',behavior:reduce.matches?'auto':'smooth'});
    d.getElementById('done-h').focus({preventScroll:true});
  }
  d.getElementById('again').addEventListener('click',function(){
    form.reset(); photoList.textContent='';
    form.querySelectorAll('[aria-invalid]').forEach(function(el){el.removeAttribute('aria-invalid')});
    form.querySelectorAll('.err').forEach(function(el){el.hidden=true});
    done.hidden=true; formSteps.hidden=false; show(1,true);
  });
})();
