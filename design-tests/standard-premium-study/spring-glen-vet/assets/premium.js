/* Premium layer study: small helpers only. Content is whole without this file. */
(function(){
  var d=document;
  // Keep the header glass in step on browsers without scroll-linked animation (site.js already toggles is-stuck).
  // Team row on phones: a gentle hint that it scrolls sideways, once, when it first comes into view.
  var row=d.querySelector('.team-row');
  if(row && d.documentElement.classList.contains('motion') && 'IntersectionObserver' in window){
    var done=false, io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting && !done && row.scrollWidth>row.clientWidth+8){done=true; io.disconnect();
        setTimeout(function(){row.scrollTo({left:70,behavior:'smooth'}); setTimeout(function(){row.scrollTo({left:0,behavior:'smooth'})},700)},400);}
    })},{threshold:.6});
    io.observe(row);
    ['pointerdown','touchstart','wheel'].forEach(function(t){row.addEventListener(t,function(){done=true; io.disconnect()},{passive:true,once:true})});
  }
  // Services sheet: a soft light follows the pointer (fine pointers only).
  var svc=d.querySelector('.p-svc');
  if(svc && matchMedia('(hover:hover) and (pointer:fine)').matches){
    var raf=0; svc.addEventListener('pointermove',function(e){var r=svc.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top;
      if(raf) return; raf=requestAnimationFrame(function(){raf=0; svc.style.setProperty('--mx',x+'px'); svc.style.setProperty('--my',y+'px')})},{passive:true});
  }
})();
