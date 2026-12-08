#!/usr/bin/env python3
"""Gera players.json com quantas pessoas estão jogando ROB RUN agora (Steam).

Usa só a biblioteca padrão e a API pública da Steam (sem chave, sem senha).
Formato: {"jogadores": 12345, "hora": "2026-12-08T23:30:00Z"}
Se a Steam falhar, não grava nada (o site esconde o contador).
"""
import json
import sys
import urllib.request
from datetime import datetime, timezone

APP_ID = 4262460
URL = ("https://api.steampowered.com/ISteamUserStats/"
       f"GetNumberOfCurrentPlayers/v1/?appid={APP_ID}")
SAIDA = "players.json"


def main() -> int:
    req = urllib.request.Request(URL, headers={"User-Agent": "robrunhelp-bot"})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            dados = json.loads(r.read(100_000).decode("utf-8"))
    except Exception as e:  # rede, JSON inválido
        print(f"Steam indisponível: {e}", file=sys.stderr)
        return 1
    resp = dados.get("response") if isinstance(dados, dict) else None
    n = resp.get("player_count") if isinstance(resp, dict) else None
    if not isinstance(resp, dict) or resp.get("result") != 1 or not isinstance(n, int) or isinstance(n, bool) or not 0 <= n < 10_000_000:
        print(f"Resposta inesperada da Steam: {dados!r}"[:300], file=sys.stderr)
        return 1
    hora = datetime.now(timezone.utc).replace(microsecond=0).strftime("%Y-%m-%dT%H:%M:%SZ")
    with open(SAIDA, "w", encoding="utf-8") as f:
        json.dump({"jogadores": n, "hora": hora}, f)
    print(f"{n} jogadores às {hora}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
