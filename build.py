"""Gera index.html a partir de template.html + jogo.js + dados.
Uso: python3 build.py   (na pasta do projeto, depois de editar qualquer arquivo de dados)

dados/cartas.json        cartas originais em português (domínio, valor, resposta)
dados/explicacoes.json   revisões de texto e explicações em português
traducoes/ui.json        textos da interface nos 5 idiomas
traducoes/<xx>.json      cartas e explicações traduzidas: {"ID": [texto, explicação]}
"""
import json, pathlib
d = pathlib.Path(__file__).resolve().parent
ler = lambda p: json.loads((d / p).read_text(encoding="utf-8"))
cartas = ler("dados/cartas.json")["cartas"]
ex = ler("dados/explicacoes.json")
ui = ler("traducoes/ui.json")
trad = {l: ler(f"traducoes/{l}.json") for l in ui if l != "pt"}

saida, erros = [], []
for c in cartas:
    rev = ex["revisoes"].get(c["id"])
    texto, resp = (rev["texto"], rev["resposta"]) if rev else (c["texto"], c["resposta"])
    t = {"pt": [texto, ex["explicacoes"].get(c["id"], "")]}
    for l, tr in trad.items():
        if c["id"] in tr: t[l] = tr[c["id"]]
        else: erros.append(f"{l}:{c['id']}")
    if not t["pt"][1]: erros.append(f"pt-explicacao:{c['id']}")
    saida.append({"id": c["id"], "dominio": c["dominio"], "valor": c["valor"], "resposta": resp, "t": t})
for l in ui:  # chaves da interface iguais em todos os idiomas
    falta = set(ui["pt"]) - set(ui[l])
    if falta: erros.append(f"ui-{l}: {sorted(falta)}")
assert not erros, "Faltando: " + ", ".join(erros)

js = (d / "jogo.js").read_text(encoding="utf-8") \
    .replace("/*DATA*/", json.dumps(saida, ensure_ascii=False)) \
    .replace("/*UI*/", json.dumps(ui, ensure_ascii=False))
html = (d / "template.html").read_text(encoding="utf-8").replace("/*SCRIPT*/", js)
(d / "index.html").write_text(html, encoding="utf-8")
print(f"{len(saida)} cartas · idiomas: {', '.join(ui)} · {len(html)//1024} KB")
