# DolorÔmetro digital

Versão digital do jogo de tabuleiro **DolorÔmetro** (educação em dor, PED · IFRJ/UNISUAM).
Cartas de verdadeiro ou falso em 6 domínios movem um marcador numa escala de dor de 0 a 10.

- **Com o profissional:** ele registra as respostas do paciente ou do grupo (jogadores opcionais, pular, desfazer).
- **Sozinho:** o paciente responde e lê uma explicação após cada carta.
- Resumo final com acertos por domínio, por jogador e afirmativas erradas. Nada é salvo nem enviado.
- Idiomas: português, inglês, espanhol, francês, alemão e italiano (botões no topo; a escolha fica lembrada no navegador).

Página estática em um único arquivo (`index.html`), sem servidor nem dependências.

## Publicar
GitHub Pages: *Settings → Pages → Deploy from a branch → `main` / root*.

## Editar cartas, explicações e traduções
| Arquivo | Conteúdo |
|---|---|
| `dados/cartas.json` | Cartas originais em português (domínio, valor, resposta) |
| `dados/explicacoes.json` | Revisões de texto e explicações em português |
| `traducoes/en.json`, `es.json`, `fr.json`, `de.json`, `it.json` | Cartas e explicações traduzidas: `"ID": [texto, explicação]` |
| `traducoes/ui.json` | Textos das telas nos 6 idiomas |
| `jogo.js`, `template.html` | Lógica e layout do jogo |

1. Edite os arquivos acima.
2. Rode `python3 build.py`: ele gera o `index.html` e acusa carta ou texto faltando em algum idioma.
3. Faça commit de tudo, incluindo o `index.html`.

Ao mudar uma carta ou explicação em português, atualize a mesma carta nos 5 arquivos de tradução.

> As explicações, as 6 revisões de cartas e todas as traduções são rascunho e aguardam validação do PED e revisão por falantes nativos da área da saúde.

## Licença
© 2026 Equipe do PED · Pesquisa em Dor. Distribuído sob a licença
[Creative Commons Atribuição-NãoComercial 4.0 Internacional (CC BY-NC 4.0)](https://creativecommons.org/licenses/by-nc/4.0/deed.pt-br):
uso, cópia, adaptação e redistribuição livres, **com citação da autoria** e **sem fins comerciais**.
Texto completo em [`LICENSE`](LICENSE).

Como citar: *DolorÔmetro digital. Equipe do PED · Pesquisa em Dor, 2026. Licença CC BY-NC 4.0.*
