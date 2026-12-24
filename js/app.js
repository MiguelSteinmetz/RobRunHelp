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

/* Páginas Sobre, Privacidade e Contato (texto fixo do próprio site) */
Object.assign(HTML.pt,{
 sobre1:'O <b>ROBRUN HELP</b> é um site feito por fã para ajudar quem joga <b>ROB RUN</b>: quantas mini-imperatrizes cada chave precisa, onde fica cada lugar no mapa, as coleções e as novidades de cada atualização.',
 sobre2:'Este site é <b>não oficial</b>. Ele não tem ligação com a <b>Kefir</b>, desenvolvedora do jogo, e não é apoiado por ela. ROB RUN, seus nomes, imagens e marcas pertencem aos seus donos.',
 sobre3:'As informações vêm do próprio jogo, das notas de atualização na Steam e de guias da comunidade, e podem mudar a cada atualização. Se achar algo errado, avise pela página de <a href="#contato">Contato</a>.',
 priv1:'Hoje o ROBRUN HELP <b>não coleta dados pessoais</b>. Não tem cadastro, não usa cookies e não usa ferramentas de análise ou rastreamento.',
 priv2:'O site guarda só duas preferências no armazenamento local do seu navegador: o <b>tema</b> (claro ou escuro) e o <b>idioma</b> (PT ou EN). Elas não saem do seu computador, e você pode apagá-las limpando os dados do site no navegador.',
 priv3:'O site ainda não mostra anúncios. Se no futuro ele passar a usar o <b>Google AdSense</b>, o Google e seus parceiros poderão usar cookies para mostrar anúncios com base nas suas visitas a este e a outros sites. Você poderá desativar os anúncios personalizados nas <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">Configurações de anúncios do Google</a>. Veja também <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">como o Google usa dados de sites parceiros</a>. Esta página será atualizada antes de qualquer anúncio entrar no ar.',
 priv4:'Alguns botões levam para outros sites, como a Steam. Lá valem as regras de privacidade de cada site.',
 priv5:'Dúvidas sobre esta política podem ser enviadas pela página de <a href="#contato">Contato</a>.',
 cont0:'Mande um e-mail para <a href="mailto:robrunhelp@gmail.com">robrunhelp@gmail.com</a>. Pode ser erro no site, sugestão ou dica do jogo.',
 cont1:'Não pedimos senha nem dados pessoais. Este site não tem ligação com a desenvolvedora: para suporte do jogo, procure a <a href="https://store.steampowered.com/app/4262460/" target="_blank" rel="noopener noreferrer">página do ROB RUN na Steam</a>.'});
Object.assign(HTML.en,{
 sobre1:'<b>ROBRUN HELP</b> is a fan-made site to help people who play <b>ROB RUN</b>: how many Mini Drills each key needs, where each place is on the map, the collections, and what changed in each update.',
 sobre2:'This site is <b>unofficial</b>. It is not affiliated with or endorsed by <b>Kefir</b>, the game\'s developer. ROB RUN and its names, images and trademarks belong to their owners.',
 sobre3:'The information comes from the game itself, the update notes on Steam and community guides, and it may change with each update. If you find something wrong, let us know on the <a href="#contato">Contact</a> page.',
 priv1:'Right now ROBRUN HELP <b>does not collect personal data</b>. There are no accounts, no cookies and no analytics or tracking tools.',
 priv2:'The site only keeps two preferences in your browser\'s local storage: the <b>theme</b> (light or dark) and the <b>language</b> (PT or EN). They never leave your computer, and you can delete them by clearing this site\'s data in your browser.',
 priv3:'The site does not show ads yet. If it starts using <b>Google AdSense</b> in the future, Google and its partners may use cookies to show ads based on your visits to this and other websites. You will be able to turn off personalized ads in <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">Google\'s ad settings</a>. See also <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses data from partner sites</a>. This page will be updated before any ad goes live.',
 priv4:'Some buttons take you to other sites, such as Steam. Those sites have their own privacy rules.',
 priv5:'Questions about this policy can be sent through the <a href="#contato">Contact</a> page.',
 cont0:'Send an email to <a href="mailto:robrunhelp@gmail.com">robrunhelp@gmail.com</a>. It can be a mistake on the site, a suggestion or a game tip.',
 cont1:'We never ask for passwords or personal data. This site is not affiliated with the developer: for game support, go to the <a href="https://store.steampowered.com/app/4262460/" target="_blank" rel="noopener noreferrer">ROB RUN page on Steam</a>.'});
Object.assign(EN,{'Sobre':'About','Privacidade':'Privacy','Contato':'Contact','Quem faz o ROBRUN HELP e por quê.':'Who makes ROBRUN HELP and why.',
 'Última atualização: 9 de dezembro de 2026.':'Last updated: December 9, 2026.','O que coletamos':'What we collect','O que fica no seu navegador':'What stays in your browser',
 'Anúncios':'Ads','Links para outros sites':'Links to other sites','Achou um erro ou tem uma sugestão? Fale com a gente.':'Found a mistake or have a suggestion? Talk to us.',
 'Como falar com a gente':'How to reach us','Em breve: o contato oficial do site vai aparecer aqui.':'Coming soon: the site\'s official contact will appear here.'});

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

/* tema e idioma, lembrados entre visitas quando o navegador deixa */
const guardar=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const ler=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const raiz=document.documentElement,btTema=document.getElementById('tema');
function temaLabel(){const lab=raiz.dataset.theme==='escuro'?t('Modo claro'):t('Modo escuro');btTema.setAttribute('aria-label',lab);btTema.title=lab}
btTema.addEventListener('click',()=>{raiz.dataset.theme=raiz.dataset.theme==='escuro'?'claro':'escuro';guardar('rh-tema',raiz.dataset.theme);temaLabel()});
document.querySelector('.lang').addEventListener('click',e=>{const b=e.target.closest('button[data-lang]');if(!b||b.dataset.lang===lang)return;lang=b.dataset.lang;guardar('rh-lang',lang);fechar(det);fechar(modal);render();renderNews();renderColecoes();renderCaixas();if(typeof pintaOnline==="function")pintaOnline();mostrar(location.hash.slice(1))});

