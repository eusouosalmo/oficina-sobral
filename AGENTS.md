# oficina-sobral

App web pequeno construído pela turma da oficina Do Prompt ao Deploy: a agenda cultural de Sobral, uma página que lista os eventos (fictícios) de `dados/itens.json`, com filtros. A spec e os tickets estão nas issues do GitHub. Cada pull request aceito na `main` é publicado no GitHub Pages.

Este arquivo vale para qualquer pessoa ou agente (o `CLAUDE.md` só importa este). Regras em "Obrigatório" valem agora; a seção "Fora de escopo agora" diz o que não fazer e quando isso mudaria.

## Stack

- **Linguagem:** JavaScript moderno em módulos ES nativos (`"type": "module"`), HTML5 e CSS com variáveis. Sem framework, sem etapa de build, sem dependências npm.
- **Runtime:** navegador para o app; Node LTS para os testes (`node:test` e `node:assert/strict`). O CI usa `lts/*`.
- **Arquitetura:** site estático no formato núcleo funcional + casca imperativa. Arquivos `src/*.js` (exceto `app.js`) são o núcleo puro; `src/app.js` é a casca (DOM, `fetch`, formulário de filtros, relógio, erros).
- **Dados:** `dados/itens.json` é a única fonte, somente leitura, servida como arquivo estático. Não há banco, backend, API própria, cache nem fila.
- **Autenticação:** nenhuma. Site público, sem contas e sem dados pessoais.
- **Deploy:** `.github/workflows/pages.yml`. Job `testes` roda `npm test` em todo PR e push; job `deploy` publica a raiz do repositório no GitHub Pages a cada push na `main` (só em repositório público). Sem containers e sem IaC além do workflow.

## Modelo de dados

```
Evento {
  titulo:    string, não vazia
  data:      string ISO local, sem fuso: "AAAA-MM-DD" ou "AAAA-MM-DDTHH:mm"
  local:     string, não vazia
  descricao: string, não vazia
  categoria: "música" | "teatro" | "cinema" | "exposição" | "cultura popular" | "oficina" | "literatura"
  gratuito:  boolean
  preco:     number em reais (>= 0) ou null
}
```

`dados/itens.json` é uma lista de `Evento`, exatamente com esses 7 campos. Os eventos são fictícios (título começa com `[FICTÍCIO]`); os locais existem. O contrato, inclusive a lista de categorias e a validade da data, é verificado pelo último teste de `test/itens.test.js`. O arquivo continua se chamando `itens.json` e as funções da base falam em "itens" (herança do esqueleto); no código novo, chame cada um de `evento`.

## Fluxo de dados

1. O navegador carrega `index.html`, que puxa `estilo.css` e `src/app.js` (módulo, executa depois do HTML).
2. `iniciar()` faz `fetch('dados/itens.json')` com caminho relativo (funciona no subcaminho `/oficina-sobral/` do Pages).
3. Resposta não `ok` lança erro; qualquer exceção na carga cai no `catch` e vira texto visível em `#mensagem` com a classe `erro`. O JSON passa por `ordenarPorData` (devolve cópia, não muta) e fica em `todosOsEventos`.
4. `preencherCategorias` monta o `<select>` com `listarCategorias`; o formulário `#filtros` aparece, e todo `input` nele chama `desenhar()`.
5. `aplicarFiltros` lê o formulário e encadeia as funções dos tickets (categoria, busca, gratuitos, próximos, semana). O relógio entra uma vez só, por `agoraISO(new Date())`, e é passado por parâmetro.
6. `criarCartao` monta cada `<li class="cartao">` com `createElement` e `textContent`: data e horário (`formatarData`, `formatarHorario`) em `<time datetime>`, local, categoria, preço (`formatarPreco`) e descrição.
7. `lista.replaceChildren(...)` desenha tudo de uma vez; `#contagem` mostra o total, `#resumo` a contagem por local (`agruparPorLocal`) e `#mensagem` (`role="status"`) o estado vazio, com texto próprio quando há filtro ativo.

## Arquivos

| Caminho | Papel |
|---|---|
| `index.html` | Estrutura da página: `#filtros` (formulário), `#contagem`, `#resumo`, `#mensagem` (status) e `#lista` (cartões) |
| `estilo.css` | Visual. Cores só por variáveis em `:root`, com paleta clara e escura |
| `src/itens.js` | Funções puras da base: `ordenarPorData`, `formatarData`. Sem DOM |
| `src/agoraISO.js` | Converte um `Date` na data e hora locais no formato dos eventos. Única ponte entre o relógio e o núcleo |
| `src/<funcao>.js` | Uma função pura por arquivo, uma por ticket. Sem DOM |
| `src/app.js` | Casca: busca o JSON, aplica os filtros, desenha a agenda, trata erro. No topo ficam os 9 pontos `// ticket N:` |
| `dados/itens.json` | Os eventos (ver Modelo de dados) |
| `docs/pesquisa-agenda-cultural.md` | Pesquisa que embasou o tema e a proposta dos 9 tickets |
| `test/*.test.js` | Testes (`node:test` e `node:assert/strict`). Todo `.js` nesta pasta roda como teste, então utilitários ficam fora dela |
| `.github/workflows/pages.yml` | CI (testes em PR) e CD (deploy no Pages em push na `main`) |
| `.gitattributes` | Força LF em todos os arquivos |
| `.gitignore` | Ignora `node_modules/` e configuração local de agentes |

