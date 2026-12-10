#!/usr/bin/env python3
"""Robô de notícias do ROBRUN HELP.

Lê as notícias oficiais do ROB RUN na API pública da Steam (sem chave),
transforma tudo em texto puro e grava news.json para a aba Novidades.

Tradução (opcional): se existir a variável DEEPL_KEY (segredo do GitHub,
nunca no site nem no repositório), o título e o texto ganham uma versão em
português (titulo_pt, texto_pt) pela API do DeepL. Para gastar pouco da cota
grátis, cada notícia é traduzida uma vez só: as traduções já publicadas no
site são reaproveitadas.

Segurança:
- A Steam não pede chave. A chave do DeepL só existe dentro do GitHub Actions.
- Só aceita notícias oficiais (steam_community_announcements) do app certo.
- Remove todo HTML e BBCode: o site recebe só texto puro.
- A URL é montada aqui, sempre em https://store.steampowered.com/.
- Limita tamanho de título e texto e o número de notícias.
"""
import hashlib
import html
import json
import os
import re
import sys
import urllib.request
from datetime import datetime, timezone

try:
    from zoneinfo import ZoneInfo
    FUSO = ZoneInfo("America/Sao_Paulo")
except Exception:  # sem base de fusos: usa UTC
    FUSO = timezone.utc

APP_ID = 4262460
API = ("https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/"
       f"?appid={APP_ID}&count=20&maxlength=0&format=json")
SAIDA = "news.json"
MAX_NOTICIAS = 10
MAX_TITULO = 140
MAX_TEXTO = 1200
MAX_BYTES = 2_000_000  # recusa respostas gigantes
SITE = "https://miguelsteinmetz.github.io/RobRunHelp/news.json"  # traduções já publicadas
DEEPL = "https://api-free.deepl.com/v2/translate"
MAX_TRADUZIR = 6000  # teto de caracteres enviados ao DeepL por rodada

# Posts que não são atualização do jogo ficam de fora da aba Novidades.
NAO_E_UPDATE = re.compile(
    r"steam awards|award|nominat|indica|sale\b|promo|discount|desconto|oferta|festival|next fest|wishlist|giveaway|sorteio",
    re.I,
)


def baixar(url):
    req = urllib.request.Request(url, headers={"User-Agent": "robrun-help-news-bot"})
    with urllib.request.urlopen(req, timeout=20) as r:
        if r.status != 200:
            raise RuntimeError(f"HTTP {r.status}")
        dados = r.read(MAX_BYTES + 1)
    if len(dados) > MAX_BYTES:
        raise RuntimeError("resposta grande demais")
    return json.loads(dados.decode("utf-8"))


def texto_puro(s):
    """Converte o BBCode/HTML da Steam em texto puro (o site mostra só como texto, nunca como HTML)."""
    s = str(s or "")
    # imagens e vídeos: [img]url[/img], [img src="..."][/img], [previewyoutube=...][/previewyoutube]
    s = re.sub(r"\[img\b[^\]]*\].*?\[/img\]", " ", s, flags=re.I | re.S)
    s = re.sub(r"\[img\b[^\]]*\]", " ", s, flags=re.I)
    s = re.sub(r"\[(?:previewyoutube|video)\b[^\]]*\].*?\[/[^\]]*\]", " ", s, flags=re.I | re.S)
    s = re.sub(r"\{STEAM_CLAN_IMAGE\}\S*", " ", s)
    # listas: [*][p]texto[/p][/*] vira "• texto" numa linha só
    s = re.sub(r"\[\*\]\s*(?:\[p\b[^\]]*\]\s*)?", "\n• ", s, flags=re.I)
    s = re.sub(r"\[/\*\]", "\n", s)
    s = re.sub(r"\[/?(?:h\d|p|list|olist|tr|table)\b[^\]]*\]", "\n", s, flags=re.I)
    s = re.sub(r"\[/?[a-z0-9]+(?:[= ][^\]]*)?\]", "", s, flags=re.I)         # resto do BBCode (com ou sem atributos)
    s = re.sub(r"<br\s*/?>|</p>|</li>|</h\d>", "\n", s, flags=re.I)
    s = re.sub(r"<[^>]*>", "", s)                                            # resto do HTML
    s = html.unescape(s)
    s = re.sub(r"<[^>]*>", "", s)                                            # HTML que estava escapado
    s = re.sub(r"\[/?[a-z*][^\]\n]*$", "", s, flags=re.I)                    # tag cortada no fim do texto
    s = "".join(c for c in s if c in "\n\t" or (ord(c) >= 32 and ord(c) != 127))
    s = re.sub(r"[ \t]+", " ", s)
    s = re.sub(r"•[ \t]*\n\s*", "• ", s)                                     # bullet sozinho na linha
    s = re.sub(r"\n[ \t]+", "\n", s)
    s = re.sub(r"\n\s*\n+", "\n\n", s)
    s = re.sub(r"(•[^\n]*)\n\n(?=• )", r"\1\n", s)                       # itens da lista sem linha em branco entre eles
    return s.strip()