/* Novidades: entradas escritas à mão (PT e EN). Se existir news.json (gerado automaticamente da Steam), as notícias novas entram no topo. */
const NOVIDADES=[
 {data:'2026-12-18',url:'https://store.steampowered.com/news/app/4262460/view/1852363463737177',titulo:{pt:'Atualização de Natal',en:'Christmas update'},
  resumo:{pt:'Atualização pequena de Natal: decoração na cidade, caixas de presente com loot, skins novas, carga muito valiosa no evento, pagamento com dinheiro ou banco, arame farpado e mudanças nas regras de rendição aos federais.',en:'Small Christmas update: city decorations, gift boxes with loot, new skins, extremely valuable cargo in the event, pay with cash or bank, barbed wire and changes to the rules for surrendering to the feds.'},
  grupos:[
  {t:{pt:'Natal e loot',en:'Christmas and loot'},
   pt:[['Decoração de Natal nos locais e cargas novas em forma de caixa de presente.','A cidade ganhou enfeites de fim de ano e algumas cargas agora parecem presentes.'],
    ['Pacote novo de skins de Natal.','Visuais temáticos para o seu personagem.'],
    ['Caixas de presente que podem ser abertas aparecem como loot.','Dentro pode vir item comum ou item bem valioso.'],
    ['Novos itens de loot de raridade mais alta.','Alguns deles podem ser abertos no inventário.'],
    ['Evento Carga Valiosa pode dar carga extremamente valiosa.','Durante o evento da cidade, existe chance de vir uma carga muito mais cara no lugar da normal.'],
    ['Carros decorativos espalhados pela cidade, em teste.','Veículos parados aparecem em lugares aleatórios. É um teste.']],
   en:[['Christmas decorations in locations and new cargo that looks like gift boxes.','The city got holiday decorations and some cargo now looks like presents.'],
    ['New holiday skin pack.','Themed looks for your character.'],
    ['Openable gift boxes can drop as loot.','Inside you can find common or very valuable items.'],
    ['New higher-rarity loot items.','Some of them can be opened in your inventory.'],
    ['Valuable Cargo event can give extremely valuable cargo.','During the city event there is a chance of much pricier cargo instead of the regular one.'],
    ['Decorative cars placed around the city, as a test.','Parked vehicles show up in random spots. It is a trial.']]},
  {t:{pt:'Jogo e polícia',en:'Gameplay and cops'},
   pt:[['Viatura comum da polícia agora leva 2 jogadores, não 4.','Menos policiais por carro.'],
    ['Velocidade ajustada para quem carrega certos consumíveis.','Remédios, placas de colete e granadas mudam quanto você anda mais devagar.'],
    ['Na compra com comerciante ou ao liberar conexões, você escolhe pagar com dinheiro ou banco.','Dá também para misturar as duas formas de pagamento.'],
    ['Zonas que causam dano, como arame farpado em cercas.','No posto de controle abandonado o arame já está na cerca. Na sua base, precisa do módulo de cerca certo.']],
   en:[['Standard police car now seats 2 players instead of 4.','Fewer cops per car.'],
    ['Movement speed adjusted when carrying certain consumables.','Medicine, armor plates and grenades change how much you slow down.'],
    ['When buying from a trader or unlocking connections, you choose to pay with cash or bank.','Mixed payment is also possible.'],
    ['Damage zones, such as barbed wire on fences.','At the abandoned checkpoint it is already on the fence. At your base you need the right fence module.']]},
  {t:{pt:'Base, despejo e federais',en:'Base, eviction and feds'},
   pt:[['Direito de Despejo voltou à troca, mas pede mais decodificadores.','E o despejo em si agora demora mais.'],
    ['Novas regras para se entregar aos federais.','Se você se entregar com o bloqueio de raid da base ativo, aparece um aviso. Se entregar antes de o bloqueio acabar, o que está na base pode virar loot e não conta para o seu tempo de prisão.'],
    ['Não dá mais para destruir itens valiosos do inventário com bloqueio de raid ativo.','Evita sumir com o loot de propósito durante um raid.'],
    ['Janelas mais fáceis de usar, melhorias técnicas e correções.','Ajustes menores em várias partes do jogo.']],
   en:[['Eviction Right is back in barter, but needs more decoders.','The eviction itself now takes longer too.'],
    ['New rules for surrendering to the feds.','If you turn yourself in while your base has an active raid block, a warning appears. Surrender before it ends and your base contents may drop as loot and will not count toward your jail time.'],
    ['Valuable inventory items can no longer be destroyed during an active raid block.','Stops people from wiping loot on purpose during a raid.'],
    ['Friendlier UI windows, technical improvements and fixes.','Smaller tweaks across the game.']]}]},
 {data:'2026-12-18',url:'https://store.steampowered.com/news/app/4262460/view/1852363463736765',titulo:{pt:'Estamos na final!',en:'We made the finals!'},
  resumo:{pt:'ROB RUN é finalista do Steam Awards 2026 na categoria "Indescritível" (Defies Description). A votação vai até 2 de janeiro.',en:'ROB RUN is a finalist in the Steam Awards 2026 in the "Defies Description" category. Voting ends on January 2.'},
  grupos:[
  {t:{pt:'Steam Awards 2026',en:'Steam Awards 2026'},
   pt:[['ROB RUN é finalista na categoria "Indescritível" (Defies Description).','Graças às indicações dos jogadores, poucas semanas depois do lançamento em acesso antecipado.'],
    ['Como votar: abra a página de votação do Steam Awards, ache a categoria "Indescritível" e escolha ROB RUN.','Depois é só confirmar o voto.'],
    ['A votação fecha em 2 de janeiro, às 15h (horário de Brasília).','10h no horário do Pacífico (PT), 18h GMT.']],
   en:[['ROB RUN is a finalist in the "Defies Description" category.','Thanks to player nominations, just weeks after the Early Access launch.'],
    ['How to vote: open the Steam Awards voting page, find "Defies Description" and pick ROB RUN.','Then confirm your vote.'],
    ['Voting closes on January 2 at 10:00 AM PT.','1:00 PM ET, 18:00 GMT, 19:00 CET.']]}]},
 {data:'2026-12-11',url:'https://store.steampowered.com/news/app/4262460/view/1851729137119017',titulo:{pt:'Correção rápida',en:'Hotfix'},
  resumo:{pt:'Correção pequena: novas regras de pareamento na cidade e a volta dos 4 policiais no modo Misto.',en:'Small fix: new matchmaking rules in the city and 4 cops back in Mixed mode.'},
  grupos:[
  {t:{pt:'Mudanças',en:'Changes'},
   pt:[['Pareamento ajustado na cidade.','Diminui encontros entre jogadores de servidores com idades de wipe muito diferentes.'],
    ['Voltaram os 4 policiais no modo Misto.','Desfaz o aumento para 5 policiais da atualização de 10/12.']],
   en:[['Matchmaking adjusted in the city.','Fewer encounters between players from servers with very different wipe ages.'],
    ['4 cops are back in Mixed mode.','Reverts the increase to 5 cops from the 12/10 update.']]}]},
 {data:'2026-12-10',url:'https://store.steampowered.com/news/app/4262460/view/1851729137113431',titulo:{pt:'Atualização experimental',en:'Experimental update'},
  resumo:{pt:'Atualização pequena e experimental: modo Solo temporário na cidade, bônus maior para quem joga sozinho no modo Misto, mais polícia no Misto e ajustes no status de Mais Procurado.',en:'Small experimental update: a temporary Solo mode in the city, a bigger Solo bonus in Mixed mode, more cops in Mixed and changes to the Most Wanted status.'},
  grupos:[
  {t:{pt:'Modo Solo e modo Misto',en:'Solo and Mixed mode'},
   pt:[['Modo Solo temporário na cidade.','Um modo só para quem joga sozinho: quem está em grupo não entra. Nele não há bônus de Solo e só 3 policiais. É um teste e pode mudar ou sumir depois.'],
    ['Quem joga sozinho ainda pode entrar no modo Misto.','O modo Solo é opcional. Você continua podendo jogar no Misto, junto com grupos.'],
    ['Bônus de Solo maior no modo Misto.','Quem joga sozinho no Misto já começa com Notoriedade nível 5.'],
    ['Mais policiais no modo Misto.','Agora são 5 policiais no Misto.']],
   en:[['Temporary Solo mode in the city.','A mode only for solo players: people in a party cannot join. It has no Solo bonus and only 3 cops. It is a test and may change or be removed later.'],
    ['Solo players can still join Mixed mode.','Solo mode is optional. You can still play in Mixed, together with groups.'],
    ['Bigger Solo bonus in Mixed mode.','Solo players in Mixed now start at Notoriety level 5.'],
    ['More cops in Mixed mode.','There are now 5 cops in Mixed.']]},
  {t:{pt:'Polícia e Mais Procurado',en:'Cops and Most Wanted'},
   pt:[['Polícia demora 2 segundos a mais para repor equipamento.','Os policiais levam mais tempo para reabastecer, o que dá uma pequena folga na fuga.'],
    ['Policiais carregam menos granadas de luz (flashbang).','Menos flashbangs significa menos vezes ficar cego e surdo no meio do assalto.'],
    ['Mudou o limite do status Mais Procurado.','Matar 3 NPCs ainda dá esse status rápido, mas agora dá para matar mais jogadores pacíficos antes de ele ativar.'],
    ['Melhorias técnicas no anti-cheat.','Mais um reforço contra trapaceiros.']],
   en:[['Cops take 2 seconds longer to refill gear.','Cops take longer to restock, which gives you a little breathing room when escaping.'],
    ['Cops carry fewer flashbangs.','Fewer flashbangs means fewer times getting blinded in the middle of a heist.'],
    ['Most Wanted threshold changed.','Killing 3 NPCs still gives you this status quickly, but you can now kill more peaceful players before it triggers.'],
    ['Technical anti-cheat improvements.','Another push against cheaters.']]}]},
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
    ['Restricted servers.','Suspicious accounts need jail time or in-game purchases and play apart from everyone, including in Looty Bay.']]}]},
 {data:'2026-11-20',url:'https://store.steampowered.com/news/app/4262460/view/1849827110432538',titulo:{pt:'Notas da atualização',en:'Patch notes'},
  resumo:{pt:'Atualização pequena: mais formas de pegar trapaceiros, amigos online na lista de servidores, personalização mais fácil e rede mais rápida.',en:'Small update: more ways to catch cheaters, online friends in the server list, easier customization and better network performance.'},
  grupos:[
  {t:{pt:'Mudanças',en:'Changes'},
   pt:[['Mais métodos para detectar trapaceiros.','Reforço do anti-cheat.'],
    ['Amigos online aparecem na lista de servidores.','Você vê em qual servidor seus amigos já estão jogando.'],
    ['O jogo confere se há vaga de policial antes de abrir a escolha de equipamento.','Evita escolher o equipamento e descobrir que não tem vaga.'],
    ['Personalização mais fácil e mais conjuntos de skins.','Inclusive conjuntos com skins avulsas.'],
    ['Nome do dono do terreno some quando ele sai do servidor.','Evita confusão quando ele volta ao mesmo servidor.'],
    ['Aviso para quem compra contrabando sem ter local de casa.','Você é avisado antes de comprar.'],
    ['Correções de tradução e rede mais rápida.','Melhor desempenho de conexão.']],
   en:[['More cheater detection methods.','Stronger anti-cheat.'],
    ['Online friends show in the server list.','You can see which server your friends are already playing on.'],
    ['The game checks for a free cop slot before opening gear selection.','No more picking gear only to find there is no slot.'],
    ['Easier customization and more skin sets.','Including sets with single skins.'],
    ['Settlement owner names are hidden after they leave the server.','Avoids confusion when they rejoin the same server.'],
    ['Warning when buying contraband without a home location.','You get warned before buying.'],
    ['Localization fixes and better network performance.','Smoother connection.']]}]},
 {data:'2026-11-17',url:'https://store.steampowered.com/news/app/4262460/view/1849458702693254',titulo:{pt:'Notas da atualização',en:'Patch notes'},
  resumo:{pt:'Ajustes de qualidade de vida, novos limites de tempo de prisão e conexão mais estável.',en:'Quality-of-life tweaks, new Jail Time limits and more stable connection.'},
  grupos:[
  {t:{pt:'Mudanças',en:'Changes'},
   pt:[['Filtro de palavrões nos nomes de personagem.','Nomes ofensivos são bloqueados.'],
    ['Botão de Denunciar mais visível na tela de morte.','Fica mais fácil denunciar trapaceiros.'],
    ['Entregas (Shipments) no menu do Lenny.','Mais um atalho no menu de contexto.'],
    ['Progresso e pontos do Passe de Batalha passam junto se você trocar de região.','Você não perde nada ao mudar de região.'],
    ['Opção de inverter o eixo Y do mouse.','Nas configurações.'],
    ['Limites diário e geral para o Tempo de Prisão.','O tempo de prisão agora tem teto.'],
    ['Sem terreno ou sem Tempo de Prisão, não há chat de voz na Prisão nem no Motel do Lenny.','Ajuda contra spam de contas novas.'],
    ['Direito de Despejo saiu da troca por enquanto.','Removido temporariamente.'],
    ['Conexão mais estável.','Menos quedas.']],
   en:[['Profanity filter for character names.','Offensive names are blocked.'],
    ['Report button more visible on the death screen.','Easier to report cheaters.'],
    ['Shipments added to Lenny\u2019s context menu.','One more shortcut in the menu.'],
    ['Progress and Battle Pass points carry over when you change regions.','You lose nothing when switching regions.'],
    ['Option to invert the mouse Y-axis.','In the settings.'],
    ['Daily and overall limits for Jail Time.','Jail Time now has a cap.'],
    ['Without a land plot or Jail Time, no voice chat in Prison or at Lenny\u2019s Motel.','Helps against spam from new accounts.'],
    ['Eviction Rights temporarily removed from barter.','Removed for now.'],
    ['More stable connection.','Fewer disconnects.']]}]},
 {data:'2026-11-13',url:'https://store.steampowered.com/news/app/4262460/view/1849192144187218',titulo:{pt:'Respostas às perguntas mais frequentes',en:'Answers to the most frequent questions'},
  resumo:{pt:'A equipe respondeu as dúvidas mais comuns: o que vai mudar, o que fica como está e por quê.',en:'The team answered the most common questions: what will change, what stays as it is, and why.'},
  grupos:[
  {t:{pt:'O que vai mudar',en:'What will change'},
   pt:[['Entrar na polícia vai ficar mais fácil.','Mais policiais mexem no equilíbrio, então vão com cuidado, mas vão melhorar a espera por vaga.'],
    ['Trocar de servidor vai ficar mais simples.','Hoje é preciso se entregar e voltar para a prisão.'],
    ['Conserto de armas está planejado.','Hoje o equipamento perde durabilidade a cada morte, sem conserto.'],
    ['Terrenos mais difíceis de invadir a pé ou de carro.','Hoje dá para pular a cerca com o carro.'],
    ['Itens valiosos mais protegidos de venda sem querer.','Vão deixar mais claro para que serve chave, bilhete de loteria, jammer etc.'],
    ['Servidores na Ásia e Oceania estão em estudo.','Não antes do fim de 2026.']],
   en:[['Joining the police will get easier.','More cops affect balance, so they will go carefully, but they will improve the wait for a slot.'],
    ['Switching servers will get simpler.','Right now you have to surrender and go back to prison.'],
    ['Weapon repair is planned.','Right now gear loses durability on every death, with no repair.'],
    ['Property will be harder to breach on foot or by car.','Right now you can jump the fence in a car.'],
    ['Valuable items better protected from accidental sale.','They will make it clearer what keys, lottery tickets, jammers etc. are for.'],
    ['Servers in Asia and Oceania are being studied.','Not before the end of 2026.']]},
  {t:{pt:'O que fica como está',en:'What stays the same'},
   pt:[['Grupos continuam com no máximo 3 jogadores.','Grupos maiores diminuíam os encontros inesperados, que são o coração do jogo.'],
    ['Policial ganha menos que criminoso.','Alto risco, alta recompensa: o policial recebe equipamento de graça e ganha uma parte do loot apreendido, com bônus se ligar a sirene e mandar o criminoso se render.'],
    ['Jogador solo contra vários policiais.','Dá para planejar a rota, esconder o carro, desligar alarmes e usar rampas. Solo já começa com Notoriedade nível 4 e tem bônus ao vender e coletar loot.'],
    ['Pontos de entrega continuam podendo ser vigiados (campers).','Há vários pontos para escolher. Pontos seguros com pagamento menor deixavam o jogo sem graça.']],
   en:[['Parties stay at a maximum of 3 players.','Bigger parties reduced unexpected encounters, which are the heart of the game.'],
    ['Cops earn less than criminals.','High risk, high reward: cops get free gear and a share of seized loot, with bonuses for using the siren and demanding surrender.'],
    ['Solo players against several cops.','You can scout your route, hide your car, disable alarms and use ramps. Solo players start at Notoriety level 4 and get selling and loot bonuses.'],
    ['Drop-off points can still be camped.','There are several to choose from. Safe drop-offs with lower payouts made the game dull.']]}]}
];
Object.assign(EN,{'Resumo':'Summary','Esc para fechar':'Esc to close','O que mudou em cada atualização do jogo.':'What changed in each game update.','Ver na Steam':'View on Steam','Mais recente':'Latest','Texto original da Steam':'Original Steam text','Tradução automática do texto da Steam':'Automatic translation of the Steam text','Notícias tiradas da página do ROB RUN na Steam.':'News taken from the ROB RUN Steam page.'});
let EXTRA=[];
/* Notícia automática: em PT usa a tradução do robô (texto puro) quando existe */
const ntit=n=>n.titulo?(n.titulo[lang]||n.titulo.pt):(lang==='pt'&&n.title_pt||n.title);
const ntxt=n=>lang==='pt'&&n.texto_pt?n.texto_pt:String(n.texto||'');
const nrot=n=>lang==='pt'&&n.texto_pt?t('Tradução automática do texto da Steam'):t('Texto original da Steam');
const MESES={pt:['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']};
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
function renderNews(){
 const box=document.getElementById('news');box.replaceChildren();
 /* entrada à mão substitui a do news.json com a mesma url; sem par de url, vale a mesma data */
 const urls=new Set(EXTRA.map(x=>x.url));
 const lista=[...EXTRA.filter(x=>!NOVIDADES.some(n=>n.url===x.url||(n.data===x.data&&!urls.has(n.url)))),...NOVIDADES].sort((a,b)=>b.data.localeCompare(a.data));
 lista.forEach((n,i)=>{
  const c=el('article','nv'+(i?' velha':''));const h=el('div','nvh');
  const [,m,d]=n.data.split('-');const dd=el('div','nvd');dd.append(el('b','',String(+d)),el('small','',MESES[lang][+m-1]));
  const tt=el('h2','',ntit(n));if(!i)tt.append(el('span','novo',t('Mais recente')));
  const bt=el('button','nmais','+ '+t('Detalhes'));bt.type='button';bt.addEventListener('click',()=>abrirNews(n,bt));
  h.append(dd,tt,bt);const corpo=el('div','nvc');
  if(n.grupos)n.grupos.forEach(g=>{const s=el('section');s.append(el('h3','',g.t[lang]));const ul=el('ul');(g[lang]||g.pt).forEach(x=>ul.append(el('li','',Array.isArray(x)?x[0]:x)));s.append(ul);corpo.append(s)});
  else{const s=el('section');s.append(el('h3','',nrot(n)),el('p','',ntxt(n).slice(0,1400)));corpo.append(s)}
  c.append(h,corpo);box.append(c)});
 box.append(el('p','nvf',t('Notícias tiradas da página do ROB RUN na Steam.')));
}
/* Jogadores online: lê players.json da mesma pasta ({"jogadores":número,"hora":"ISO"}), gerado a partir da Steam. Sem arquivo, o contador fica escondido. */
Object.assign(EN,{'jogando agora':'playing now','Atualizado às':'Updated at'});
let ON=null;
function pintaOnline(){const box=document.getElementById('online');if(!box)return;if(!ON){box.hidden=true;return}
 box.hidden=false;document.getElementById('onN').textContent=ON.n.toLocaleString(lang==='en'?'en-US':'pt-BR');
 box.title=ON.h?`${t('Atualizado às')} ${ON.h.toLocaleTimeString(lang==='en'?'en-US':'pt-BR',{hour:'2-digit',minute:'2-digit'})}`:''}
