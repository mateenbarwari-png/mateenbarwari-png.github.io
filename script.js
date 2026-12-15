(function(){
  var nav=document.querySelector('.top'),menu=document.querySelector('.menu'),burger=document.querySelector('.burger');
  function onScroll(){nav.classList.toggle('solid',window.scrollY>40)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  burger.addEventListener('click',function(){var o=menu.classList.toggle('open');nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)});
  menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('open');nav.classList.remove('open');burger.setAttribute('aria-expanded',false)}});
  // fade-in on scroll and active menu item
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){io.observe(el)});
    var links={};document.querySelectorAll('.menu a[href^="#"]').forEach(function(a){links[a.getAttribute('href').slice(1)]=a});
    var map={hotel:'projects',highway:'projects',arches:'projects',rehab:'projects',independent:'projects',skills:'research'};
    var so=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){var id=map[x.target.id]||x.target.id;for(var k in links)links[k].classList.toggle('on',k===id)}})},{rootMargin:'-45% 0px -50% 0px'});
    document.querySelectorAll('main section[id]').forEach(function(s){so.observe(s)});
  } else els.forEach(function(el){el.classList.add('in')});
  // lightbox
  var lb=document.querySelector('.lightbox'),li=lb.querySelector('img'),lc=lb.querySelector('figcaption'),group=[],idx=0,last=null;
  function show(i){idx=(i+group.length)%group.length;var a=group[idx];li.src=a.getAttribute('href');li.alt=a.dataset.cap;lc.textContent=a.dataset.cap}
  document.querySelectorAll('a.lb').forEach(function(a){a.addEventListener('click',function(e){
    e.preventDefault();last=a;var sec=a.closest('section');group=Array.prototype.slice.call(sec.querySelectorAll('a.lb'));
    show(group.indexOf(a));lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.lbx').focus()})});
  function close(){lb.hidden=true;li.src='';document.body.style.overflow='';if(last)last.focus()}
  lb.querySelector('.lbx').onclick=close;lb.querySelector('.lbp').onclick=function(){show(idx-1)};lb.querySelector('.lbn').onclick=function(){show(idx+1)};
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
  var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(idx+(d<0?1:-1));sx=null});
})();
