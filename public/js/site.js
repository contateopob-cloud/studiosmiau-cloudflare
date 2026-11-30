/* Studios Miau: comportamento comum a todas as páginas (WhatsApp, animação sutil). */
(function(){
'use strict';
document.documentElement.classList.add('js');

/* WhatsApp: o número vem do Cloudflare (variável WHATSAPP, rota /api/config).
   Para fixar aqui em vez disso, preencha ex.: '5591999999999'. */
var WHATSAPP='';

function bind(root){
  var as=(root||document).querySelectorAll('a[data-wa]');
  Array.prototype.forEach.call(as,function(a){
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

/* Animação: só nos blocos (nunca nos títulos). Se algo falhar, tudo aparece em até 3 s. */
var els=document.querySelectorAll('.fade');
function showAll(){Array.prototype.forEach.call(els,function(e){e.classList.add('in');});}
if(!('IntersectionObserver' in window)){showAll();return;}
var io=new IntersectionObserver(function(entries){
  entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});
},{rootMargin:'0px 0px -6% 0px',threshold:.05});
Array.prototype.forEach.call(els,function(e){io.observe(e);});
setTimeout(showAll,3000);
})();
