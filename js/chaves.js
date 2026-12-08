// ROBRUN HELP: tabela da chave roxa.
// Segurança: a tabela é montada só com createElement/textContent (nunca innerHTML).
'use strict';

const PASTA_IMG = 'img/chaves/';
const MAX = 2; // maior número de mini-imperatrizes da tabela (quantidade de pinos)

// [nome, detalhe, mini-imperatrizes, [[arquivo, descrição], ...]]
const CHAVES = [
  ['Chave do Quarto', 'Loja de Conveniência', 1, [['ChaveCovenienciaRoxa.webp', 'Loja de conveniência do Recanto do Sol'], ['ChaveCovenienciaCentroRoxa.webp', 'Loja de conveniência do centro']]],
  ['Chave das Farmácias', '', 1, [['ChaveFarmaciaRoxa.webp', 'Farmácia do Recanto do Sol'], ['ChaveFarmaciaCentroRoxa.webp', 'Farmácia do centro']]],
  ['Chave dos Hotéis', '', 2, [['ChaveHoteisRoxa.webp', 'Hotéis']]],
  ['Chave do Posto de Gasolina', '', 2, [['ChavePostodeGasolinaRoxa.webp', 'Posto de gasolina']]],
  ['Chave das Lojas de Armas', 'São 2 lojas: 2 mini-imperatrizes em cada uma', 2, [['ChaveLojaArmasRoxa.webp', 'Lojas de armas']]],
  ['Chave das Mansões', '', 2, [['ChaveMassoesRoxa.webp', 'Mansões']]],
  ['Chave da Loja de Equipamentos', '', 2, [['ChaveLojaEquipamentosRoxa.webp', 'Loja de equipamentos do Recanto do Sol'], ['ChaveLojadeEquipamentosCentroRoxa.webp', 'Loja de equipamentos do centro']]]
];

// Cria um elemento com classe e texto opcionais. O texto entra sempre como texto puro.
function el(tag, classe, texto) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto !== undefined) e.textContent = texto;
  return e;
}

function linha([nome, detalhe, qtd, imagens]) {
  const tr = el('tr');

  // Coluna 1: imagens + nome
  const td1 = el('td');
  const kc = el('div', 'kc');
  const imgs = el('div', 'imgs');
  for (const [arquivo, desc] of imagens) {
    const img = el('img');
    img.src = PASTA_IMG + arquivo;
    img.alt = desc;
    img.title = desc;
    img.width = 72;
    img.height = 68;
    img.loading = 'lazy';
    img.decoding = 'async';
    imgs.append(img);
  }
  const nm = el('div', 'nm', nome);
  if (detalhe) nm.append(el('small', '', detalhe));
  if (imagens.length > 1) nm.append(el('small', '', '2 versões: Recanto do Sol e Centro'));
  kc.append(imgs, nm);
  td1.append(kc);

  // Coluna 2: pinos + número
  const td2 = el('td');
  const q = el('span', 'q');
  const pins = el('span', 'pins');
  pins.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < MAX; i++) pins.append(el('i', i < qtd ? 'on' : ''));
  q.append(pins, el('span', 'n', String(qtd)), el('span', 'u', qtd > 1 ? 'mini-imperatrizes' : 'mini-imperatriz'));
  td2.append(q);

  tr.append(td1, td2);
  return tr;
}

document.getElementById('rows').replaceChildren(...CHAVES.map(linha));
