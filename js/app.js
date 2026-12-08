'use strict';
// ROBRUN HELP: tela Chaves, mapa e Novidades.
// Segurança: innerHTML só recebe textos fixos deste arquivo; dados de fora (news.json) entram só por textContent.
{
const KEY='<svg viewBox="0 0 46 28" aria-hidden="true"><circle cx="13" cy="14" r="9" fill="none" stroke="#fff" stroke-width="5"/><path d="M22 14h21M36 14v8M42 14v6" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>';
const RS='Recanto do Sol e Centro';
const AMB='Recanto do Sol e Centro (as duas são iguais)';
const GRUPOS=[
 {id:'roxa',cls:'',nome:'Chave roxa',rar:'Épico',chaves:[
  ['Chave do Quarto','Loja de Conveniência',1,[['ChaveCovenienciaRoxa.webp','Loja de conveniência do Recanto do Sol'],['ChaveCovenienciaCentroRoxa.webp','Loja de conveniência do centro']],RS,[['Recanto do Sol',245,580],['Centro',976,431]]],
  ['Chave das Farmácias','',1,[['ChaveFarmaciaRoxa.webp','Farmácia do Recanto do Sol'],['ChaveFarmaciaCentroRoxa.webp','Farmácia do centro']],RS,[['Recanto do Sol',342,615],['Centro',855,565]]],
  ['Chave dos Hotéis','',2,[['ChaveHoteisRoxa.webp','Hotéis']],'',[['',263,666],['',332,668]],'Recanto do Sol'],
  ['Chave do Posto de Gasolina','',2,[['ChavePostodeGasolinaRoxa.webp','Posto de gasolina']],'',[['',760,556]],'Centro'],
  ['Chave das Lojas de Armas','Em cada uma das 2 lojas',2,[['ChaveLojaArmasRoxa.webp','Lojas de armas']],'',[['Recanto do Sol',305,626],['Centro',918,747]]],
  ['Chave Mansão','',2,[['ChaveMassoesRoxa.webp','Mansão']],'',[['',310,261]],'Loraine Hills'],
  ['Chave da Loja de Equipamentos','',2,[['ChaveLojaEquipamentosRoxa.webp','Loja de equipamentos do Recanto do Sol'],['ChaveLojadeEquipamentosCentroRoxa.webp','Loja de equipamentos do centro']],RS,[['Recanto do Sol',315,588],['Centro',825,747]]]
 ]},
 {id:'lendaria',cls:'len',nome:'Chave lendária',rar:'Lendário',fonte:true,chaves:[
  ['Cartão do Grand Hotel','Abre o depósito secreto',2,[['ChaveGrandHotelDourada.webp','Cartão do Grand Hotel']],'',[['',287,477]],'Recanto do Sol'],
  ['Cartão da Delegacia','Abre a sala trancada',3,[['ChaveDelegaciaDourada.webp','Cartão da Delegacia']],'',[['',513,647]],'Palmside'],
  ['Cartão da Galeria de Arte','Abre o cofre da galeria',2,[['ChaveGaleriaDourada.webp','Cartão da Galeria de Arte']],'',[['',553,750]],'Palmside'],
  ['Cartão do Chalé','Abre o porão do chalé',2,[['ChaveChalesDourada.webp','Cartão do Chalé']],'',[['',356,211]],'Loraine Hills'],
  ['Chave VIP da Boate','Abre a sala VIP do Strip Club',2,[['ChaveBoateDourada.webp','Chave VIP da Boate']],'',[['',179,667]],'Recanto do Sol'],
  ['Chave do Posto de Gasolina','Abre a sala escondida da direita',2,[['ChavePostoDeGasolinaDourada.webp','Chave lendária do Posto de Gasolina']],'',[['',760,556]],'Centro']
 ]}
];
const DET={
 roxa0:{nome:AMB,hack:1,cam:1,caixas:[[2,'cofres'],[4,'armários'],[2,'armários de escritório']],
  itens:[['Garrafa Diamond Breeze','Incomum'],['Garrafa Black Pirate','Incomum'],['Garrafa Krystal Light','Épico'],['Garrafa Golden Jaguar','Lendário']],top:['Garrafa Golden Jaguar',27700],
  levar:[['Pendrive hacker','para o ponto de hack']]},
 roxa1:{nome:AMB,hack:1,cam:1,caixas:[[2,'cofres'],[4,'armários'],[3,'armários de escritório']],
  itens:[['Analgésicos','Incomum'],['Camisinhas Zipit','Épico'],['Medidor de pressão','Épico'],['Ampola Cosmética','Lendário']],top:['Ampola Cosmética',25216],
  levar:[['Pendrive hacker','para o ponto de hack']]},
 roxa2:{nome:'Hotel do Recanto do Sol',hack:1,cam:2,caixas:[[3,'cofres'],[5,'armários de escritório'],[2,'armários']],
  itens:[['Boneco CollectiToy #2','Incomum'],["Baralho Ace's Dominion",'Incomum'],['Isqueiro RedOlive','Épico'],['Disco de Platina','Lendário']],top:['Disco de Platina',36936],
  levar:[['Pendrive hacker','para o ponto de hack']]},
 roxa3:{nome:'Centro',hack:2,cam:1,caixas:[[4,'cofres'],[4,'armários'],[4,'armários de ferramentas'],[1,'armário de escritório']],
  itens:[['Garrafa Black Pirate','Incomum'],['Som de carro barato','Incomum'],['Volante','Épico'],['Compressor Premium de Carro','Lendário']],top:['Compressor Premium de Carro',29760],
  levar:[['Pendrive hacker','2 pontos de hack']]},
 roxa4:{nome:AMB,hack:1,cam:1,extra:'2 detectores de metal',caixas:[[2,'cofres'],[3,'armários'],[3,'armários de escritório']],
  itens:[['Munição de fuzil','Comum'],['Kit de limpeza de arma','Épico'],['Fuzil RC 5.56 Mk3','Épico'],['Controle de Drone','Lendário']],top:['Controle de Drone',24890],
  levar:[['Pendrive hacker','para o ponto de hack']]},
 roxa5:{nome:'Loraine Hills',hack:0,cam:4,extra:'Tem alarme',caixas:[[1,'cofre'],[3,'armários'],[2,'criados-mudos']],
  itens:[['Perfume FLERS','Incomum'],['Card Bradley Sanderson','Épico'],['Gibi DIGITAL SOUL','Épico'],['Revista OPALINE','Lendário']],top:['Revista OPALINE',0],
  levar:[]},
 roxa6:{nome:AMB,hack:1,cam:1,caixas:[[2,'cofres'],[3,'armários'],[2,'armários de escritório']],
  itens:[['Binóculo','Incomum'],['Fogareiro','Épico'],['Multiferramenta de Colecionador','Lendário']],top:['Multiferramenta de Colecionador',30400],
  levar:[['Pendrive hacker','para o ponto de hack']]},
 lendaria0:{nome:'Grand Hotel · Recanto do Sol',hack:1,cam:5,caixas:[[2,'cofres'],[2,'armários de escritório']],
  itens:[['Colar PENARAI','Lendário'],['Relógio POLEX','Lendário'],['Anel PRIDE','Lendário'],['Brincos AMINA','Lendário']],top:['Anel PRIDE',34876],
  levar:[['Jammer','para levar o carro da exposição'],['Pendrive hacker','para o ponto de hack']]},
 lendaria1:{nome:'Delegacia · Palmside',hack:1,cam:4,caixas:[[3,'cofres'],[13,'armários'],[1,'armário de escritório']],
  itens:[['Dinheiro','Incomum'],['Pó','Épico'],['Fuzil RC 5.56 Mk3','Épico']],top:['Fuzil RC 5.56 Mk3',12800],
  levar:[['Cartão de identidade','abre o arsenal (troca por 20 Evidências)'],['Pendrive hacker','para o ponto de hack']]},
 lendaria2:{nome:'Galeria de Arte · Palmside',hack:1,cam:4,caixas:[[2,'cofres']],
  itens:[['Estátua de Divindade','Épico'],['Estátua do Gato Dourado','Épico'],['Estátua Stone Maiden','Lendário'],['Quadro','Lendário']],top:['Estátua Stone Maiden',27420],
  levar:[['Cortador de vidro','para levar a peça da exposição (troca por 3 Code Tablets)'],['Pendrive hacker','para o ponto de hack']]},
 lendaria3:{nome:'Chalé nº 3 · Loraine Hills',hack:1,cam:2,extra:'Tem alarme',caixas:[[2,'cofres'],[8,'armários'],[1,'armário de ferramentas']],
  itens:[['Perfume FLERS','Incomum'],['Gibi TADASHI','Incomum'],['Pó','Épico'],['Revista VELVET RIOT','Épico']],top:null,
  levar:[['Pendrive hacker','para o ponto de hack']]},
 lendaria4:{nome:'Boate · Recanto do Sol',hack:1,cam:3,extra:'Tem alarme',caixas:[[3,'cofres'],[4,'cômodas'],[2,'armários'],[1,'armário de escritório']],
  itens:[['Dinheiro','Incomum'],['Baralho Mystic Card Chronicles','Épico'],['Camisinhas LUX','Épico'],['Garrafa Golden Jaguar','Lendário']],top:['Garrafa Golden Jaguar',27700],
  levar:[['Pendrive hacker','para o ponto de hack']]},
};
DET.lendaria5=DET.roxa3;

const MAX=3,MW=1103,MH=920,COR={roxa:'#7B3FD1',lendaria:'#C9971C'};
const RARCOR={Comum:'#8A8794',Incomum:'#3E9B4F','Épico':'#7B3FD1','Lendário':'#C9971C'};
const PIN='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5a4.5 4.5 0 0 0-4.5 4.5c0 3.4 4.5 8.5 4.5 8.5s4.5-5.1 4.5-8.5A4.5 4.5 0 0 0 8 1.5z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="8" cy="6" r="1.6" fill="currentColor"/></svg>';
const SETA='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* Traduções: a chave é o texto em português */
const EN={
 'Chaves':'Keys','Quantas mini-imperatrizes você precisa para cada chave.':'How many Mini Drills you need for each key.',
 'Observações':'Notes','Como conseguir as chaves':'How to get the keys','Onde arrumar a mini-imperatriz':'Where to get the Mini Drill',
 'Onde fica':'Location','Esc ou clique fora para fechar':'Esc or click outside to close','Esc para fechar':'Esc to close','O que levar':'What to bring',
 'Dados de guias da comunidade (wikily.gg e MetaForge). Ainda não conferidos no jogo.':'Data from community guides (wikily.gg and MetaForge). Not yet checked in game.',
 'Modo escuro':'Dark mode','Modo claro':'Light mode',
 'Chave roxa':'Purple key','Chave lendária':'Legendary key','Épico':'Epic','Lendário':'Legendary','Comum':'Common','Incomum':'Uncommon',
 'chaves':'keys','Chave':'Key','Mini-imp.':'Mini Drills','Mapa':'Map','Ver no mapa':'Show on map','Detalhes':'Details','Ver detalhes':'See details',
 'Recanto do Sol':'Sunny Beach','Centro':'Downtown',' e ':' and ','lugares no mapa':'places on the map',
 'Recanto do Sol e Centro':'Sunny Beach and Downtown','Recanto do Sol e Centro (as duas são iguais)':'Sunny Beach and Downtown (both are the same)',
 'Chave do Quarto':'Room Key','Loja de Conveniência':'Convenience Store','Chave das Farmácias':'Pharmacy Key','Chave dos Hotéis':'Hotel Key',
 'Chave do Posto de Gasolina':'Gas Station Key','Chave das Lojas de Armas':'Gun Shop Key','Em cada uma das 2 lojas':'In each of the 2 shops',
 'Chave Mansão':'Mansion Key','Chave da Loja de Equipamentos':'Equipment Store Key',
 'Cartão do Grand Hotel':'Grand Hotel Keycard','Abre o depósito secreto':'Opens the secret warehouse','Cartão da Delegacia':'Police Station Keycard',
 'Abre a sala trancada':'Opens the locked room','Cartão da Galeria de Arte':'Art Gallery Keycard','Abre o cofre da galeria':'Opens the gallery vault',
 'Cartão do Chalé':'Cottage Keycard','Abre o porão do chalé':'Opens the cottage basement','Chave VIP da Boate':'Strip Club VIP Key',
 'Abre a sala VIP do Strip Club':'Opens the Strip Club VIP room','Abre a sala escondida da direita':'Opens the right hidden room',
 'Hotel do Recanto do Sol':'Sunny Beach hotel','Grand Hotel · Recanto do Sol':'Grand Hotel · Sunny Beach','Delegacia · Palmside':'Police Station · Palmside',
 'Galeria de Arte · Palmside':'Art Gallery · Palmside','Chalé nº 3 · Loraine Hills':'Cottage No. 3 · Loraine Hills','Boate · Recanto do Sol':'Strip Club · Sunny Beach',
 'Pontos de hack':'Hack points','Nenhum':'None','Item mais caro que pode aparecer':'Most valuable item that can spawn','Itens que podem aparecer':'Items that can spawn',
 'para furar os cofres da chave':'to drill the safes','Pendrive hacker':'USB hacking tool','para o ponto de hack':'for the hack point','2 pontos de hack':'2 hack points',
 'para levar o carro da exposição':'to steal the exhibition car','Cartão de identidade':'ID Card','abre o arsenal (troca por 20 Evidências)':'opens the armory (barter for 20 Evidence)',
 'Cortador de vidro':'Glass Cutter','para levar a peça da exposição (troca por 3 Code Tablets)':'to steal the exhibit (barter for 3 Code Tablets)',
 'Garrafa Diamond Breeze':'Diamond Breeze Bottle','Garrafa Black Pirate':'Black Pirate Bottle','Garrafa Krystal Light':'Krystal Light Bottle','Garrafa Golden Jaguar':'Golden Jaguar Bottle',
 'Analgésicos':'Painkillers','Camisinhas Zipit':'Zipit Condoms','Medidor de pressão':'Blood Pressure Monitor','Ampola Cosmética':'Cosmetic Ampule',
 'Boneco CollectiToy #2':'CollectiToy #2 Figure',"Baralho Ace's Dominion":"Ace's Dominion Deck",'Isqueiro RedOlive':'RedOlive Lighter','Disco de Platina':'Platinum Disc',
 'Som de carro barato':'Cheap Car Stereo','Volante':'Steering Wheel','Compressor Premium de Carro':'Premium Car Compressor',
 'Munição de fuzil':'Assault Rifle Ammo','Kit de limpeza de arma':'Professional Gun Cleaning Kit','Fuzil RC 5.56 Mk3':'RC 5.56 Mk3','Controle de Drone':'Drone Controller',
 'Perfume FLERS':'FLERS Perfume','Card Bradley Sanderson':'Bradley Sanderson Card','Gibi DIGITAL SOUL':'DIGITAL SOUL Comic Book','Revista OPALINE':'OPALINE Magazine',
 'Binóculo':'Binoculars','Fogareiro':'Field Stove','Multiferramenta de Colecionador':'Collectible Multitool',
 'Colar PENARAI':'PENARAI Necklace','Relógio POLEX':'POLEX Watch','Anel PRIDE':'PRIDE Ring','Brincos AMINA':'AMINA Earrings',
 'Dinheiro':'Cash','Pó':'Powder','Estátua de Divindade':'Deity Statue','Estátua do Gato Dourado':'Golden Cat Statue','Estátua Stone Maiden':'Stone Maiden Statue','Quadro':'Painting',
 'Gibi TADASHI':'TADASHI Comic Book','Revista VELVET RIOT':'VELVET RIOT Magazine','Baralho Mystic Card Chronicles':'Mystic Card Chronicles Deck','Camisinhas LUX':'LUX Condoms'
};
const HTML={
 pt:{obs1:'As chaves caem <b>aleatoriamente</b> em cofres, armários e caixas pelo mapa. Nenhum vendedor vende chave, então o jeito é saquear e torcer. Ninguém publicou a chance de cada chave cair.',
  obs2:'Primeiro você pesquisa a <b>mini-imperatriz (Mini Drill)</b> com o Lenny, por <b>$100.000</b>. Depois ela fica à venda no <b>Trade Laptop nível II</b>, por cerca de <b>$18.000</b> cada.',
  foot:'Números das chaves lendárias tirados de guias da comunidade (<a href="https://metaforge.app/rob-run" target="_blank" rel="noopener noreferrer">MetaForge</a>), ainda não conferidos no jogo.'},
 en:{obs1:'Keys drop <b>randomly</b> from safes, cabinets and boxes around the map. No seller sells keys, so you have to loot and hope. Nobody has published the drop chance of each key.',
  obs2:'First you research the <b>Mini Drill</b> with Lenny for <b>$100,000</b>. After that it is sold at the <b>Trade Laptop tier II</b> for about <b>$18,000</b> each.',
  foot:'Legendary key numbers taken from community guides (<a href="https://metaforge.app/rob-run" target="_blank" rel="noopener noreferrer">MetaForge</a>), not yet checked in game.'}
};
let lang='pt';
const t=s=>lang==='en'&&EN[s]!==undefined?EN[s]:s;
const $f=v=>'$'+v.toLocaleString(lang==='en'?'en-US':'pt-BR');
const rar=r=>`<span class="rr" data-rc="${RARCOR[r]}">${t(r)}</span>`;
const drills=q=>lang==='en'?`${q} Mini Drill${q>1?'s':''}`:`${q} mini-imperatriz${q>1?'es':''}`;

/* A CSP bloqueia style="" no HTML. As cores e posições vão em data-* e são aplicadas aqui, pelo CSSOM (permitido). */
const aplicarEstilos=raiz=>{
 raiz.querySelectorAll('[data-rc]').forEach(e=>e.style.setProperty('--rc',e.dataset.rc));
 raiz.querySelectorAll('.pino[data-x]').forEach(e=>{e.style.left=e.dataset.x+'%';e.style.top=e.dataset.y+'%';e.style.animationDelay=e.dataset.i+'ms'});
};
let LISTA=[];
function render(){
 LISTA=[];
 document.getElementById('cards').innerHTML=GRUPOS.map(g=>`<section class="card ${g.cls}" aria-labelledby="${g.id}">
 <div class="ch"><div class="kb">${KEY}</div><div><h2 id="${g.id}">${t(g.nome)}</h2><p><span class="rar">${t(g.rar)}</span>${g.chaves.length} ${t('chaves')}</p></div></div>
 <div class="th"><span>${t('Chave')}</span><span>${t('Mini-imp.')}</span></div>
 ${g.chaves.map(([n,d,q,imgs,extra,mapa,area],i)=>`<div class="row" data-d="${g.id+i}" data-q="${q}" data-n="${n}" data-cor="${COR[g.id]}"><div class="imgs">${imgs.map(([f,a])=>`<img src="img/chaves/${f}" alt="${t(n)}" title="${t(n)}">`).join('')}</div>
  <div class="nm">${t(n)}${d||extra?`<small>${[d,extra].filter(Boolean).map(t).join(' · ')}</small>`:''}</div>
  <div class="q"><span class="pins" aria-hidden="true">${Array.from({length:MAX},(_,j)=>`<i class="${j<q?'on':''}"></i>`).join('')}</span><span class="n">${q}</span></div>
  <span class="maps">${mapa&&mapa.length?`<button type="button" title="${t('Ver no mapa')}" data-k="${LISTA.push({n,mapa,area,cor:COR[g.id]})-1}">${PIN}<span class="t">${t('Mapa')}</span></button>`:''}</span>
  <button type="button" class="mais" title="${t('Ver detalhes')}">${t('Detalhes')}${SETA}</button></div>`).join('')}
 ${g.fonte?`<div class="foot">${HTML[lang].foot}</div>`:''}
</section>`).join('');
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 document.querySelectorAll('[data-h]').forEach(el=>el.innerHTML=HTML[lang][el.dataset.h]);
 document.documentElement.lang=lang==='en'?'en':'pt-BR';
 document.title='Robrun Help · '+t('Chaves');
 document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
 temaLabel();
}

const modal=document.getElementById('modal'),det=document.getElementById('det');let last=null;
function abrir(b){last=b;const k=LISTA[+b.dataset.k];
 document.getElementById('mt').textContent=t(k.n);modal.style.setProperty('--k',k.cor);
 document.getElementById('mpins').innerHTML=k.mapa.map(([l,x,y],i)=>`<span class="pino" data-x="${x/MW*100}" data-y="${y/MH*100}" data-i="${i*60}"><i></i>${l?`<em>${t(l)}</em>`:''}</span>`).join('');
 const lugares=[...new Set(k.mapa.map(m=>m[0]).filter(Boolean))].map(t);
 aplicarEstilos(document.getElementById('mpins'));
 document.getElementById('mlugar').textContent=(k.area?t(k.area):lugares.join(t(' e ')))+(k.mapa.length>1?` · ${k.mapa.length} ${t('lugares no mapa')}`:'');
 modal.hidden=false;document.getElementById('mx').focus()}
function abrirDet(row){last=row.querySelector('.mais');const k=DET[row.dataset.d],q=+row.dataset.q;
 det.style.setProperty('--k',row.dataset.cor);
 document.getElementById('dimg').innerHTML=row.querySelector('.imgs').innerHTML;
 document.getElementById('dt').textContent=t(row.dataset.n);
 document.getElementById('drar').textContent=t(k.nome);
 document.getElementById('dloc').innerHTML=`<div class="st"><div><small>${t('Pontos de hack')}</small><b>${k.hack||t('Nenhum')}</b></div></div>
  ${k.top?`<div class="top" data-rc="${RARCOR[k.itens.find(i=>i[0]===k.top[0])[1]]}"><small>${t('Item mais caro que pode aparecer')}</small><div><b>${t(k.top[0])}</b>${k.top[1]?`<span>${$f(k.top[1])}</span>`:''}</div></div>`:''}
  <small class="lbl">${t('Itens que podem aparecer')}</small>
  <ul class="its">${k.itens.map(([n,r])=>`<li><span>${t(n)}</span>${rar(r)}</li>`).join('')}</ul>`;
 aplicarEstilos(document.getElementById('dloc'));
 const lev=[[drills(q),t('para furar os cofres da chave')],...k.levar.map(([a,b])=>[t(a),t(b)])];
 document.getElementById('dlev').innerHTML=lev.map(([a,b],i)=>`<li${i?'':' class="main"'}><b>${a}</b><span>${b}</span></li>`).join('');
 det.hidden=false;document.getElementById('dx').focus()}
function fechar(m){if(m.hidden)return;m.hidden=true;if(last)last.focus()}
document.getElementById('cards').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)return abrir(b);const r=e.target.closest('.row');if(r)abrirDet(r)});
document.getElementById('mx').addEventListener('click',()=>fechar(modal));
document.getElementById('dx').addEventListener('click',()=>fechar(det));
[modal,det].forEach(m=>m.addEventListener('click',e=>{if(e.target===m)fechar(m)}));
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(!det.hidden)fechar(det);if(!modal.hidden)fechar(modal)});