function carregaOnline(){fetch('players.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{
 if(j&&Number.isFinite(j.jogadores)&&j.jogadores>=0){const h=new Date(j.hora);ON={n:Math.round(j.jogadores),h:isNaN(h)?null:h}}else ON=null;pintaOnline()}).catch(()=>{ON=null;pintaOnline()})}
carregaOnline();setInterval(carregaOnline,60000);
fetch('news.json',{cache:'no-store'}).then(r=>r.ok?r.json():[]).then(j=>{if(Array.isArray(j)){EXTRA=j.filter(x=>x&&typeof x.data==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.data)&&typeof x.url==='string'&&/^https:\/\/store\.steampowered\.com\//.test(x.url)).map(x=>({data:x.data,url:x.url,title:String(x.titulo||'Update'),texto:String(x.texto||''),title_pt:typeof x.titulo_pt==='string'?x.titulo_pt:'',texto_pt:typeof x.texto_pt==='string'?x.texto_pt:''}));renderNews()}}).catch(()=>{});
const nmod=document.getElementById('nmod');
function abrirNews(n,bt){last=bt;const [,m,d]=n.data.split('-');
 document.getElementById('nmd').textContent=`${+d} ${MESES[lang][+m-1]}`;
 document.getElementById('nmt').textContent=ntit(n);
 const c=document.getElementById('nmc');c.replaceChildren();
 if(n.resumo){const r=el('div','nres');r.append(el('small','',t('Resumo')),el('p','',n.resumo[lang]));c.append(r)}
 if(n.grupos)n.grupos.forEach(g=>{c.append(el('h4','',g.t[lang]));const ul=el('ul','nitens');(g[lang]||g.pt).forEach(([a,b])=>{const li=el('li');li.append(el('b','',a),el('span','',b));ul.append(li)});c.append(ul)});
 else{c.append(el('h4','',nrot(n)),el('p','ntexto',ntxt(n).slice(0,4000)))}
 const ln=document.getElementById('nml');ln.href=n.url;
 nmod.hidden=false;document.getElementById('nmx').focus()}
document.getElementById('nmx').addEventListener('click',()=>fechar(nmod));
nmod.addEventListener('click',e=>{if(e.target===nmod)fechar(nmod)});
/* Teclado nas janelas: Esc fecha e Tab fica preso dentro da janela aberta */
addEventListener('keydown',e=>{const m=[nmod,det,modal].find(x=>!x.hidden);if(!m)return;
 if(e.key==='Escape'){fechar(m);return}
 if(e.key!=='Tab')return;
 const f=[...m.querySelectorAll('a[href],button:not([disabled])')];if(!f.length)return;
 const a=f[0],z=f[f.length-1],at=document.activeElement;
 if(!m.contains(at)){e.preventDefault();(e.shiftKey?z:a).focus()}
 else if(e.shiftKey&&at===a){e.preventDefault();z.focus()}
 else if(!e.shiftKey&&at===z){e.preventDefault();a.focus()}});
/* Coleções: dados conferidos com o MetaForge (metaforge.app/rob-run/pt/collections) em 08/12/2026.
   [valor do caixote, valor dos itens soltos, [[nome PT, nome EN, quantidade, imagem em img/itens/], ...]] */
const COLECOES=[
 [500000, 68830, [["Faca Colecionável Nightfall", "Nightfall Collectible Knife", 1, "blade_5.webp"], ["Isqueiro SkyDragon", "SkyDragon Lighter", 1, "lighter_5.webp"], ["Perfume DUCHEE", "DUCHEE Perfume", 1, "perfume_5.webp"]]],
 [500000, 75460, [["Fogareiro de Alta Precisão", "High-precision Stove", 1, "burner_3.webp"], ["Baralho Joker's Choice", "Joker's Choice Deck", 1, "poker_cards_5.webp"], ["Kit de Pólvora Refinada", "Refined Gunpowder Kit", 1, "gunpowder_3.webp"]]],
 [500000, 77390, [["Gibi MASK", "MASK Comic Book", 1, "comics_5.webp"], ["Colar PENARAI", "PENARAI Necklace", 1, "necklace_6.webp"], ["Emblema da Royal Motors", "Royal Motors Emblem", 1, "car_parts_1.webp"]]],
 [500000, 77660, [["Compressor Automotivo Premium", "Premium Car Compressor", 1, "car_parts_8.webp"], ["Telefone Tuver", "Tuver Phone", 1, "phone_5.webp"], ["Binóculo Tático Moderno", "Modern Tactical Binoculars", 1, "equipment_7.webp"]]],
 [500000, 77732, [["CollectiToy x TA", "CollectiToy x TA", 1, "toy_5.webp"], ["Câmera Veicular Premium", "Premium Dashcam", 1, "car_device_5.webp"], ["Carta de Eason McKinley", "Eason McKinley Card", 1, "baseball_card_1.webp"]]],
 [500000, 79762, [["Garrafa de Krystal Authority", "Krystal Authority Bottle", 1, "alcohol_12.webp"], ["Relógio POLEX", "POLEX Watch", 1, "watch_5.webp"], ["Preservativos Playgirl", "Playgirl Condoms", 1, "condoms_5.webp"]]],
 [500000, 82806, [["Fones de Ouvido Beat Head", "Beat Head Headphones", 1, "headphones_5.webp"], ["Mosquetão Tático", "Tactical Carabiner", 1, "equip_carbine_4.webp"], ["Controle do Drone", "Drone Controller", 1, "weapon_trinket_3.webp"]]],
 [500000, 84592, [["Laptop PD STATION", "PD STATION Laptop", 1, "laptop_4.webp"], ["Bobblehead Pitbull", "Pit Bull Bobblehead", 1, "car_trinket_5.webp"], ["Anel PRIDE", "PRIDE Ring", 1, "ring_6.webp"]]],
 [500000, 87464, [["Lupas Odontológicas", "Dental Loupes", 1, "pharma_tools_5.webp"], ["Graxa Sintética para Armas", "Synthetic Gun Grease", 1, "gun_grease_3.webp"], ["Multiferramenta Colecionável", "Collectible Multitool", 1, "equipment_11.webp"]]],
 [500000, 91282, [["Revista OPALINE", "OPALINE Magazine", 1, "journal_5.webp"], ["Brincos AMINA", "AMINA Earrings", 1, "earrings_2.webp"], ["Ampola Cosmética", "Cosmetic Ampule", 1, "vial_5.webp"]]],
 [150000, 9060, [["Estátua de Divindade", "Deity Statue", 1, "antique_1.webp"], ["Perfume Automotivo", "Car Perfume", 1, "car_trinket_3.webp"], ["Chaveiro de Piloto", "Racer Keychain", 1, "car_trinket_4.webp"]]],
 [150000, 10104, [["Kit de Limpeza de Armas Profissional", "Professional Gun Cleaning Kit", 1, "weapon_cleaning_2.webp"], ["Graxa Profissional para Armas", "Professional Gun Grease", 1, "gun_grease_2.webp"], ["Cronógrafo Balístico", "Ballistic Chronograph", 1, "weapon_trinket_2.webp"]]],
 [150000, 11282, [["Gibi DIGITAL SOUL", "DIGITAL SOUL Comic Book", 1, "comics_3.webp"], ["Perfume LACROCAS", "LACROCAS Perfume", 1, "perfume_4.webp"], ["Preservativos Zipit", "Zipit Condoms", 1, "condoms_3.webp"]]],
 [150000, 11406, [["Estátua de Divindade", "Deity Statue", 1, "antique_1.webp"], ["Frasco com Líquido", "Vial With Liquid", 1, "vial_2.webp"], ["Glicosímetro", "Glucometer", 1, "pharma_tools_3.webp"]]],
 [150000, 13228, [["Faca Colecionável Cyber", "Cyber Collectible Knife", 1, "blade_4.webp"], ["Kit de Pólvora Padrão", "Standard Gunpowder Kit", 1, "gunpowder_2.webp"], ["Mosquetão Reforçado", "Reinforced Carabiner", 1, "equip_carbine_3.webp"]]],
 [150000, 13326, [["Boneco CollectiToy #3", "CollectiToy #3 Figure", 1, "toy_3.webp"], ["Charutos Old Huba", "Old Huba Cigars", 1, "cigar_2.webp"], ["Baralho Mystic Card Chronicles", "Mystic Card Chronicles Deck", 1, "poker_cards_2.webp"]]],
 [150000, 15316, [["Volante", "Steering Wheel", 1, "car_parts_5.webp"], ["Câmera Veicular", "Dashcam", 1, "car_device_3.webp"], ["Laptop HUBRID", "HUBRID Laptop", 1, "laptop_3.webp"]]],
 [150000, 15528, [["Garrafa de Eclipse", "Eclipse Bottle", 1, "alcohol_6.webp"], ["Relógio PENARAI", "PENARAI Watch", 1, "watch_6.webp"], ["Colar REFIER", "REFIER Necklace", 1, "necklace_4.webp"]]],
 [150000, 17974, [["Console ZTX", "ZTX Console", 1, "console_3.webp"], ["Fones de Ouvido DS MAX", "DS MAX Headphones", 1, "headphones_3.webp"], ["Anel MAFFI", "MAFFI Ring", 1, "ring_5.webp"]]],
 [150000, 27632, [["Garrafa de Old Pocket", "Old Pocket Bottle", 4, "alcohol_10.webp"], ["Multiferramenta Premium", "Premium Multitool", 1, "equipment_10.webp"], ["Isqueiro RedOlive", "RedOlive Lighter", 2, "lighter_3.webp"]]],
 [50000, 1126, [["Frasco com Suplementos", "Vial With Supplements", 1, "vial_1.webp"], ["Frasco com Vacina", "Vial With Vaccine", 1, "vial_3.webp"], ["Oftalmoscópio", "Ophthalmoscope", 1, "pharma_tools_6.webp"], ["Medicamentos", "Medications", 10, "pharma_pack_1.webp"]]],
 [50000, 1230, [["Termômetro", "Thermometer", 1, "pharma_tools_1.webp"], ["Frasco com Droga Ilegal", "Vial With Illegal Drug", 1, "vial_7.webp"], ["Preservativos Burex", "Burex Condoms", 1, "condoms_1.webp"], ["Medicamentos", "Medications", 10, "pharma_pack_1.webp"]]],
 [50000, 1266, [["Eletrônicos", "Electronics", 10, "electronics_box_1.webp"], ["Laptop AIR-P", "AIR-P Laptop", 1, "laptop_1.webp"], ["Smartphone G-FLOW", "G-FLOW Smartphone", 1, "phone_1.webp"], ["Fones de Ouvido AIRHEADS", "AIRHEADS Headphones", 1, "headphones_1.webp"]]],
 [50000, 1356, [["Velas de Ignição", "Spark Plugs", 1, "car_parts_6.webp"], ["Farol de Carro", "Car Headlight", 1, "car_parts_2.webp"], ["DW-04", "DW-04", 1, "car_parts_4.webp"], ["Peças de Carro", "Car Parts", 10, "car_spare_parts_1.webp"]]],
 [50000, 1380, [["Som Automotivo Barato", "Cheap Car Stereo", 1, "car_device_2.webp"], ["Câmera Veicular Econômica", "Affordable Dashcam", 1, "car_device_1.webp"], ["Dados Pendurados", "Hanging Dice", 1, "car_trinket_1.webp"], ["Peças de Carro", "Car Parts", 10, "car_spare_parts_1.webp"]]],
 [50000, 1440, [["Garrafa de Black Pirate", "Black Pirate Bottle", 1, "alcohol_1.webp"], ["Garrafa de Severka", "Severka Bottle", 1, "alcohol_8.webp"], ["Garrafa de Happy Forester", "Happy Forester Bottle", 1, "alcohol_4.webp"], ["Álcool", "Alcohol", 10, "alcohol_box_1.webp"]]],
 [50000, 1458, [["Garrafa de Fine Wine", "Fine Wine Bottle", 1, "alcohol_7.webp"], ["Garrafa de Diamond Breeze", "Diamond Breeze Bottle", 1, "alcohol_3.webp"], ["Garrafa de Omega", "Omega Bottle", 1, "alcohol_9.webp"], ["Álcool", "Alcohol", 10, "alcohol_box_1.webp"]]],
 [50000, 1494, [["Conjunto de Mosquetões", "Carabiner Set", 10, "equip_carbine_1.webp"], ["Fogareiro de Acampamento", "Camping Stove", 1, "burner_1.webp"], ["Isqueiro Snap-Snap", "Snap-Snap Lighter", 1, "lighter_1.webp"], ["Mosquetão de Aço", "Steel Carabiner", 1, "equip_carbine_2.webp"]]],
 [50000, 1506, [["Eletrônicos", "Electronics", 10, "electronics_box_1.webp"], ["Console Key-Ten-Do", "Key-Ten-Do Console", 1, "console_1.webp"], ["Fones de Ouvido MS MIC", "MS MIC Headphones", 1, "headphones_2.webp"], ["Smartphone D-MAX", "D-MAX Smartphone", 1, "phone_2.webp"]]],
 [50000, 1570, [["Kit de Limpeza de Armas", "Gun Cleaning Kit", 1, "weapon_cleaning_1.webp"], ["Graxa para Armas", "Gun Grease", 1, "gun_grease_1.webp"], ["Kit de Pólvora Básica", "Basic Gunpowder Kit", 1, "gunpowder_1.webp"], ["Peças de Arma", "Weapon Parts", 10, "weaponparts_box_1.webp"]]],
 [50000, 1840, [["Giroscópio", "Gyroscope", 1, "weapon_trinket_1.webp"], ["Bússola Moderna", "Modern Compass", 1, "weapon_trinket_4.webp"], ["Faca Colecionável Imperial", "Imperial Collectible Knife", 1, "blade_1.webp"], ["Peças de Arma", "Weapon Parts", 10, "weaponparts_box_1.webp"]]],
 [50000, 2116, [["Ração de Campanha", "Field Ration", 1, "equipment_4.webp"], ["Telêmetro a Laser", "Laser Rangefinder", 1, "equipment_1.webp"], ["Binóculo", "Binoculars", 1, "equipment_2.webp"], ["Conjunto de Mosquetões", "Carabiner Set", 10, "equip_carbine_1.webp"]]],
 [50000, 2548, [["Brincos SUGI", "SUGI Earrings", 1, "earrings_3.webp"], ["Relógio PEGIUET", "PEGIUET Watch", 1, "watch_1.webp"], ["Colar CHIPARDI", "CHIPARDI Necklace", 1, "necklace_5.webp"], ["Bijuterias", "Costume Jewelry", 10, "jewelry_pouch_1.webp"]]],
 [50000, 2578, [["Brincos MAFFI", "MAFFI Earrings", 1, "earrings_4.webp"], ["Anel ALON GIA", "ALON GIA Ring", 1, "ring_1.webp"], ["Colar ALON GIA", "ALON GIA Necklace", 1, "necklace_1.webp"], ["Bijuterias", "Costume Jewelry", 10, "jewelry_pouch_1.webp"]]]
];

Object.assign(EN,{'Coleções':'Collections','Novidades':'News','Ordenar':'Sort','Maior ganho':'Biggest profit','Mais barato de montar':'Cheapest to build','Caixote':'Crate','Todos':'All',
 'Junte o conjunto completo na Mesa de Coleções e troque por um caixote que vale muito mais que os itens soltos.':'Complete a set at the Collection Table and trade it for a crate worth far more than the loose items.',
 'Valores e imagens das coleções: MetaForge. Os valores mudam a cada patch do jogo.':'Collection values and images: MetaForge. Values change with every game patch.',
 'Ganho':'Profit','$500 mil':'$500k','$150 mil':'$150k','$50 mil':'$50k','Itens soltos valem':'Loose items sell for','Caixote de':'Crate worth','itens':'items','coleções':'collections',
 'Caixas de coleção':'Collection boxes','Só estes itens lendários e épicos servem para montar caixa. Clique num item para ver com quais outros ele forma o conjunto.':'Only these legendary and epic items can be used to build a box. Click an item to see which other items complete its set.',
 'Caixa Lendária':'Legendary Box','Caixa Épica':'Epic Box','vale':'worth','conjuntos':'sets','Conjunto':'Set','Lendária · $500 mil':'Legendary · $500k','Épica · $150 mil':'Epic · $150k'});
const NIVEL={500000:'t500',150000:'t150',50000:'t50'};
let cOrd='ganho',cNiv=0;
const TIPO={500000:'Caixa Lendária',150000:'Caixa Épica'};
/* Caixas de coleção: conjuntos na mesma ordem da tela do jogo (prints do Miguel, 14/12/2026). Chave = valor dos itens soltos. */
const CAIXAS=[
 [500000,'Caixa Lendária','⬢',[77732,84592,75460,77660,79762,82806,77390,91282,87464,68830]],
 [150000,'Caixa Épica','◆',[13326,15528,13228,15316,11406,10104,27632,9060,11282,17974]]
];
function renderCaixas(){
 const box=document.getElementById('caixas');box.replaceChildren();
 CAIXAS.forEach(([caixa,nome,sim,ordem])=>{
  const p=el('article','cxp '+NIVEL[caixa]);
  const h=el('div','cxh');
  h.append(el('span','cxb',sim));
  const tt=el('div','cxn');tt.append(el('b','',t(nome)),el('small','',t('vale')+' '+$f(caixa)+' · '+ordem.length+' '+t('conjuntos')));
  h.append(tt);
  const g=el('div','cxsets');
  const vistos=new Map();
  ordem.forEach(soltos=>{
   const col=COLECOES.find(c=>c[0]===caixa&&c[1]===soltos);if(!col)return;
   col[2].forEach(([pt,en,q,img])=>{
    if(vistos.has(pt)){const v=vistos.get(pt);v.q+=q;v.b.textContent='×'+v.q;v.s.append(v.b);return}
    const nome=lang==='en'?en:pt;
    const bt=el('button','cxset');bt.type='button';bt.dataset.alvo='col-'+caixa+'-'+soltos;bt.title=nome;
    const s=el('span','cxi');
    const im=el('img');im.src='img/itens/'+img;im.alt='';im.loading='lazy';im.decoding='async';s.append(im);
    const qb=el('b','cxq','×'+q);if(q>1)s.append(qb);
    bt.append(s,el('span','cxnm',nome));
    vistos.set(pt,{q,b:qb,s});g.append(bt)})});
  tt.lastChild.textContent=t('vale')+' '+$f(caixa)+' · '+vistos.size+' '+t('itens');
  p.append(h,g);box.append(p)});
}
document.getElementById('caixas').addEventListener('click',e=>{
 const b=e.target.closest('button[data-alvo]');if(!b)return;
 let c=document.getElementById(b.dataset.alvo);
 if(!c){cNiv=0;renderColecoes();c=document.getElementById(b.dataset.alvo)}
 if(!c)return;
 c.scrollIntoView({behavior:'smooth',block:'center'});
 c.classList.remove('pisca');void c.offsetWidth;c.classList.add('pisca');
 setTimeout(()=>c.classList.remove('pisca'),2200)});
function renderColecoes(){
 const box=document.getElementById('cols');box.replaceChildren();
 const lista=COLECOES.filter(c=>!cNiv||c[0]===cNiv).slice()
  .sort((a,b)=>cOrd==='ganho'?(b[0]-b[1])-(a[0]-a[1]):a[1]-b[1]);
 lista.forEach(([caixa,soltos,itens])=>{
  const c=el('article','col '+NIVEL[caixa]);
  const h=el('div','colh');
  c.id='col-'+caixa+'-'+soltos;
  const cx=el('div','cx');cx.append(el('small','',t(TIPO[caixa]||'Caixote de')),el('b','',$f(caixa)));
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

Object.assign(EN,{'Início':'Home','Página pensada em ajudar os players do Robrun':'A page made to help Robrun players','Site de fã · não oficial':'Fan site · unofficial','Mini-imperatriz':'Mini Drill','Jogadores online':'Players online','Assaltos':'Heists',
 'ROB RUN é marca da Kefir, sem ligação com este site. Imagens e nomes do jogo são dos seus donos.':'ROB RUN is a trademark of Kefir, not affiliated with this site. Game images and names belong to their owners.',
 'Dados de guias da comunidade:':'Data from community guides:',
 'Sem cookies nem rastreamento.':'No cookies or tracking.'});
/* Fita da tela de início: repete o conteúdo para o giro não ter emenda */
(()=>{const r=document.querySelector('.ini-rolo');if(r){const c=[...r.children];for(let k=0;k<3;k++)c.forEach(n=>r.appendChild(n.cloneNode(true)))}})();
const TELAS={inicio:'Início',chaves:'Chaves',colecoes:'Coleções',novidades:'Novidades',sobre:'Sobre',privacidade:'Privacidade',contato:'Contato'};
function mostrar(v){if(!TELAS[v])v='inicio';document.body.dataset.v=v;document.querySelector('.home').setAttribute('aria-label',t('Início'));
 document.querySelectorAll('.view').forEach(sec=>sec.hidden=sec.id!=='v-'+v);
 document.querySelectorAll('.menu a,.rodape a').forEach(m=>{if(m.dataset.v===v)m.setAttribute('aria-current','page');else m.removeAttribute('aria-current')});
 document.title='Robrun Help · '+t(TELAS[v])}
addEventListener('hashchange',()=>mostrar(location.hash.slice(1)));
if(ler('rh-tema')==='escuro')raiz.dataset.theme='escuro';
if(ler('rh-lang')==='en')lang='en';
render();renderNews();renderColecoes();renderCaixas();mostrar(location.hash.slice(1));
}
