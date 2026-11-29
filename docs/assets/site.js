// To send every "Book a visit" button to HubSpot, paste the form or meetings link here:
var HUBSPOT_URL = '';
(function(){
  if (HUBSPOT_URL) document.querySelectorAll('[data-cta]').forEach(function(a){ a.href = HUBSPOT_URL; a.target = '_blank'; a.rel = 'noopener'; });
  var rooms = window.ROOMS || [], img = document.getElementById('tourImg');
  document.querySelectorAll('.room').forEach(function(b){
    b.addEventListener('click', function(){
      var i = +b.dataset.i, r = rooms[i];
      document.querySelectorAll('.room').forEach(function(x){ x.classList.remove('on'); x.setAttribute('aria-pressed','false'); });
      b.classList.add('on'); b.setAttribute('aria-pressed','true');
      img.style.opacity = 0;
      setTimeout(function(){ img.src = r.img; img.alt = r.name; img.style.opacity = 1; }, 150);
      document.getElementById('tourCode').textContent = String(i+1).padStart(2,'0') + ' / ' + String(rooms.length).padStart(2,'0');
      document.getElementById('tourName').textContent = r.name;
      document.getElementById('tourDesc').textContent = r.desc;
    });
  });
  rooms.forEach(function(r){ var p = new Image(); p.src = r.img; });
  var rv = document.getElementById('reviews');
  var sw = document.getElementById('swipe'), sf = document.getElementById('swipeFill');
  function sprog(){ if(!sw||!sf) return; sf.style.width = Math.min(100, (sw.scrollLeft + sw.clientWidth) / sw.scrollWidth * 100) + '%'; }
  if (sw) { sw.addEventListener('scroll', sprog, {passive:true}); window.addEventListener('resize', sprog); sprog(); }
  document.querySelectorAll('.swipe-btn').forEach(function(b){ b.addEventListener('click', function(){ sw.scrollBy({left: +b.dataset.dir * 312, behavior: 'smooth'}); }); });
  var fill = document.getElementById('revFill');
  function prog(){ if(!rv||!fill) return; fill.style.width = Math.min(100, (rv.scrollLeft + rv.clientWidth) / rv.scrollWidth * 100) + '%'; }
  if (rv) { rv.addEventListener('scroll', prog, {passive:true}); window.addEventListener('resize', prog); prog(); }
  document.querySelectorAll('.rev-btn:not(.swipe-btn)').forEach(function(b){ b.addEventListener('click', function(){ rv.scrollBy({left: +b.dataset.dir * (rv.clientWidth * 0.8), behavior: 'smooth'}); }); });
  var sticky = document.querySelector('.sticky'), hero = document.querySelector('.hero'), visit = document.getElementById('visit');
  if ('IntersectionObserver' in window && sticky) {
    var seen = {};
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ seen[e.target.id || 'hero'] = e.isIntersecting; });
      sticky.classList.toggle('hide', !!(seen.hero || seen.visit));
    });
    io.observe(hero); io.observe(visit);
  }
})();