## Comandos

- Testes: `npm test` (no PowerShell com scripts bloqueados: `npm.cmd test`, ou rode uma vez `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`).
- Cobertura: `node --test --experimental-test-coverage`.
- Ver no navegador: `npx serve .` e abrir o endereço que ele mostrar. Abrir o `index.html` direto como arquivo não funciona: o navegador bloqueia o `fetch` do JSON e os módulos fora de um servidor.

## Obrigatório

### Fluxo de trabalho

- Trabalhe sempre num branch próprio (`feat/...`, `fix/...`, `docs/...`, `test/...`); nunca faça push direto na `main`.
- Todo ticket entra por um pull request contra a `main`, pequeno, de um ticket só, com `npm test` passando no CI e revisão de outra pessoa antes do merge.
- Os dados ficam em `dados/`.
- Commits no formato Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `ci:`), como no histórico.
- Nada de etapa de build nem de dependência nova (npm, CDN, script de terceiros) sem perguntar antes.
- Não inclua no pull request arquivos de configuração do seu agente ou das suas skills (`.claude/`, `.agents/`, `skills-lock.json`).
- Sem SemVer nem tags: o pacote é `private` e a `main` é a versão publicada. Rollback é `git revert` do commit e novo deploy.

### Arquitetura

- Lógica nova vai numa função pura por arquivo: `src/<funcao>.js`, exportada com o mesmo nome do arquivo, com o teste em `test/<funcao>.test.js`. Assim cada ticket mexe nos seus próprios arquivos e os PRs não entram em conflito.
- Função pura recebe dados e devolve dados. Nunca use `document`, `window`, `fetch`, `localStorage`, `Date.now()` ou `Math.random()` dentro dela: receba o valor por parâmetro (ex.: `filtrarProximos(eventos, agora)`, com `agora` vindo de `agoraISO(new Date())` no `app.js`). Essa é a injeção de dependência do projeto; não crie classes de serviço, containers ou interfaces.
- `src/app.js` só liga as funções à página. Regra de negócio (filtrar, ordenar, calcular, formatar) nunca fica nele. Cada ticket mexe apenas no seu ponto marcado (`// ticket N: ...`): troca a linha provisória pelo import da sua função, sem alterar as linhas em volta (nem as linhas em branco entre os pontos, que evitam conflito entre os pull requests).
- Imports relativos sempre com extensão: `import { x } from './x.js'`.
- Nunca mute argumentos. Copie (`[...itens]`, `{ ...item }`) e prefira `map`, `filter`, `reduce`. `sort` só sobre cópia.
- Composição de funções pequenas, sem classes nem herança. Orientação a objetos só entra se surgir estado com comportamento que a justifique.
- Linguagem ubíqua em português: identificadores, mensagens de erro, nomes de teste e classes CSS usam o vocabulário dos dados (`evento`, `titulo`, `data`, `local`, `descricao`, `categoria`, `gratuito`, `preco`). Se a turma mudar o tema, a renomeação vai num PR próprio.
- Dados ficam em `dados/`. Mudar a forma do `Evento` é mudar o contrato: atualize `dados/itens.json`, o teste de contrato e quem consome, no mesmo PR.
- Datas são strings ISO tratadas como texto. Nunca use `new Date(iso)` para exibir ou comparar o dia (o fuso muda o dia). Comparação com `localeCompare` funciona porque ISO é ordenável; para o dia, use `data.slice(0, 10)`. O instante atual vem só de `agoraISO`.

### Estilo de código

- Código direto e legível, sem abstração prematura, metaprogramação ou camadas de indireção.
- Early return, desestruturação e funções curtas. Elimine condicionais redundantes.
- Ternário para atribuição ou retorno simples em uma linha (`` contagem.textContent = eventos.length === 1 ? '1 evento' : `${eventos.length} eventos` ``). Nunca aninhe ternários.
- `const` por padrão, `let` só quando reatribui, nunca `var`. `function` nomeada nos exports; arrow function em callbacks.
- 2 espaços, aspas simples, ponto e vírgula, vírgula final em listas multilinha, LF. Não há linter: siga o código vizinho.
- Uma linha de comentário acima de cada export dizendo o que recebe e devolve. Fora isso, comente só o porquê (como o comentário de fuso em `formatarData`).

