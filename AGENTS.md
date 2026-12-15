# oficina-sobral

App web pequeno construído pela turma da oficina Do Prompt ao Deploy. Hoje é uma página que lista "itens" lidos de `dados/itens.json`; o tema do app é decidido pela turma. Cada pull request aceito na `main` é publicado no GitHub Pages.

HTML, CSS e JavaScript puros (módulos ES), sem etapa de build e sem dependências npm.

## Comandos

- Testes: `npm test` (usa o executor de testes do próprio Node, `node --test`).
- Ver no navegador: `npx serve .` e abrir o endereço que ele mostrar (por exemplo `http://localhost:3000`).
  Abrir o `index.html` direto como arquivo não funciona: o navegador bloqueia o `fetch` do JSON e os módulos JavaScript fora de um servidor.

## Pastas

| Caminho | O que é |
|---|---|
| `index.html` | A página |
| `estilo.css` | O visual |
| `src/itens.js` | Funções puras sobre os itens (ordenar, formatar). Sem DOM |
| `src/app.js` | Busca o JSON, usa `itens.js` e desenha a lista na página |
| `dados/itens.json` | Os dados do app |
| `test/` | Testes (`node:test` e `node:assert`) |
| `.github/workflows/pages.yml` | Roda os testes e publica no GitHub Pages a cada push na `main` |

## Regras

- Todo ticket entra por um pull request contra a `main`, com `npm test` passando.
- Nada de etapa de build nem de dependência nova sem perguntar antes.
- Os dados ficam em `dados/`.
- Lógica vai em funções puras em `src/itens.js`, cada uma com teste em `test/`. O `src/app.js` só liga essas funções à página.
