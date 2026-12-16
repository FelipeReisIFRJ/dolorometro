"""Gera index.html a partir de template.html + dados/cartas.json + dados/explicacoes.json.
Uso: python3 build.py   (rode na raiz do repositório depois de editar os dados)"""
import json, pathlib
d = pathlib.Path(__file__).resolve().parent
cartas = json.loads((d / "dados/cartas.json").read_text(encoding="utf-8"))["cartas"]
ex = json.loads((d / "dados/explicacoes.json").read_text(encoding="utf-8"))
for c in cartas:
    rev = ex["revisoes"].get(c["id"])
    if rev:
        c["texto_original"], c["texto"], c["resposta"], c["revisada"] = c["texto"], rev["texto"], rev["resposta"], True
    c["explicacao"] = ex["explicacoes"].get(c["id"], "")
faltam = [c["id"] for c in cartas if not c["explicacao"]]
assert not faltam, f"Sem explicação: {faltam}"
html = (d / "template.html").read_text(encoding="utf-8").replace("/*DATA*/", json.dumps(cartas, ensure_ascii=False))
(d / "index.html").write_text(html, encoding="utf-8")
print(len(cartas), "cartas;", sum(1 for c in cartas if c.get("revisada")), "revisadas")
