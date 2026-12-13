(function(){
  var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var header=$('#header'),menu=$('#menu'),burger=$('#burger'),bar=$('#bar'),ticking=false;
  $('#year').textContent=new Date().getFullYear();

  function setMenu(o){menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu')}
  burger.addEventListener('click',function(){setMenu(!menu.classList.contains('open'))});
  $$('a',menu).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
  document.addEventListener('click',function(e){if(menu.classList.contains('open')&&!menu.contains(e.target)&&!burger.contains(e.target))setMenu(false)});

  function onScroll(){
    var y=window.scrollY,h=document.documentElement.scrollHeight-innerHeight;
    header.classList.toggle('scrolled',y>20);
    bar.style.width=(h>0?y/h*100:0)+'%';
    ticking=false;
  }
  addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
  onScroll();

  var rv=$$('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    rv.forEach(function(el){io.observe(el)});
    var links=$$('a',menu),map={};
    links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
    var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){
      links.forEach(function(l){l.classList.remove('active');l.removeAttribute('aria-current')});
      var a=map[e.target.id];if(a){a.classList.add('active');a.setAttribute('aria-current','page')}}})},{rootMargin:'-45% 0px -50% 0px'});
    $$('main section[id]').forEach(function(s){spy.observe(s)});
  }else rv.forEach(function(el){el.classList.add('in')});

  function setErr(id,m){$('[data-for="'+id+'"]').textContent=m;return !m}
  $('#form').addEventListener('submit',function(e){
    e.preventDefault();
    var n=$('#name').value.trim(),m=$('#email').value.trim(),t=$('#message').value.trim(),ok=true;
    ok=setErr('name',n?'':'Enter your name.')&&ok;
    ok=setErr('email',/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)?'':'Enter a valid email address.')&&ok;
    ok=setErr('message',t?'':'Write a message.')&&ok;
    if(!ok)return;
    location.href='mailto:imfaika57@gmail.com?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(t+'\n\n— '+n+' ('+m+')');
  });
  $$('input,textarea',$('#form')).forEach(function(f){f.addEventListener('input',function(){setErr(f.id,'')})});

  var lb=$('#lightbox'),lbImg=$('#lbImg');
  function closeLb(){lb.hidden=true;lbImg.removeAttribute('src')}
  $$('.cert-img').forEach(function(b){b.addEventListener('click',function(){
    var im=$('img',b);if(!im)return;
    lbImg.src=im.src;lbImg.alt=im.alt;lb.hidden=false;
  })});
  $('#lbClose').addEventListener('click',closeLb);
  lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)closeLb()});
})();

