(function(){
var d=document.documentElement;
function sw(el,a,b){if(!el)return;a.split(' ').forEach(function(t){t&&el.classList.remove(t)});b.split(' ').forEach(function(t){t&&el.classList.add(t)})}
/* Cabecera: transparente sobre el hero, blanca al hacer scroll o con el menú abierto */
var h=document.querySelector('header');
if(h){
  var sub=h.querySelector('#submenu-servicios'),mob=h.querySelector('#menu-movil');
  var MAP={'text-white/90':'text-ink','hover:text-white':'hover:text-brand','text-white/75':'text-body','btn-light':'btn-primary','h-[84px]':'h-[72px]','lg:h-[96px]':'','from-black/45':'','to-transparent':'','bg-gradient-to-b':'bg-white/95 shadow-[0_1px_0_rgba(29,48,54,0.08),0_8px_30px_-12px_rgba(29,48,54,0.18)]'};
  var els=[h].concat([].slice.call(h.querySelectorAll('*'))).filter(function(e){return !(sub&&sub.contains(e))&&!(mob&&mob.contains(e))});
  var st=els.map(function(e){
    var T=e.getAttribute('class')||'';
    var S=T.split(/\s+/).map(function(t){
      if(t in MAP)return MAP[t];
      if(t==='text-white')return e.tagName==='BUTTON'?'text-ink':'text-brand';
      if(t==='bg-white'&&e.tagName==='SPAN'&&/h-\[2px\]/.test(T))return 'bg-brand';
      return t}).join(' ');
    return [e,T,S]});
  var open=false,logo=h.querySelectorAll('a[href$="index.html"] > img');
  st=st.filter(function(x){return x[0].tagName!=='IMG'});
  function paint(){var solid=open||scrollY>40;st.forEach(function(x){x[0].setAttribute('class',solid?x[2]:x[1])});if(logo.length===2){sw(logo[0],solid?'opacity-0':'opacity-100',solid?'opacity-100':'opacity-0');sw(logo[1],solid?'opacity-100':'opacity-0',solid?'opacity-0':'opacity-100')}if(open)sw(h,'bg-white/95','bg-white')}
  addEventListener('scroll',paint,{passive:true});paint();
  /* Menú móvil */
  var tg=h.querySelector('[aria-controls="menu-movil"]');
  if(tg&&mob){
    var ic=tg.innerHTML,x='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-6"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
    tg.addEventListener('click',function(){
      open=!open;paint();
      sw(mob,open?'invisible -translate-y-3 opacity-0':'visible translate-y-0 opacity-100',open?'visible translate-y-0 opacity-100':'invisible -translate-y-3 opacity-0');
      mob.inert=!open;mob.setAttribute('aria-hidden',!open);
      [].forEach.call(mob.querySelectorAll(':scope > nav > ul > li'),function(li){sw(li,open?'translate-x-4 opacity-0':'translate-x-0 opacity-100',open?'translate-x-0 opacity-100':'translate-x-4 opacity-0')});
      tg.setAttribute('aria-expanded',open);tg.innerHTML=open?x:ic;document.body.style.overflow=open?'hidden':'';
    });
  }
  /* Desplegable de Servicios */
  if(sub){
    var li=sub.parentElement,chev=li.querySelector('button svg');
    function show(v){sw(sub,v?'invisible translate-y-2 opacity-0':'visible translate-y-0 opacity-100',v?'visible translate-y-0 opacity-100':'invisible translate-y-2 opacity-0');if(chev)chev.classList.toggle('rotate-180',v);var b=li.querySelector('button');b&&b.setAttribute('aria-expanded',v)}
    li.addEventListener('mouseenter',function(){show(true)});li.addEventListener('mouseleave',function(){show(false)});
    var b=li.querySelector('button');b&&b.addEventListener('click',function(){show(sub.classList.contains('invisible'))});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')show(false)});
    var items=[].slice.call(sub.querySelectorAll('ul a')),imgs=[].slice.call(sub.querySelectorAll('img'));
    function act(i){items.forEach(function(a,j){var on=i===j,s=a.children;
      a.classList.toggle('bg-mist',on);
      sw(s[0],on?'scale-y-0':'scale-y-100',on?'scale-y-100':'scale-y-0');
      sw(s[1],on?'border-line bg-white text-brand':'border-brand bg-brand text-white',on?'border-brand bg-brand text-white':'border-line bg-white text-brand');
      sw(s[2]&&s[2].firstElementChild,on?'text-ink':'text-brand',on?'text-brand':'text-ink');
      sw(s[3],on?'-translate-x-2 opacity-0':'translate-x-0 opacity-100',on?'translate-x-0 opacity-100':'-translate-x-2 opacity-0')});
      imgs.forEach(function(m,j){var on=i===j;sw(m,on?'scale-105 opacity-0':'scale-100 opacity-100',on?'scale-100 opacity-100':'scale-105 opacity-0')})}
    items.forEach(function(a,i){a.addEventListener('mouseenter',function(){act(i)});a.addEventListener('focus',function(){act(i)})});
  }
}
/* Animación de aparición */
d.classList.add('reveal-ready');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:0.08});
  [].forEach.call(document.querySelectorAll('[data-reveal]'),function(e){io.observe(e)})}
else d.classList.remove('js');
/* Filtros de proyectos */
var g=document.querySelector('[aria-label="Filtrar proyectos por tipo"]');
if(g){var bs=[].slice.call(g.querySelectorAll('button')),ON='border-brand bg-brand text-white',OFF='border-line bg-white text-ink hover:border-brand hover:text-brand';
  var cards=[].slice.call(document.querySelectorAll('a[href*="proyectos/"]')).filter(function(a){return !a.closest('header,footer,nav')&&/proyectos\/[a-z0-9-]+\/index\.html/.test(a.getAttribute('href'))});
  bs.forEach(function(b){b.addEventListener('click',function(){
    var lab=b.firstChild.textContent.trim();
    bs.forEach(function(o){var on=o===b;sw(o,on?OFF:ON,on?ON:OFF);o.setAttribute('aria-pressed',on)});
    cards.forEach(function(a){var slug=a.getAttribute('href').match(/proyectos\/([a-z0-9-]+)\//)[1];var it=a.closest('li')||a;it.style.display=(lab==='Todos'||window.__CAT[slug]===lab)?'':'none'});
  })});
}
/* Formulario: en esta vista previa no se envía */
[].forEach.call(document.querySelectorAll('form'),function(f){f.addEventListener('submit',function(e){e.preventDefault();
  var n=f.querySelector('.preview-note');if(!n){n=document.createElement('p');n.className='preview-note mt-4 rounded-[3px] border border-line bg-mist px-4 py-3 text-sm text-ink';n.setAttribute('role','status');f.appendChild(n)}
  n.textContent='Esta es una vista previa: el formulario se activará cuando la web esté publicada con el envío de correo configurado.'})});
})();
