# ROBRUN HELP

Site em português com dicas para jogadores do **ROB RUN** (jogo de PC da Kefir, na Steam).
Projeto de fã, sem ligação oficial com a Kefir.

## Como abrir

Abra o `index.html` no navegador. Não precisa instalar nada.

## Estrutura

```
index.html        estrutura da página (sem CSS nem JS dentro)
css/estilo.css    visual
js/chaves.js      dados e montagem da tabela de chaves
img/chaves/       imagens das chaves (.webp)
fontes/           Anton e Archivo, servidas pelo próprio site (licença OFL)
favicon.svg       ícone da aba
```


## Branches e versões

- `main`: versão estável do site (a que vai para o ar).
- `dev`: trabalho do dia a dia. Quando estiver bom, vai para a `main`.
- Saves viram branches `versao-X`: `versao-0.1` é a tela Chaves com a chave roxa.

## Regras de segurança

1. Nenhuma senha, token, chave de API ou dado pessoal no código.
2. Nenhuma biblioteca ou script de terceiros sem necessidade.
3. Content-Security-Policy restrita (só o próprio site).
4. Dados externos (ex.: API do MetaForge) sempre tratados como texto, nunca com `innerHTML`.
5. Links externos com `rel="noopener noreferrer"`.
6. Fontes e imagens servidas pelo próprio site.

## Créditos

Algumas informações vêm de guias da comunidade (MetaForge, wikily.gg), com crédito no site.