### Programação defensiva e segurança

- Fail fast na fronteira: função que recebe dado externo e não consegue tratá-lo lança `Error` em português com o valor recebido (`Data inválida: ${valor}`). Nunca devolva `null` ou valor padrão em silêncio.
- Tolere `undefined` antes de regex ou métodos de string (`valor ?? ''`), como `formatarData`.
- DOM só com `createElement`, `textContent`, `append`, `replaceChildren`. Nunca `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, `new Function` ou handler inline (`onclick=`). É isso que impede XSS vindo de `dados/`.
- URL vinda de dados só entra em `href` ou `src` se começar com `https:`.
- Nenhum segredo, chave de API ou dado pessoal no repositório. O deploy publica a raiz inteira; num site estático, qualquer chave no front é pública.
- Workflow com menor privilégio: `permissions` declaradas por job, nunca amplie sem motivo escrito no PR.

### Erros, acessibilidade e visual

- Toda falha vira texto visível em `#mensagem` com a classe `erro`. A página nunca fica em branco nem com erro só no console.
- Estado vazio tem mensagem própria, diferente para "agenda vazia" e "nenhum evento com esses filtros".
- HTML semântico: `lang="pt-BR"`, `<time datetime>`, títulos em ordem, `role="status"` para mensagens.
- Cor nova vira variável em `:root` e precisa de valor nas duas paletas (clara e escura) com contraste legível. Classes CSS em português, kebab-case; medidas em `rem`.

### Testes

- TDD: escreva `test/<funcao>.test.js` falhando, implemente, rode `npm test`.
- Cada função pura cobre: caso normal, borda (lista vazia, `undefined`), entrada inválida (`assert.throws`) e não mutação do argumento.
- Nome do teste é uma frase em português que descreve o comportamento (`'ordenarPorData não altera a lista original'`).
- Testes não tocam DOM nem rede; para o relógio, monte o `Date` no teste (`new Date(2026, 11, 17, 19, 30)`). Meta: 100% de linhas e ramos das funções em `src/` (exceto `app.js`), conferida com o comando de cobertura.
- `app.js` não tem teste unitário; `test/app.test.js` só confere que ele não tem erro de sintaxe e que todo import existe. Verifique a mudança no navegador com `npx serve .`, nos temas claro e escuro, com lista cheia, filtros que zeram a lista, agenda vazia e `dados/itens.json` quebrado.

### Antes de abrir o PR

- [ ] `npm test` verde e cobertura das funções novas em 100%.
- [ ] Mudança vista no navegador.
- [ ] Só arquivos do seu ticket no diff; nada de `.claude/` ou similares.
- [ ] Nenhum `innerHTML`, segredo ou dependência nova.

## Fora de escopo agora

Não implemente o que está abaixo. Cada linha diz o que já cobre a necessidade hoje e quando isso mudaria.

| Tema | Hoje | Quando adotar |
|---|---|---|
| Backend, API REST, banco, transações ACID, autenticação | Não existe servidor; dados em JSON estático | Se a turma precisar gravar dados ou ter contas. Aí: contrato da API escrito antes (API First), versão no caminho (`/v1`), validação no servidor, POST/PUT idempotentes, segredos em GitHub Secrets ou variáveis de ambiente (Twelve-Factor) |
| Microsserviços, eventos, CQRS, Event Sourcing, Saga, filas, consistência eventual, CAP | Não há sistema distribuído | Não se aplica a este app |
| Camadas, hexagonal, monólito modular, contextos delimitados | Um único contexto; núcleo puro + casca já separa regra de efeito | Se surgir um segundo assunto independente: `src/<contexto>/` |
| Containers, orquestração, IaC, balanceamento, escalabilidade, cache distribuído | GitHub Pages é CDN estático gerenciado | Só junto com um backend |
| Circuit breaker, rate limiting, retry | Um único `fetch` de arquivo do próprio site | Ao chamar API externa: `AbortController` com timeout e mensagem de falha em `#mensagem`, sem retry agressivo |
| Logs estruturados, métricas, tracing | Erro aparece na página; `console.error` é aceito | Só junto com um backend |
| Feature flags, canary, blue-green | Deploy atômico do Pages; rollback por `git revert` | Se houver público grande e mudança arriscada |
| Backups, recuperação de desastres | O Git é o backup do código e dos dados | Se dados passarem a viver fora do repositório |
| Linter, type-checker | Revisão de código e testes | Com aprovação da turma: `// @ts-check` + JSDoc (sem dependência) antes de ESLint |
| Pin de Actions por SHA, Dependabot | Actions fixadas por versão major | Se o repositório ganhar segredos ou dependências |
