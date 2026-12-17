/* Imperial Premium: shared behaviour. Panels, phone bar and estimate steps come from essential-redesign. */

(function(){
  var d=document, root=d.documentElement; root.classList.add('js');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)');

  /* header edge on scroll */
  var hdr=d.querySelector('.hdr');
  var onScroll=function(){hdr.classList.toggle('is-stuck',scrollY>8)};
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  /* phone action bar */
  var bar=window.bar={el:d.getElementById('bar'),hero:true,close:false,foot:false,sync:function(){
    var open=!!d.querySelector('dialog[open]');
    var on=!this.hero&&!this.close&&!this.foot&&!open;
    this.el.classList.toggle('on',on); this.el.inert=!on;
  }};
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){es.forEach(function(e){bar.hero=e.isIntersecting||e.boundingClientRect.top>0}); bar.sync()}).observe(d.getElementById('hero-cta'));
    new IntersectionObserver(function(es){es.forEach(function(e){bar.close=e.isIntersecting}); bar.sync()}).observe(d.getElementById('closing'));
    new IntersectionObserver(function(es){es.forEach(function(e){bar.foot=e.isIntersecting}); bar.sync()}).observe(d.querySelector('footer'));
  }
  bar.sync();

  /* slide-over panels */
  var opener=null;
  function openSheet(dlg,from){
    opener=from||d.activeElement; dlg.classList.remove('is-out');
    dlg.showModal(); root.style.overflow='hidden';
    requestAnimationFrame(function(){requestAnimationFrame(function(){dlg.classList.add('is-in')})});
    var h=dlg.querySelector('.p-head h2'); h&&h.focus({preventScroll:true});
    bar.sync();
  }
  function closeSheet(dlg,thenFn){
    if(!dlg.open) return;
    dlg.classList.remove('is-in'); dlg.classList.add('is-out');
    setTimeout(function(){
      dlg.close(); dlg.classList.remove('is-out'); root.style.overflow='';
      bar.sync();
      if(thenFn) thenFn(); else if(opener&&opener.focus) opener.focus({preventScroll:true});
    }, reduce.matches?0:150);
  }
  d.querySelectorAll('dialog.sheet').forEach(function(dlg){
    dlg.addEventListener('cancel',function(e){e.preventDefault(); closeSheet(dlg)});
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

  var est=d.getElementById('estimate'), menu=d.getElementById('menu');
  d.querySelectorAll('[data-open]').forEach(function(b){
    b.addEventListener('click',function(e){
      e.preventDefault();
      var dlg=d.getElementById(b.dataset.open);
      if(dlg===est) freshIfDone();
      openSheet(dlg,b);
    });
  });
  /* the menu hands over to the estimate panel: never two panels at once */
  d.querySelectorAll('[data-handoff]').forEach(function(b){
    b.addEventListener('click',function(e){
      e.preventDefault();
      var menuBtn=d.querySelector('.menu-btn');
      closeSheet(menu,function(){freshIfDone(); openSheet(est,menuBtn)});
    });
  });

  /* estimate form: three short steps */
  var form=d.getElementById('est-form'), steps=form.querySelectorAll('.step'), stepN=d.getElementById('step-n'),
      next=d.getElementById('next'), back=d.getElementById('back'), chip=d.getElementById('for-chip'),
      chipLabel=d.getElementById('for-label'), done=d.getElementById('done'), formSteps=d.getElementById('form-steps'),
      body=est.querySelector('.p-body'), step=1, last=steps.length;

  function chosen(){return form.querySelector('input[name="work"]:checked')}
  function show(n,focus){
    step=n; body.scrollTop=0;
    steps.forEach(function(s){s.hidden=+s.dataset.step!==n});
    stepN.textContent='Step '+n+' of '+last;
    back.hidden=n===1; next.textContent=n===last?'Send my request':'Continue';
    var c=chosen();
    if(n>1&&c){chipLabel.textContent='For: '+c.dataset.label; chip.hidden=false;} else chip.hidden=true;
    if(focus){var h=form.querySelector('.step[data-step="'+n+'"] h3'); h&&h.focus({preventScroll:true});}
  }
  function resetForm(){
    form.reset(); d.getElementById('photo-list').textContent='';
    form.querySelectorAll('[aria-invalid]').forEach(function(el){el.removeAttribute('aria-invalid')});
    form.querySelectorAll('.err').forEach(function(el){el.hidden=true});
    form.querySelectorAll('.has-err').forEach(function(el){el.classList.remove('has-err')});
    done.hidden=true; formSteps.hidden=false; show(1,false);
  }
  function freshIfDone(){ if(!done.hidden) resetForm(); }

  d.getElementById('for-change').addEventListener('click',function(){show(1,true)});
  back.addEventListener('click',function(){show(step-1,true)});

  /* service rows open the estimate with that work already chosen */
  d.querySelectorAll('[data-request]').forEach(function(b){
    b.addEventListener('click',function(e){
      e.preventDefault();
      resetForm();
      var r=form.querySelector('input[name="work"][value="'+b.dataset.request+'"]'); if(r) r.checked=true;
      show(r?2:1,false); openSheet(est,b);
    });
  });

  /* fields: checked on blur, error clears as soon as it is fixed */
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
    if(report||el.getAttribute('aria-invalid')==='true'){el.setAttribute('aria-invalid',ok?'false':'true'); err.hidden=ok;}
    return ok;
  }
  Object.keys(checks).forEach(function(id){
    var el=d.getElementById(id);
    el.addEventListener('blur',function(){if(el.value) check(id,true)});
    el.addEventListener('input',function(){if(el.getAttribute('aria-invalid')==='true') check(id,false)});
  });
  form.querySelectorAll('input[name="work"]').forEach(function(r){
    r.addEventListener('change',function(){d.getElementById('work-err').hidden=true; r.closest('.step').classList.remove('has-err')});
  });

  /* echo the chosen photos */
  var photos=d.getElementById('f-photos'), photoList=d.getElementById('photo-list');
  photos.addEventListener('change',function(){
    var n=photos.files.length, names=[].map.call(photos.files,function(f){return f.name});
    photoList.textContent=n?(n+(n===1?' photo added: ':' photos added: ')+names.join(', ')):'';
  });

  form.addEventListener('submit',function(e){
    e.preventDefault();
    var cur=form.querySelector('.step[data-step="'+step+'"]'), req=cur.dataset.require;
    if(req&&!chosen()){
      var er=d.getElementById(req+'-err'); er.hidden=false; cur.classList.add('has-err');
      cur.querySelector('input').focus({preventScroll:true});
      er.scrollIntoView({block:'nearest',behavior:reduce.matches?'auto':'smooth'}); return;
    }
    var bad=null;
    cur.querySelectorAll('[data-err]').forEach(function(el){ if(checks[el.id]&&!check(el.id,true)&&!bad) bad=el; });
    if(bad){bad.focus(); return;}
    if(step<last){show(step+1,true); return;}
    success();
  });

  function fmtPhone(v){
    var dg=v.replace(/\D/g,'').replace(/^1(?=\d{10}$)/,'');
    return dg.length===10?'('+dg.slice(0,3)+') '+dg.slice(3,6)+'-'+dg.slice(6):v.trim();
  }
  function success(){
    var name=d.getElementById('f-name').value.trim().split(/\s+/)[0];
    var p=d.getElementById('done-p'); p.textContent='Thanks, '+name+'. This is what would go to Imperial:';
    var dl=d.getElementById('done-dl'); dl.textContent='';
    var ph=d.getElementById('f-phone').value.trim(), n=photos.files.length;
    var rows=[['Work',chosen().dataset.label],['The piece',d.getElementById('f-piece').value.trim()],
              ['Photos',n?(n+(n===1?' photo':' photos')):'None added'],['Reply to',d.getElementById('f-email').value.trim()]];
    if(ph) rows.push(['Phone',fmtPhone(ph)]);
    rows.forEach(function(r){
      var dt=d.createElement('dt'), dd=d.createElement('dd'); dt.textContent=r[0]; dd.textContent=r[1];
      if(r[0]==='Phone') dd.style.whiteSpace='nowrap';
      dl.append(dt,dd);
    });
    formSteps.hidden=true; done.hidden=false; body.scrollTop=0;
    d.getElementById('done-h').focus({preventScroll:true});
  }
})();


