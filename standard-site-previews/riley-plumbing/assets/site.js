(function(){
  var d=document, root=d.documentElement; root.classList.add('js');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)');
  var $=function(s,c){return (c||d).querySelector(s)}, $$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};

  /* header: an edge once the page has moved; the Call button once the opening's own has gone */
  var hdr=$('.hdr'), onScroll=function(){hdr.classList.toggle('is-stuck',scrollY>8)};
  addEventListener('scroll',onScroll,{passive:true}); onScroll();
  var cta=d.getElementById('open-cta');
  if(cta&&'IntersectionObserver' in window) new IntersectionObserver(function(es){es.forEach(function(e){
    hdr.classList.toggle('has-action',!e.isIntersecting&&e.boundingClientRect.top<0)})}).observe(cta);

  /* services menu */
  var sb=d.getElementById('svc-btn'), sp=d.getElementById('svc'), t;
  if(sb){
    var li=sb.parentNode, set=function(on){sb.setAttribute('aria-expanded',on?'true':'false'); sp.classList.toggle('on',on)};
    sb.addEventListener('click',function(){clearTimeout(t); set(sb.getAttribute('aria-expanded')!=='true'||li.dataset.hov==='1'); li.dataset.hov=''});
    li.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){clearTimeout(t); t=setTimeout(function(){if(!sp.classList.contains('on')){set(true); li.dataset.hov='1'; setTimeout(function(){li.dataset.hov=''},400)}},120)}});
    li.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){clearTimeout(t); t=setTimeout(function(){set(false)},220)}});
    li.addEventListener('focusout',function(e){if(!li.contains(e.relatedTarget)) set(false)});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&sp.classList.contains('on')){set(false); if(li.contains(d.activeElement)) sb.focus()}});
    d.addEventListener('click',function(e){if(!li.contains(e.target)) set(false)});
  }

  /* slide-over menu */
  var opener=null;
  function openSheet(dlg,from){
    opener=from||d.activeElement; dlg.classList.remove('is-out'); dlg.showModal(); root.style.overflow='hidden';
    requestAnimationFrame(function(){requestAnimationFrame(function(){dlg.classList.add('is-in')})});
    var h=$('.p-head h2',dlg); if(h) h.focus({preventScroll:true}); bar.sync();
  }
  function closeSheet(dlg,then){
    if(!dlg.open) return; dlg.classList.remove('is-in'); dlg.classList.add('is-out');
    setTimeout(function(){dlg.close(); dlg.classList.remove('is-out'); root.style.overflow=''; bar.sync();
      if(then) then(); else if(opener&&opener.focus) opener.focus({preventScroll:true})},reduce.matches?0:220);
  }
  $$('dialog.sheet').forEach(function(dlg){
    dlg.addEventListener('cancel',function(e){e.preventDefault(); closeSheet(dlg)});
    dlg.addEventListener('click',function(e){
      var c=e.target.closest('[data-close]'); if(!c) return; var href=c.getAttribute('href')||'';
      if(href.charAt(0)==='#'){e.preventDefault(); closeSheet(dlg,function(){var g=$(href); if(!g) return;
        g.scrollIntoView({behavior:reduce.matches?'auto':'smooth'}); g.setAttribute('tabindex','-1'); g.focus({preventScroll:true})})}
      else if(!href) closeSheet(dlg);
    });
  });
  $$('[data-open]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault(); openSheet(d.getElementById(b.dataset.open),b)})});

  /* the dock: there from the start; away over the closing card, the footer and an open menu */
  var bar={el:d.getElementById('bar'),close:false,foot:false,sync:function(){ if(!this.el) return;
    var on=!this.close&&!this.foot&&!$('dialog[open]'); this.el.classList.toggle('on',on); this.el.inert=!on}};
  if(bar.el&&'IntersectionObserver' in window){
    var cl=d.getElementById('closing');
    if(cl) new IntersectionObserver(function(es){es.forEach(function(e){bar.close=e.isIntersecting}); bar.sync()},{rootMargin:'0px 0px -90px 0px'}).observe(cl);
    new IntersectionObserver(function(es){es.forEach(function(e){bar.foot=e.isIntersecting}); bar.sync()}).observe($('footer'));
  }
  bar.sync();

  /* the index: move the pointer, the card opens */
  var desk=d.getElementById('desk');
  if(desk){
    var rail=$('.rail',desk), tabs=$$('[role=tab]',rail), leaves=$$('[data-leaf]',desk), ptr=$('.pointer',rail), wide=matchMedia('(min-width:1000px)'), cur=0;
    rail.hidden=false; desk.classList.add('no-anim');
    leaves.forEach(function(p,i){p.setAttribute('role','tabpanel'); p.setAttribute('aria-labelledby',tabs[i].id); p.tabIndex=0});
    var orient=function(){rail.setAttribute('aria-orientation',wide.matches?'vertical':'horizontal')};
    var pick=function(i,user){
      if(user&&i===cur) return; cur=i;
      tabs.forEach(function(b,k){b.setAttribute('aria-selected',k===i?'true':'false'); b.tabIndex=k===i?0:-1});
      leaves.forEach(function(p,k){p.hidden=k!==i; p.classList.toggle('in',!!user&&k===i)});
      ptr.style.transform=wide.matches?'translateY('+i*100+'%)':'translateX('+i*100+'%)';
    };
    tabs.forEach(function(b,i){b.addEventListener('click',function(){pick(i,true)})});
    rail.addEventListener('keydown',function(e){
      var n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key], i=e.key==='Home'?0:e.key==='End'?tabs.length-1:n?(cur+n+tabs.length)%tabs.length:-1;
      if(i<0) return; e.preventDefault(); pick(i,true); tabs[i].focus();
    });
    wide.addEventListener('change',function(){desk.classList.add('no-anim'); orient(); pick(cur); requestAnimationFrame(function(){requestAnimationFrame(function(){desk.classList.remove('no-anim')})})});
    orient(); pick(0); requestAnimationFrame(function(){requestAnimationFrame(function(){desk.classList.remove('no-anim')})});
  }

  /* request form */
  var form=d.getElementById('req-form'); if(!form) return;
  var steps=$$('.step',form), stepN=d.getElementById('step-n'), next=d.getElementById('next'), back=d.getElementById('back'), chip=d.getElementById('for-chip'), step=1, last=steps.length;
  function isPhone(v){var n=v.replace(/\D/g,''); if(n.length===11&&n[0]==='1') n=n.slice(1); return n.length===10}
  function fmt(v){var g=v.replace(/\D/g,'').replace(/^1(?=\d{10}$)/,''); return g.length===10?'('+g.slice(0,3)+') '+g.slice(3,6)+'-'+g.slice(6):v.trim()}
  function opt(fn){return function(v){return !v.trim()||fn(v)}}
  var checks={'f-name':function(v){return v.trim().length>1},'f-phone':isPhone,'f-addr':function(v){return v.trim().length>4},
    'f-email':opt(function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())})};
  function check(id,report){var el=d.getElementById(id), ok=checks[id](el.value), er=d.getElementById(el.dataset.err);
    if(report||el.getAttribute('aria-invalid')==='true'){el.setAttribute('aria-invalid',ok?'false':'true'); er.hidden=ok} return ok}
  Object.keys(checks).forEach(function(id){var el=d.getElementById(id);
    el.addEventListener('blur',function(){if(el.value) check(id,true)});
    el.addEventListener('input',function(){if(el.getAttribute('aria-invalid')==='true') check(id,false)})});
  function val(n){return $('input[name="'+n+'"]:checked',form)}
  function show(n,move){
    step=n; steps.forEach(function(s){s.hidden=+s.dataset.step!==n; s.classList.toggle('in',!!move&&+s.dataset.step===n)});
    stepN.textContent='Step '+n+' of '+last; back.hidden=n===1; next.textContent=n===last?'Send my request':'Continue';
    var need=val('need'); chip.hidden=n===1||!need; if(need) d.getElementById('for-label').textContent='For: '+need.dataset.label;
    if(move){var card=d.getElementById('request'), top=card.getBoundingClientRect().top; if(top<60) scrollTo({top:scrollY+top-84,behavior:'auto'});
      $('.step[data-step="'+n+'"] h2',form).focus({preventScroll:true})}
  }
  back.addEventListener('click',function(){show(step-1,true)});
  d.getElementById('for-x').addEventListener('click',function(){show(1,true)});
  form.addEventListener('change',function(e){ if(e.target.type!=='radio') return;
    d.getElementById(e.target.name+'-err').hidden=true;
    if(e.target.name==='when') d.getElementById('now').hidden=e.target.value!=='now'});
  form.addEventListener('submit',function(e){
    e.preventDefault(); var s=$('.step[data-step="'+step+'"]',form), n=s.dataset.require;
    if(n&&!val(n)){var er=d.getElementById(n+'-err'); er.hidden=false; $('input[name="'+n+'"]',form).focus({preventScroll:true}); er.scrollIntoView({block:'nearest',behavior:reduce.matches?'auto':'smooth'}); return}
    var bad=null; $$('input,textarea',s).forEach(function(f){if(checks[f.id]&&!check(f.id,true)&&!bad) bad=f}); if(bad){bad.focus(); return}
    if(step<last){show(step+1,true); return}
    var g=function(i){return d.getElementById(i).value.trim()}, p=d.getElementById('done-p'), nb=d.createElement('span'), l=d.getElementById('done-l');
    nb.className='nb'; nb.textContent=fmt(g('f-phone')); p.textContent=''; p.append('Thanks, '+g('f-name').split(/\s+/)[0]+'. We’d call you on ',nb,'. This is what we’d get:');
    l.textContent=''; [['Job',val('need').dataset.label],['How soon',val('when').dataset.label],['Details',g('f-what')],['Where',g('f-addr')],['Email',g('f-email')]].forEach(function(r){
      if(!r[1]) return; var v=d.createElement('div'),a=d.createElement('dt'),b=d.createElement('dd'); a.textContent=r[0]; b.textContent=r[1]; v.append(a,b); l.append(v)});
    d.getElementById('form-steps').hidden=true; d.getElementById('done').hidden=false; var h=d.getElementById('done-h'); h.focus({preventScroll:true}); d.getElementById('request').scrollIntoView({block:'start',behavior:'auto'});
  });
  var w=new URLSearchParams(location.search).get('work'), r=w&&$('input[name="need"][value="'+w.replace(/[^a-z-]/g,'')+'"]',form);
  if(r){r.checked=true; show(2)} else show(1);
})();