/* tema e idioma, lembrados entre visitas quando o navegador deixa */
const guardar=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const ler=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const raiz=document.documentElement,btTema=document.getElementById('tema');
function temaLabel(){const lab=raiz.dataset.theme==='escuro'?t('Modo claro'):t('Modo escuro');btTema.setAttribute('aria-label',lab);btTema.title=lab}
btTema.addEventListener('click',()=>{raiz.dataset.theme=raiz.dataset.theme==='escuro'?'claro':'escuro';guardar('rh-tema',raiz.dataset.theme);temaLabel()});
document.querySelector('.lang').addEventListener('click',e=>{const b=e.target.closest('button[data-lang]');if(!b||b.dataset.lang===lang)return;lang=b.dataset.lang;guardar('rh-lang',lang);fechar(det);fechar(modal);render();renderNews();renderColecoes();mostrar(location.hash.slice(1))});

/* Novidades: entradas escritas à mão (PT e EN). Se existir news.json (gerado automaticamente da Steam), as notícias novas entram no topo. */
const NOVIDADES=[
 {data:'2026-12-04',url:'https://store.steampowered.com/news/app/4262460',titulo:{pt:'Atualização',en:'Update'},
  resumo:{pt:'Atualização pequena: ajustes na cadeia, na privacidade da base, no chat de voz e na colisão dos carros, mais reforço contra trapaça. A atualização grande atrasou.',en:'Small update: changes to jail, base privacy, voice chat and car collision, plus more anti-cheat work. The big update was delayed.'},
  grupos:[
  {t:{pt:'Mudanças',en:'Changes'},
   pt:[['Pena máxima de cadeia de 40 anos por servidor.','Mesmo sendo preso várias vezes no mesmo servidor, a soma da sua pena não passa de 40 anos.'],
    ['Só o dono, o grupo e o clã veem o apelido do assentamento.','Outros jogadores não veem mais o nome que você deu à sua base, o que dificulta descobrir quem mora onde.'],
    ['Acabou o chat de voz escondido no guarda-roupa ou na caçamba.','Quem se esconde num guarda-roupa ou numa caçamba não consegue mais usar o chat de voz lá de dentro.'],
    ['Mudou a colisão entre carro e personagem.','Bater o carro em alguém agora funciona diferente. Teste antes de contar com isso numa fuga.'],
    ['Correção da cerca de tela (Mesh Fence).','A cerca de tela tinha um defeito e foi corrigida.']],
   en:[['Jail sentence capped at 40 years per server.','Even if you are arrested many times on the same server, your total sentence never goes past 40 years.'],
    ['Settlement nickname now visible only to the owner, group and clan.','Other players no longer see the name you gave your base, so it is harder to find out who lives where.'],
    ['No more hiding in wardrobes or dumpsters to use voice chat.','Players hiding in a wardrobe or dumpster can no longer use voice chat from inside.'],
    ['Car and character collision changed.','Hitting someone with a car now behaves differently. Test it before relying on it in a getaway.'],
    ['Mesh Fence fix.','The Mesh Fence had a bug and it was fixed.']]},
  {t:{pt:'Anti-cheat e conexão',en:'Anti-cheat and connection'},
   pt:[['Melhorias no anti-cheat e na conexão.','Menos trapaceiros e partidas mais estáveis.'],['A atualização grande atrasou por causa do foco nos cheaters.','O conteúdo novo grande vai demorar mais, porque a equipe priorizou combater trapaça.']],
   en:[['Anti-cheat and connection improvements.','Fewer cheaters and more stable matches.'],['The big update was delayed to focus on cheaters.','The big content update will take longer because the team put fighting cheaters first.']]}]},
 {data:'2026-12-01',url:'https://store.steampowered.com/news/app/4262460/view/712293302073822080',titulo:{pt:'Atualização',en:'Update'},
  resumo:{pt:'Foco em anti-cheat: servidores separados para contas suspeitas e banimento por hardware em estudo. Também traz um fusível vermelho novo, melhorias no Modo Streamer e correções.',en:'Anti-cheat focus: separate servers for suspicious accounts and hardware bans under study. Also a new red fuse, Streamer Mode improvements and fixes.'},
  grupos:[
  {t:{pt:'Anti-cheat',en:'Anti-cheat'},
   pt:[['Mudanças técnicas contra cheaters. Banimento por hardware está em estudo.','O banimento por hardware bloqueia o computador inteiro, não só a conta. Assim quem trapaceia não volta só criando outra conta.'],
    ['Servidores separados para contas criadas em massa.','Contas suspeitas jogam num servidor à parte. Para sair de lá é preciso cumprir pena longa de cadeia ou gastar no jogo, e o PC precisa ter TPM 2.0 e Secure Boot. Quem joga normal não cruza com elas.'],
    ['Corrigido o problema que às vezes bloqueava denúncias.','Agora dá para denunciar jogadores sem a denúncia travar.']],
   en:[['Technical changes against cheaters. Hardware bans are being considered.','A hardware ban blocks the whole computer, not just the account, so cheaters cannot come back just by making a new account.'],
    ['Separate servers for mass-created accounts.','Suspicious accounts play on separate servers. To get out they need a long jail sentence or in-game spending, plus TPM 2.0 and Secure Boot. Regular players never meet them.'],
    ['Fixed an issue that sometimes blocked player reports.','You can now report players without the report getting stuck.']]},
  {t:{pt:'Outros',en:'Other'},
   pt:[['O matchmaking da cidade junta servidores com wipe parecido.','Na cidade você encontra jogadores de servidores com tempo de wipe parecido, então o progresso de todo mundo fica mais equilibrado.'],
    ['Novo fusível vermelho, só como saque raro.','Um fusível que protege melhor a base. Não dá para comprar: só aparece como saque raro.'],
    ['Modo Streamer melhorado.','Para quem faz live: esconde mais informações da sua base na tela e ganhou integração experimental com OBS Studio e Streamlabs Desktop.'],
    ['Melhorias de conexão.','Menos quedas e travadas.'],
    ['Correções visuais, de áudio e de tradução.','Pequenos defeitos de imagem, som e texto foram corrigidos.']],
   en:[['City matchmaking pairs servers with similar wipe age.','In the city you meet players from servers with a similar wipe age, so everyone\'s progress is more even.'],
    ['New red fuse, only as rare loot.','A fuse that protects your base better. It cannot be bought: it only shows up as rare loot.'],
    ['Streamer Mode improved.','For streamers: it hides more of your base info on screen and adds experimental OBS Studio and Streamlabs Desktop integration.'],
    ['Connection improvements.','Fewer disconnects and freezes.'],
    ['Visual, audio and localization fixes.','Small image, sound and text bugs were fixed.']]}]},
 {data:'2026-11-23',url:'https://store.steampowered.com/news/app/4262460/view/712292668328117294',titulo:{pt:'Anti-cheat e servidores',en:'Anti-cheat and servers'},
  resumo:{pt:'Anúncio sobre trapaça: mais de 200 mil contas banidas e servidores restritos chegando. Algumas novidades atrasaram por isso.',en:'Anti-cheat announcement: more than 200,000 accounts banned and restricted servers coming. Some new features were delayed because of it.'},
  grupos:[
  {t:{pt:'Anúncio',en:'Announcement'},
   pt:[['Nova onda de banimentos.','Mais de 200 mil contas de trapaceiros foram bloqueadas de uma vez.'],
    ['Algumas mecânicas novas atrasaram.','Parte das novidades prometidas vai demorar mais, porque a equipe está focada no anti-cheat.'],
    ['Mais gente e ferramentas contra trapaça.','Além do Easy Anti-Cheat, o jogo vai ter detecção própria e uma equipe maior cuidando disso.'],
    ['Servidores restritos.','Contas suspeitas precisam de tempo de cadeia ou compras no jogo e jogam separadas de todo mundo, inclusive em Looty Bay.']],
   en:[['New ban wave.','More than 200,000 cheater accounts were blocked at once.'],
    ['Some new mechanics were delayed.','Some promised features will take longer because the team is focused on anti-cheat.'],
    ['More people and tools against cheating.','Besides Easy Anti-Cheat, the game will have its own detection and a bigger team working on it.'],
    ['Restricted servers.','Suspicious accounts need jail time or in-game purchases and play apart from everyone, including in Looty Bay.']]}]}
];
Object.assign(EN,{'Resumo':'Summary','Esc para fechar':'Esc to close','O que mudou em cada atualização do jogo.':'What changed in each game update.','Ver na Steam':'View on Steam','Mais recente':'Latest','Texto original da Steam':'Original Steam text','Notícias tiradas da página do ROB RUN na Steam.':'News taken from the ROB RUN Steam page.'});
let EXTRA=[];
const MESES={pt:['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']};
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
function renderNews(){
 const box=document.getElementById('news');box.replaceChildren();
 const lista=[...EXTRA.filter(x=>!NOVIDADES.some(n=>n.url===x.url||n.data===x.data)),...NOVIDADES].sort((a,b)=>b.data.localeCompare(a.data));
 lista.forEach((n,i)=>{
  const c=el('article','nv'+(i?' velha':''));const h=el('div','nvh');
  const [,m,d]=n.data.split('-');const dd=el('div','nvd');dd.append(el('b','',String(+d)),el('small','',MESES[lang][+m-1]));
  const tt=el('h2','',n.titulo?(n.titulo[lang]||n.titulo.pt):n.title);if(!i)tt.append(el('span','novo',t('Mais recente')));
  const bt=el('button','nmais','+ '+t('Detalhes'));bt.type='button';bt.addEventListener('click',()=>abrirNews(n,bt));
  h.append(dd,tt,bt);const corpo=el('div','nvc');
  if(n.grupos)n.grupos.forEach(g=>{const s=el('section');s.append(el('h3','',g.t[lang]));const ul=el('ul');(g[lang]||g.pt).forEach(x=>ul.append(el('li','',Array.isArray(x)?x[0]:x)));s.append(ul);corpo.append(s)});
  else{const s=el('section');s.append(el('h3','',t('Texto original da Steam')),el('p','',String(n.texto||'').slice(0,1200)));corpo.append(s)}
  c.append(h,corpo);box.append(c)});
 box.append(el('p','nvf',t('Notícias tiradas da página do ROB RUN na Steam.')));
}
fetch('news.json',{cache:'no-store'}).then(r=>r.ok?r.json():[]).then(j=>{if(Array.isArray(j)){EXTRA=j.filter(x=>x&&typeof x.data==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.data)&&typeof x.url==='string'&&/^https:\/\/store\.steampowered\.com\//.test(x.url)).map(x=>({data:x.data,url:x.url,title:String(x.titulo||'Update'),texto:String(x.texto||'')}));renderNews()}}).catch(()=>{});
const nmod=document.getElementById('nmod');
function abrirNews(n,bt){last=bt;const [,m,d]=n.data.split('-');
 document.getElementById('nmd').textContent=`${+d} ${MESES[lang][+m-1]}`;
 document.getElementById('nmt').textContent=n.titulo?(n.titulo[lang]||n.titulo.pt):n.title;
 const c=document.getElementById('nmc');c.replaceChildren();
 if(n.resumo){const r=el('div','nres');r.append(el('small','',t('Resumo')),el('p','',n.resumo[lang]));c.append(r)}
 if(n.grupos)n.grupos.forEach(g=>{c.append(el('h4','',g.t[lang]));const ul=el('ul','nitens');(g[lang]||g.pt).forEach(([a,b])=>{const li=el('li');li.append(el('b','',a),el('span','',b));ul.append(li)});c.append(ul)});
 else c.append(el('p','ntexto',String(n.texto||'').slice(0,4000)));
 const ln=document.getElementById('nml');ln.href=n.url;
 nmod.hidden=false;document.getElementById('nmx').focus()}
document.getElementById('nmx').addEventListener('click',()=>fechar(nmod));
nmod.addEventListener('click',e=>{if(e.target===nmod)fechar(nmod)});
addEventListener('keydown',e=>{if(e.key==='Escape')fechar(nmod)});
/* Coleções: dados conferidos com o MetaForge (metaforge.app/rob-run/pt/collections) em 08/12/2026.
   [valor do caixote, valor dos itens soltos, [[nome PT, nome EN, quantidade, imagem?], ...]] */
const COLECOES=[
 [500000, 68830, [["Faca Colecionável Nightfall", "Nightfall Collectible Knife", 1, "nightfall-collectible-knife.png"], ["Isqueiro SkyDragon", "SkyDragon Lighter", 1, "skydragon-lighter.png"], ["Perfume DUCHEE", "DUCHEE Perfume", 1, "duchee-perfume.png"]]],
 [500000, 75460, [["Fogareiro de Alta Precisão", "High-precision Stove", 1, "high-precision-stove.png"], ["Baralho Joker's Choice", "Joker's Choice Deck", 1, "joker-s-choice-deck.png"], ["Kit de Pólvora Refinada", "Refined Gunpowder Kit", 1, "refined-gunpowder-kit.png"]]],
 [500000, 77390, [["Gibi MASK", "MASK Comic Book", 1, "mask-comic-book.png"], ["Colar PENARAI", "PENARAI Necklace", 1, "penarai-necklace.png"], ["Emblema da Royal Motors", "Royal Motors Emblem", 1, "royal-motors-emblem.png"]]],
 [500000, 77660, [["Compressor Automotivo Premium", "Premium Car Compressor", 1, "premium-car-compressor.png"], ["Telefone Tuver", "Tuver Phone", 1, "tuver-phone.png"], ["Binóculo Tático Moderno", "Modern Tactical Binoculars", 1, "modern-tactical-binoculars.png"]]],
 [500000, 77732, [["CollectiToy x TA", "CollectiToy x TA", 1, "collectitoy-x-ta.png"], ["Câmera Veicular Premium", "Premium Dashcam", 1, "premium-dashcam.png"], ["Carta de Eason McKinley", "Eason McKinley Card", 1, "eason-mckinley-card.png"]]],
 [500000, 79762, [["Garrafa de Krystal Authority", "Krystal Authority Bottle", 1, "krystal-authority-bottle.png"], ["Relógio POLEX", "POLEX Watch", 1, "polex-watch.png"], ["Preservativos Playgirl", "Playgirl Condoms", 1, "playgirl-condoms.png"]]],
 [500000, 82806, [["Fones de Ouvido Beat Head", "Beat Head Headphones", 1, "beat-head-headphones.png"], ["Mosquetão Tático", "Tactical Carabiner", 1, "tactical-carabiner.png"], ["Controle do Drone", "Drone Controller", 1, "drone-controller.png"]]],
 [500000, 84592, [["Laptop PD STATION", "PD STATION Laptop", 1, "pd-station-laptop.png"], ["Bobblehead Pitbull", "Pit Bull Bobblehead", 1, "pit-bull-bobblehead.png"], ["Anel PRIDE", "PRIDE Ring", 1, "pride-ring.png"]]],
 [500000, 87464, [["Lupas Odontológicas", "Dental Loupes", 1], ["Graxa Sintética para Armas", "Synthetic Gun Grease", 1], ["Multiferramenta Colecionável", "Collectible Multitool", 1]]],
 [500000, 91282, [["Revista OPALINE", "OPALINE Magazine", 1], ["Brincos AMINA", "AMINA Earrings", 1], ["Ampola Cosmética", "Cosmetic Ampule", 1]]],
 [150000, 9060, [["Estátua de Divindade", "Deity Statue", 1], ["Perfume Automotivo", "Car Perfume", 1], ["Chaveiro de Piloto", "Racer Keychain", 1]]],
 [150000, 10104, [["Kit de Limpeza de Armas Profissional", "Professional Gun Cleaning Kit", 1], ["Graxa Profissional para Armas", "Professional Gun Grease", 1], ["Cronógrafo Balístico", "Ballistic Chronograph", 1]]],
 [150000, 11282, [["Gibi DIGITAL SOUL", "DIGITAL SOUL Comic Book", 1], ["Perfume LACROCAS", "LACROCAS Perfume", 1], ["Preservativos Zipit", "Zipit Condoms", 1]]],
 [150000, 11406, [["Estátua de Divindade", "Deity Statue", 1], ["Frasco com Líquido", "Vial With Liquid", 1], ["Glicosímetro", "Glucometer", 1]]],
 [150000, 13228, [["Faca Colecionável Cyber", "Cyber Collectible Knife", 1], ["Kit de Pólvora Padrão", "Standard Gunpowder Kit", 1], ["Mosquetão Reforçado", "Reinforced Carabiner", 1]]],
 [150000, 13326, [["Boneco CollectiToy #3", "CollectiToy #3 Figure", 1], ["Charutos Old Huba", "Old Huba Cigars", 1], ["Baralho Mystic Card Chronicles", "Mystic Card Chronicles Deck", 1]]],
 [150000, 15316, [["Volante", "Steering Wheel", 1], ["Câmera Veicular", "Dashcam", 1], ["Laptop HUBRID", "HUBRID Laptop", 1]]],
 [150000, 15528, [["Garrafa de Eclipse", "Eclipse Bottle", 1], ["Relógio PENARAI", "PENARAI Watch", 1], ["Colar REFIER", "REFIER Necklace", 1]]],
 [150000, 17974, [["Console ZTX", "ZTX Console", 1], ["Fones de Ouvido DS MAX", "DS MAX Headphones", 1], ["Anel MAFFI", "MAFFI Ring", 1]]],
 [150000, 27632, [["Garrafa de Old Pocket", "Old Pocket Bottle", 4], ["Multiferramenta Premium", "Premium Multitool", 1], ["Isqueiro RedOlive", "RedOlive Lighter", 2]]],
 [50000, 1126, [["Frasco com Suplementos", "Vial With Supplements", 1], ["Frasco com Vacina", "Vial With Vaccine", 1], ["Oftalmoscópio", "Ophthalmoscope", 1], ["Medicamentos", "Medications", 10]]],
 [50000, 1230, [["Termômetro", "Thermometer", 1], ["Frasco com Droga Ilegal", "Vial With Illegal Drug", 1], ["Preservativos Burex", "Burex Condoms", 1], ["Medicamentos", "Medications", 10]]],
 [50000, 1266, [["Eletrônicos", "Electronics", 10], ["Laptop AIR-P", "AIR-P Laptop", 1], ["Smartphone G-FLOW", "G-FLOW Smartphone", 1], ["Fones de Ouvido AIRHEADS", "AIRHEADS Headphones", 1]]],
 [50000, 1356, [["Velas de Ignição", "Spark Plugs", 1], ["Farol de Carro", "Car Headlight", 1], ["DW-04", "DW-04", 1], ["Peças de Carro", "Car Parts", 10]]],
 [50000, 1380, [["Som Automotivo Barato", "Cheap Car Stereo", 1], ["Câmera Veicular Econômica", "Affordable Dashcam", 1], ["Dados Pendurados", "Hanging Dice", 1], ["Peças de Carro", "Car Parts", 10]]],
 [50000, 1440, [["Garrafa de Black Pirate", "Black Pirate Bottle", 1], ["Garrafa de Severka", "Severka Bottle", 1], ["Garrafa de Happy Forester", "Happy Forester Bottle", 1], ["Álcool", "Alcohol", 10]]],
 [50000, 1458, [["Garrafa de Fine Wine", "Fine Wine Bottle", 1], ["Garrafa de Diamond Breeze", "Diamond Breeze Bottle", 1], ["Garrafa de Omega", "Omega Bottle", 1], ["Álcool", "Alcohol", 10]]],
 [50000, 1494, [["Conjunto de Mosquetões", "Carabiner Set", 10], ["Fogareiro de Acampamento", "Camping Stove", 1], ["Isqueiro Snap-Snap", "Snap-Snap Lighter", 1], ["Mosquetão de Aço", "Steel Carabiner", 1]]],
 [50000, 1506, [["Eletrônicos", "Electronics", 10], ["Console Key-Ten-Do", "Key-Ten-Do Console", 1], ["Fones de Ouvido MS MIC", "MS MIC Headphones", 1], ["Smartphone D-MAX", "D-MAX Smartphone", 1]]],
 [50000, 1570, [["Kit de Limpeza de Armas", "Gun Cleaning Kit", 1], ["Graxa para Armas", "Gun Grease", 1], ["Kit de Pólvora Básica", "Basic Gunpowder Kit", 1], ["Peças de Arma", "Weapon Parts", 10]]],
 [50000, 1840, [["Giroscópio", "Gyroscope", 1], ["Bússola Moderna", "Modern Compass", 1], ["Faca Colecionável Imperial", "Imperial Collectible Knife", 1], ["Peças de Arma", "Weapon Parts", 10]]],
 [50000, 2116, [["Ração de Campanha", "Field Ration", 1], ["Telêmetro a Laser", "Laser Rangefinder", 1], ["Binóculo", "Binoculars", 1], ["Conjunto de Mosquetões", "Carabiner Set", 10]]],
 [50000, 2548, [["Brincos SUGI", "SUGI Earrings", 1], ["Relógio PEGIUET", "PEGIUET Watch", 1], ["Colar CHIPARDI", "CHIPARDI Necklace", 1], ["Bijuterias", "Costume Jewelry", 10]]],
 [50000, 2578, [["Brincos MAFFI", "MAFFI Earrings", 1], ["Anel ALON GIA", "ALON GIA Ring", 1], ["Colar ALON GIA", "ALON GIA Necklace", 1], ["Bijuterias", "Costume Jewelry", 10]]]
];

Object.assign(EN,{'Coleções':'Collections','Novidades':'News','Ordenar':'Sort','Maior ganho':'Biggest profit','Mais barato de montar':'Cheapest to build','Caixote':'Crate','Todos':'All',
 'Junte o conjunto completo na Mesa de Coleções e troque por um caixote que vale muito mais que os itens soltos.':'Complete a set at the Collection Table and trade it for a crate worth far more than the loose items.',
 'Valores das coleções conferidos com o MetaForge. Mudam a cada patch do jogo.':'Collection values checked against MetaForge. They change with every game patch.',
 'Ganho':'Profit','$500 mil':'$500k','$150 mil':'$150k','$50 mil':'$50k','Itens soltos valem':'Loose items sell for','Caixote de':'Crate worth','itens':'items','coleções':'collections'});
const NIVEL={500000:'t500',150000:'t150',50000:'t50'};
let cOrd='ganho',cNiv=0;
function renderColecoes(){
 const box=document.getElementById('cols');box.replaceChildren();
 const lista=COLECOES.filter(c=>!cNiv||c[0]===cNiv).slice()
  .sort((a,b)=>cOrd==='ganho'?(b[0]-b[1])-(a[0]-a[1]):a[1]-b[1]);
 lista.forEach(([caixa,soltos,itens])=>{
  const c=el('article','col '+NIVEL[caixa]);
  const h=el('div','colh');
  const cx=el('div','cx');cx.append(el('small','',t('Caixote de')),el('b','',$f(caixa)));
  const g=el('div','gan');g.append(el('small','',t('Ganho')),el('b','','+'+$f(caixa-soltos)));
  h.append(cx,g);
  const ul=el('ul','colit');
  itens.forEach(([pt,en,q,img])=>{
   const li=el('li');
   if(img){const im=el('img');im.src='img/itens/'+img;im.alt='';im.loading='lazy';im.decoding='async';li.append(im)}
   else li.append(el('span','ini',(lang==='en'?en:pt).replace(/^(Garrafa de |Frasco com |Fones de Ouvido |Kit de |Gibi )/,'').charAt(0)));
   li.append(el('span','inm',lang==='en'?en:pt));
   if(q>1)li.append(el('b','iq','×'+q));
   ul.append(li)});
  const f=el('div','colf');f.append(el('span','',t('Itens soltos valem')),el('b','',$f(soltos)));
  c.append(h,ul,f);box.append(c)});
 document.querySelectorAll('#cord button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o===cOrd));
 document.querySelectorAll('#cniv button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===cNiv));
}
document.getElementById('cord').addEventListener('click',e=>{const b=e.target.closest('button[data-o]');if(!b)return;cOrd=b.dataset.o;renderColecoes()});
document.getElementById('cniv').addEventListener('click',e=>{const b=e.target.closest('button[data-n]');if(!b)return;cNiv=+b.dataset.n;renderColecoes()});

const TELAS={chaves:'Chaves',colecoes:'Coleções',novidades:'Novidades'};
function mostrar(v){if(!TELAS[v])v='chaves';
 document.querySelectorAll('.view').forEach(sec=>sec.hidden=sec.id!=='v-'+v);
 document.querySelectorAll('.menu a').forEach(m=>{if(m.dataset.v===v)m.setAttribute('aria-current','page');else m.removeAttribute('aria-current')});
 document.title='Robrun Help · '+t(TELAS[v])}
addEventListener('hashchange',()=>mostrar(location.hash.slice(1)));
if(ler('rh-tema')==='escuro')raiz.dataset.theme='escuro';
if(ler('rh-lang')==='en')lang='en';
render();renderNews();renderColecoes();mostrar(location.hash.slice(1));
}
