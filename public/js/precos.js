/* VITRINE de preços (só exibe). Quem cobra é o servidor: netlify/lib/precos.mjs.
   Ao mudar um valor, mude nos DOIS e também nos cards de index.html e planos.html. */
(function(){
var P={
  termos:'2026-11-rascunho-7',
  periodos:{
    unico:{label:'Pagamento único',meses:1,desc:0,parc:1,taxa:0.045,unico:true},
    mensal:{label:'Mensal',meses:1,desc:0,parc:1,taxa:0.045},
    anual:{label:'12 meses',meses:12,desc:0.15,parc:12,taxa:0.155}
  },
  planos:{
    diagnostico:{nome:'Diagnóstico Intencional',mensal:497,unico:true,onde:'Remoto, todo o Brasil'},
    direcao:{nome:'Direção',mensal:1497,onde:'Remoto, todo o Brasil'},
    posicionamento:{nome:'Posicionamento',mensal:2497,onde:'Remoto, todo o Brasil'},
    assinatura:{nome:'Assinatura',mensal:3497,visita:true,onde:'Presencial em Barcarena e Belém'}
  },
  area:['Barcarena','Belém','Ananindeua','Santa Izabel','Bujaru'],
  servicos:{
    video:{nome:'Edição de vídeo',preco:350,max:20,un:'por Reels de 15 segundos a 1 minuto'},
    carrossel:{nome:'Carrossel personalizado',preco:90,max:20,un:'por carrossel'},
    pacote4:{nome:'Pacote com 4 carrosséis',preco:320,max:1,un:'pacote com 4 (R$ 80 cada)'},
    auditoria:{nome:'Auditoria do perfil',preco:97,max:1,un:'uma auditoria'},
    layout:{nome:'Layout do site',preco:800,max:1,un:'layout completo'},
    musica:{nome:'Música personalizada',preco:800,max:1,un:'uma música'}
  }
};
/* Mesma conta do servidor: Pix = valor à vista; cartão = Pix / (1 - taxa), em centavos. */
P.cotar=function(planoId,perId){
  var pl=P.planos[planoId],pe=P.periodos[perId];if(!pl||!pe||!!pl.unico!==!!pe.unico)return null;
  var pix=Math.round(pl.mensal*(1-pe.desc)*pe.meses*100);
  return {pix:pix,cartao:Math.round(pix/(1-pe.taxa)),parc:pe.parc,meses:pe.meses,recorrente:pe.meses===1&&!pe.unico};
};
P.cotarServico=function(id,qtd){
  var s=P.servicos[id];if(!s)return null;
  var pix=Math.round(s.preco*qtd*100);
  return {pix:pix,cartao:Math.round(pix/(1-0.045)),parc:1,recorrente:false};
};
P.brl=function(c){return (c/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});};
P.brl0=function(c){return 'R$ '+Math.round(c/100).toLocaleString('pt-BR');};
window.PRECOS=P;
})();
