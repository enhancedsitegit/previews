/* Premium layer study: small helpers only. Content is whole without this file. */
(function(){
  var d=document;
  // Live open-now status from the clinic's hours, in the clinic's own time zone. Updates every minute.
  var data=d.getElementById('hours-data'), spots=d.querySelectorAll('[data-now]');
  if(data && spots.length && window.Intl){
    var H=JSON.parse(data.textContent), names=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    var fmt=function(m){var h=Math.floor(m/60), mm=m%60, ap=h>=12?'pm':'am'; h=h%12||12; return h+(mm?':'+String(mm).padStart(2,'0'):'')+ap};
    var nowIn=function(){var p={}; new Intl.DateTimeFormat('en-US',{timeZone:H.tz,weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'})
      .formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
      return {day:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday), min:(+p.hour%24)*60+(+p.minute)}};
    var slots=function(day){return H.days[String(day)]||[]};
    var status=function(){
      var n=nowIn(), today=slots(n.day), i, s;
      for(i=0;i<today.length;i++){s=today[i];
        if(n.min>=s[0] && n.min<s[1]){
          var later=today[i+1], soon=s[1]-n.min<=30;
          return {k:soon?'is-open is-soon':'is-open', state:soon?'Closing soon':'Open now',
            next:soon?'Closes at '+fmt(s[1]):'Until '+fmt(s[1])+(later?', then '+fmt(later[0])+' to '+fmt(later[1]):''),
            chip:soon?'at '+fmt(s[1]):'until '+fmt(s[1])}}}
      for(i=0;i<today.length;i++){if(n.min<today[i][0]){var back=i>0;
        return {k:'is-closed', state:'Closed now', next:(back?'Back at ':'Opens at ')+fmt(today[i][0]), chip:(back?'back at ':'opens at ')+fmt(today[i][0])}}}
      for(var k=1;k<=7;k++){var dd=(n.day+k)%7, sl=slots(dd); if(sl.length){var when=k===1?'tomorrow':names[dd];
        return {k:'is-closed', state:'Closed now', next:'Opens '+when+' at '+fmt(sl[0][0]), chip:'opens '+when+' at '+fmt(sl[0][0])}}}
      return null};
    var paint=function(){var st=status(); if(!st) return;
      spots.forEach(function(el){el.classList.remove('is-open','is-soon','is-closed'); st.k.split(' ').forEach(function(c){el.classList.add(c)});
        var chip=el.classList.contains('now-chip');
        el.querySelector('.now-state').textContent=st.state+(chip&&st.k!=='is-open'?',':'');
        el.querySelector('.now-next').textContent=chip?st.chip:st.next;
        el.hidden=false})};
    paint(); setInterval(paint,60000);
  }
})();
