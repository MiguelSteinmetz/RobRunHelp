# ROBRUN HELP

Site em português com dicas para jogadores do **ROB RUN** (jogo de PC da Kefir, na Steam).
Projeto de fã, sem ligação oficial com a Kefir.

## Como abrir

Abra o `index.html` no navegador. Não precisa instalar nada.

## Estrutura

```
index.html          estrutura da página (sem CSS nem JS dentro)
css/estilo.css      visual (tema claro e escuro)
js/app.js           dados das chaves, coleções, mapa, detalhes, idioma, Novidades e contador
img/chaves/         imagens das chaves (.webp)
img/itens/          ícones dos itens das coleções (MetaForge)
img/logo.svg        logo do site
img/inicio/         camadas animadas da tela de início
img/faixa/          ícones da faixa da tela de início
img/mapa/           mapa de Looty Bay
fontes/             Anton e Archivo, servidas pelo próprio site (licença OFL)
favicon.svg         ícone da aba
scripts/            robôs que buscam na Steam as notícias e os jogadores online (rodam no GitHub)
.github/workflows/  publicação automática no GitHub Pages
```


## Branches e versões

- `main`: versão estável do site (a que vai para o ar).
- Saves viram branches `versao-X`: `versao-0.1` (chave roxa) `versao-0.2` (roxa + lendária, mapa, Novidades) `versao-0.3` (Coleções, logo novo, contador de jogadores online) `versao-0.4` (tela de início) e `versao-0.5` (tela de início animada com profundidade).

## Publicação

Cada mudança na `main` publica o site no GitHub Pages. A cada 10 minutos o site é publicado de novo com as notícias da Steam (`news.json`) e o número de jogadores online (`players.json`). Os dois são gerados na hora e nunca salvos no repositório. O GitHub pode atrasar essa rodada alguns minutos.

## Regras de segurança

1. Nenhuma senha, token, chave de API ou dado pessoal no código.
2. Nenhuma biblioteca ou script de terceiros sem necessidade.
3. Content-Security-Policy restrita (só o próprio site).
4. Dados externos (ex.: API do MetaForge) sempre tratados como texto, nunca com `innerHTML`.
5. Links externos com `rel="noopener noreferrer"`.
6. Fontes e imagens servidas pelo próprio site.

## Créditos

Algumas informações vêm de guias da comunidade (MetaForge, wikily.gg), com crédito no site.