def cortar(s, n):
    return s if len(s) <= n else s[: n - 1].rstrip() + "…"


def converter(resposta):
    itens = resposta.get("appnews", {}).get("newsitems", [])
    saida = []
    for n in itens:
        if n.get("feedname") != "steam_community_announcements":
            continue
        if int(n.get("appid", APP_ID)) != APP_ID:
            continue
        gid = str(n.get("gid", ""))
        if not gid.isdigit():
            continue
        if NAO_E_UPDATE.search(str(n.get("title", ""))):
            continue
        # Data da publicação na Steam, no horário de Brasília
        data = datetime.fromtimestamp(int(n.get("date", 0)), tz=timezone.utc).astimezone(FUSO).strftime("%Y-%m-%d")
        saida.append({
            "data": data,
            "url": f"https://store.steampowered.com/news/app/{APP_ID}/view/{gid}",
            "titulo": cortar(texto_puro(n.get("title")), MAX_TITULO) or "Atualização",
            "texto": cortar(texto_puro(n.get("contents")), MAX_TEXTO),
        })
        if len(saida) >= MAX_NOTICIAS:
            break
    return saida


def resumo(*partes):
    return hashlib.sha256("\n".join(partes).encode("utf-8")).hexdigest()[:16]


def traducoes_publicadas():
    """Traduções que já estão no site, por url. Se falhar, começa do zero."""
    try:
        antigas = baixar(SITE)
    except Exception as e:
        print(f"Sem traduções anteriores ({type(e).__name__}).")
        return {}
    guardadas = {}
    if isinstance(antigas, list):
        for n in antigas:
            if (isinstance(n, dict) and isinstance(n.get("url"), str) and isinstance(n.get("orig"), str)
                    and isinstance(n.get("titulo_pt"), str) and isinstance(n.get("texto_pt"), str)):
                guardadas[n["url"]] = n
    return guardadas


def deepl(textos, chave):
    corpo = json.dumps({"text": textos, "source_lang": "EN", "target_lang": "PT-BR"}).encode("utf-8")
    req = urllib.request.Request(DEEPL, data=corpo, method="POST", headers={
        "Authorization": f"DeepL-Auth-Key {chave}",
        "Content-Type": "application/json",
        "User-Agent": "robrun-help-news-bot",
    })
    with urllib.request.urlopen(req, timeout=30) as r:
        dados = json.loads(r.read(MAX_BYTES).decode("utf-8"))
    saida = [str(t.get("text", "")) for t in dados.get("translations", [])]
    if len(saida) != len(textos):
        raise RuntimeError("resposta do DeepL incompleta")
    return saida


def traduzir(noticias):
    chave = os.environ.get("DEEPL_KEY", "").strip()
    if not chave:
        print("Sem DEEPL_KEY: notícias ficam só no original.")
        return
    guardadas = traducoes_publicadas()
    gasto = 0
    for n in noticias:
        n["orig"] = resumo(n["titulo"], n["texto"])
        velha = guardadas.get(n["url"])
        if velha and velha["orig"] == n["orig"]:
            n["titulo_pt"] = cortar(texto_puro(velha["titulo_pt"]), MAX_TITULO)
            n["texto_pt"] = cortar(texto_puro(velha["texto_pt"]), MAX_TEXTO + 200)
            continue
        tamanho = len(n["titulo"]) + len(n["texto"])
        if gasto + tamanho > MAX_TRADUZIR:
            continue  # fica para a próxima rodada
        try:
            titulo, texto = deepl([n["titulo"], n["texto"]], chave)
        except Exception as e:  # nunca mostra a chave nem a resposta inteira
            print(f"Tradução falhou ({type(e).__name__}); seguindo sem ela.")
            return
        gasto += tamanho
        # a resposta também é tratada como dado de fora: vira texto puro e tem tamanho limitado
        n["titulo_pt"] = cortar(texto_puro(titulo), MAX_TITULO)
        n["texto_pt"] = cortar(texto_puro(texto), MAX_TEXTO + 200)
    print(f"Tradução: {gasto} caracteres enviados ao DeepL nesta rodada.")


def main():
    noticias = converter(baixar(API))
    traduzir(noticias)
    if not noticias:
        print("Nenhuma notícia recebida; news.json não foi alterado.")
        return 0
    with open(SAIDA, "w", encoding="utf-8") as f:
        json.dump(noticias, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(f"{len(noticias)} notícias gravadas em {SAIDA}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
