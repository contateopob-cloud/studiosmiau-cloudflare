/* Studios Miau: comportamento comum a todas as páginas (WhatsApp e animações). */
(function(){
'use strict';
var root=document.documentElement;
root.classList.add('js');
var reduz=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* WhatsApp: o número vem do Cloudflare (variável WHATSAPP, rota /api/config).
   Para fixar aqui em vez disso, preencha ex.: '5591999999999'. */
var WHATSAPP='';
function bind(r){
  Array.prototype.forEach.call((r||document).querySelectorAll('a[data-wa]'),function(a){
    var num=a.getAttribute('data-num')||WHATSAPP;
    if(!num) return; // sem número, o botão leva ao fim da página (#contato)
    a.href='https://wa.me/'+num+'?text='+encodeURIComponent(a.getAttribute('data-msg')||'');
    a.target='_blank'; a.rel='noopener';
    if(!a.querySelector('.sr')){var s=document.createElement('span');s.className='sr';s.textContent=' (abre o WhatsApp em nova aba)';a.appendChild(s);}
  });
}
window.MiauWa={bind:bind};
bind(document);
if(location.protocol!=='file:'){
  fetch('/api/config').then(function(r){return r.ok?r.json():null;}).then(function(j){
    if(j&&/^\d{12,13}$/.test(j.whatsapp||'')){WHATSAPP=j.whatsapp;bind(document);}
  }).catch(function(){});
}

/* Reels animado do hero: só toca quando está na tela */
var tela=document.getElementById('tela');
if(tela&&!reduz&&!tela.querySelector('video:not([hidden])')){
  tela.classList.add('anim');
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){es.forEach(function(e){
      Array.prototype.forEach.call(tela.querySelectorAll('.cursor,.prog,.b1,.b2,.b3,.b4'),function(el){el.style.animationPlayState=e.isIntersecting?'running':'paused';});
    });}).observe(tela);
  }
}

/* Contagem dos números (o valor final já está no HTML) */
function contar(el){
  var fim=parseInt(el.getAttribute('data-count'),10),suf=el.getAttribute('data-suf')||'',t0=null,dur=1400;
  if(!(fim>0)||reduz) return;
  function fmt(n){return n.toLocaleString('pt-BR')+suf;}
  function passo(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/dur);k=1-Math.pow(1-k,3);el.textContent=fmt(Math.round(fim*k));if(k<1)requestAnimationFrame(passo);else el.textContent=fmt(fim);}
  el.textContent=fmt(0);requestAnimationFrame(passo);
}

/* Revelar ao rolar. Títulos nunca entram aqui. Se algo falhar, tudo aparece em até 4 s. */
var alvos=document.querySelectorAll('[data-rv],[data-rv-x]');
function mostrar(el){
  if(el.classList.contains('in')) return;
  el.classList.add('in');
  Array.prototype.forEach.call(el.querySelectorAll('[data-count]'),contar);
  if(el.hasAttribute('data-count')) contar(el);
}
if(reduz||!('IntersectionObserver' in window)){Array.prototype.forEach.call(alvos,function(e){e.classList.add('in');});return;}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){mostrar(e.target);io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.12});
Array.prototype.forEach.call(alvos,function(e){io.observe(e);});
setTimeout(function(){Array.prototype.forEach.call(alvos,function(e){e.classList.add('in');});},4000);
})();