(function(){
  var d=document, reduce=matchMedia('(prefers-reduced-motion: reduce)');
  /* load moment */
  var stage=d.querySelector('.stage');
  [].forEach.call(d.querySelectorAll('.drawing g:not(:first-of-type) path'),function(p){try{p.style.setProperty('--l',Math.ceil(p.getTotalLength())+1)}catch(e){}});
  if(stage) requestAnimationFrame(function(){requestAnimationFrame(function(){stage.classList.add('is-loaded')})});
  /* reveals: never hide what is already in view */
  var rv=[].slice.call(d.querySelectorAll('[data-reveal]'));
  rv.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight*0.95) el.classList.add('in')});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});
    rv.forEach(function(el){if(!el.classList.contains('in')) io.observe(el)});
  } else rv.forEach(function(el){el.classList.add('in')});
  /* current section in the nav */
  var links={}; d.querySelectorAll('.nav a[href^="#"]').forEach(function(a){links[a.getAttribute('href').slice(1)]=a});
  if('IntersectionObserver' in window && Object.keys(links).length){
    var cur=new IntersectionObserver(function(es){es.forEach(function(e){var a=links[e.target.id]; if(!a||!e.isIntersecting) return;
      Object.keys(links).forEach(function(k){links[k].removeAttribute('aria-current')}); a.setAttribute('aria-current','true')})},{rootMargin:'-45% 0px -50% 0px'});
    Object.keys(links).forEach(function(id){var s=d.getElementById(id); s&&cur.observe(s)});
  }
  /* compare sliders */
  function setX(c,v){c.style.setProperty('--x',v+'%')}
  d.querySelectorAll('.cmp').forEach(function(c){
    var img=c.querySelector('img'), r=c.querySelector('input');
    if(img&&img.width) c.style.setProperty('--ar',img.width+'/'+img.height);
    r.addEventListener('input',function(){setX(c,r.value)});
    setX(c,r.value);
  });
  function nudge(c){ if(reduce.matches||c.dataset.nudged) return; c.dataset.nudged=1;
    var r=c.querySelector('input'), t0=null; function f(t){if(!t0)t0=t; var p=Math.min(1,(t-t0)/900), e=1-Math.pow(1-p,3), v=72-22*e; r.value=v; setX(c,v); if(p<1) requestAnimationFrame(f)} requestAnimationFrame(f);}
  if('IntersectionObserver' in window){
    var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!e.target.closest('[hidden]')){nudge(e.target);cio.unobserve(e.target)}})},{threshold:.6});
    d.querySelectorAll('.cmp').forEach(function(c){cio.observe(c)});
  }
  /* the record: entries as tabs, with a view transition */
  var tabs=[].slice.call(d.querySelectorAll('.entries [role=tab]'));
  function sel(t,focus){
    var go=function(){tabs.forEach(function(x){var on=x===t; x.setAttribute('aria-selected',on); x.tabIndex=on?0:-1; d.getElementById(x.getAttribute('aria-controls')).hidden=!on})};
    if(d.startViewTransition&&!reduce.matches){var root=d.documentElement; root.classList.add('vt-record'); var v=d.startViewTransition(go); v.finished.then(function(){root.classList.remove('vt-record')},function(){root.classList.remove('vt-record')})} else go();
    if(focus) t.focus();
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){if(t.getAttribute('aria-selected')!=='true') sel(t)});
    t.addEventListener('keydown',function(e){var k=e.key,n=null;
      if(k==='ArrowRight'||k==='ArrowDown') n=tabs[(i+1)%tabs.length]; else if(k==='ArrowLeft'||k==='ArrowUp') n=tabs[(i-1+tabs.length)%tabs.length]; else if(k==='Home') n=tabs[0]; else if(k==='End') n=tabs[tabs.length-1];
      if(n){e.preventDefault(); sel(n,true)}});
  });
  /* anatomy: explained drawing */
  var anat=d.querySelector('.anat');
  if(anat){
    var btns=[].slice.call(anat.querySelectorAll('.parts button'));
    function pick(b){
      var p=b?b.dataset.for:null;
      anat.classList.toggle('has-focus',!!p);
      anat.querySelectorAll('[data-part]').forEach(function(g){g.classList.toggle('on',g.dataset.part===p)});
      btns.forEach(function(x){var on=x===b; x.setAttribute('aria-expanded',on); x.parentNode.classList.toggle('on',on)});
    }
    var pinned=null;
    btns.forEach(function(b){
      b.setAttribute('aria-expanded','false');
      b.addEventListener('click',function(){pinned=b; pick(b)});
      b.addEventListener('mouseenter',function(){pick(b)});
      b.addEventListener('focus',function(){pinned=b; pick(b)});
    });
    anat.querySelector('.parts').addEventListener('mouseleave',function(){pick(pinned)});
    /* open on the springs, so the drawing reads as explained before anyone touches it */
    var start=anat.querySelector('.parts [data-for=springs]'); if(start){pinned=start; pick(start)}
  }
})();
