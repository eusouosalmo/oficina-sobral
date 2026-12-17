# oficina-sobral

App web pequeno construído pela turma da oficina Do Prompt ao Deploy: a agenda cultural de Sobral, uma página que lista os eventos (fictícios) de `dados/itens.json`, com filtros. A spec e os tickets estão nas issues do GitHub. Cada pull request aceito na `main` é publicado no GitHub Pages.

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
| `src/itens.js` | Funções puras da base (ordenar, formatar). Sem DOM |
| `src/<funcao>.js` | Uma função pura por arquivo, uma por ticket. Sem DOM |
| `src/app.js` | Busca o JSON, aplica os filtros e desenha a agenda. No topo ficam os 9 pontos `// ticket N:` |
| `dados/itens.json` | Os eventos. Cada um tem 7 campos: `titulo`, `data`, `local`, `descricao`, `categoria`, `gratuito`, `preco` (o teste em `test/itens.test.js` confere o formato) |
| `test/` | Testes (`node:test` e `node:assert`). Arquivos de teste terminam em `.test.js`; todo `.js` nesta pasta roda como teste, então utilitários ficam fora dela |
| `.github/workflows/pages.yml` | Roda os testes em todo pull request e publica no GitHub Pages a cada push na `main` |

## Regras

- Trabalhe sempre num branch próprio; nunca faça push direto na `main`.
- Todo ticket entra por um pull request contra a `main`, com `npm test` passando.
- Nada de etapa de build nem de dependência nova sem perguntar antes.
- Os dados ficam em `dados/`.
- Não inclua no pull request arquivos de configuração do seu agente ou das suas skills (por exemplo `.claude/`, `.agents/`, `skills-lock.json`).
- Lógica nova vai numa função pura por arquivo: `src/<funcao>.js`, com o teste em `test/<funcao>.test.js`. Assim cada ticket mexe nos seus próprios arquivos e os pull requests não entram em conflito.
- O `src/app.js` só liga as funções à página. Cada ticket mexe apenas no seu ponto marcado (`// ticket N: ...`): troca a linha provisória pelo import da sua função, sem alterar as linhas em volta (nem as linhas em branco entre os pontos, que evitam conflito entre os pull requests).
