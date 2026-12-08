# ROBRUN HELP

Site em português com dicas para jogadores do **ROB RUN** (jogo de PC da Kefir, na Steam).
Projeto de fã, sem ligação oficial com a Kefir.

## Como abrir

Abra o `index.html` no navegador. Não precisa instalar nada.

## Estrutura

```
index.html          estrutura da página (sem CSS nem JS dentro)
css/estilo.css      visual (tema claro e escuro)
js/app.js           dados das chaves, coleções, mapa, detalhes, idioma e Novidades
img/chaves/         imagens das chaves (.webp)
img/mapa/           mapa de Looty Bay
img/itens/          ícones dos itens das coleções
fontes/             Anton e Archivo, servidas pelo próprio site (licença OFL)
favicon.svg         ícone da aba
scripts/            robô que busca as notícias da Steam (roda no GitHub)
.github/workflows/  publicação automática no GitHub Pages
```


## Branches e versões

- `main`: versão estável do site (a que vai para o ar).
- `dev`: trabalho do dia a dia. Quando estiver bom, vai para a `main`.
- Saves viram branches `versao-X`: `versao-0.1` (chave roxa) e `versao-0.2` (roxa + lendária, mapa, Novidades).

## Publicação

Cada mudança na `main` publica o site no GitHub Pages. A cada 6 horas o site é publicado de novo com as notícias novas da Steam (`news.json`, gerado na hora e nunca salvo no repositório).

## Regras de segurança

1. Nenhuma senha, token, chave de API ou dado pessoal no código.
2. Nenhuma biblioteca ou script de terceiros sem necessidade.
3. Content-Security-Policy restrita (só o próprio site).
4. Dados externos (ex.: API do MetaForge) sempre tratados como texto, nunca com `innerHTML`.
5. Links externos com `rel="noopener noreferrer"`.
6. Fontes e imagens servidas pelo próprio site.

## Créditos

Algumas informações vêm de guias da comunidade (MetaForge, wikily.gg), com crédito no site.
