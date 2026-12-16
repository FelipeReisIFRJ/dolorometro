# DolorÔmetro digital

Versão digital do jogo de tabuleiro **DolorÔmetro** (educação em dor, PED · IFRJ/UNISUAM).
Cartas de verdadeiro ou falso em 6 domínios movem um marcador numa escala de dor de 0 a 10.

- **Com o profissional:** ele registra as respostas do paciente ou do grupo (jogadores opcionais, pular, desfazer).
- **Sozinho:** o paciente responde e lê uma explicação após cada carta.
- Resumo final com acertos por domínio, por jogador e afirmativas erradas. Nada é salvo nem enviado.

Página estática em um único arquivo (`index.html`), sem servidor nem dependências.

## Publicar
GitHub Pages: *Settings → Pages → Deploy from a branch → `main` / root*.

## Editar cartas e explicações
1. Edite `dados/cartas.json` (texto original das cartas) e `dados/explicacoes.json` (revisões de texto e explicações).
2. Rode `python3 build.py` para gerar o `index.html`.
3. Faça commit dos dados e do `index.html`.

> As explicações e as 6 revisões de cartas em `dados/explicacoes.json` são rascunho e aguardam validação do PED.
