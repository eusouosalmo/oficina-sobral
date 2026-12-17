# Pesquisa: agenda cultural de Sobral, GitHub Actions e 9 tickets

Pesquisa feita em 17/12/2026, com tempo limitado (cerca de 5 minutos para fechar). O que não deu para checar está marcado como **não confirmado**. "Fonte secundária" quer dizer notícia ou blog, não site oficial.

---

## 1. Proposta de 9 tickets

### Antes da oficina (o facilitador faz, num único PR)

Hoje o `src/app.js` **não tem** os pontos `// ticket N:` que o `AGENTS.md` cita. Sem eles, 9 PRs mexendo no mesmo arquivo vão dar conflito. Num PR só, antes da oficina:

1. Trocar o `dados/itens.json` pelo modelo de evento da seção 2. O teste em `test/itens.test.js` continua passando, porque os campos `titulo`, `data`, `local` e `descricao` continuam sendo texto.
2. Criar no `index.html` os controles que os filtros usam: `<select id="categoria">`, `<input id="busca">`, `<input type="checkbox" id="so-gratuitos">` e `<input type="checkbox" id="so-semana">`.
3. Pôr no `src/app.js` os 9 pontos marcados, cada um numa linha própria, dentro de uma função `aplicarFiltros(itens)` (para os filtros) e dentro de `criarCartao(item)` (para a formatação). Assim cada ticket troca só a sua linha.

### Os tickets

Todos seguem o mesmo formato: `src/<funcao>.js` exporta uma função pura (sem DOM), com teste em `test/<funcao>.test.js` (`node:test` + `node:assert/strict`). Nenhuma delas altera a lista que recebe. Critério de aceite comum: `npm test` verde no PR e o check `testes` verde no GitHub.

| # | Arquivo / função | Recebe → devolve | Critério de aceite específico | Ponto em `src/app.js` |
|---|---|---|---|---|
| 1 | `filtrarPorCategoria.js` → `filtrarPorCategoria(eventos, categoria)` | lista, texto → lista | Só os eventos daquela categoria; categoria vazia ou `"todas"` devolve tudo; ignora maiúsculas | `// ticket 1:` em `aplicarFiltros`, lendo `#categoria` |
| 2 | `listarCategorias.js` → `listarCategorias(eventos)` | lista → lista de textos | Categorias sem repetir, em ordem alfabética pt-BR (`localeCompare(…, 'pt-BR')`); lista vazia devolve `[]` | `// ticket 2:` preenche as opções do `#categoria` |
| 3 | `buscarPorTexto.js` → `buscarPorTexto(eventos, termo)` | lista, texto → lista | Procura em título, descrição e local; ignora maiúsculas e acentos (`"sao joao"` acha `"São João"`); termo vazio devolve tudo | `// ticket 3:` em `aplicarFiltros`, lendo `#busca` |
| 4 | `filtrarGratuitos.js` → `filtrarGratuitos(eventos)` | lista → lista | Só os eventos com `gratuito === true` | `// ticket 4:` em `aplicarFiltros`, se `#so-gratuitos` estiver marcado |
| 5 | `filtrarProximos.js` → `filtrarProximos(eventos, agoraISO)` | lista, `"2026-12-17T10:00"` → lista | Tira os eventos que já passaram; o evento de hoje mais tarde continua. A data de "agora" vem por parâmetro, para o teste não depender do relógio | `// ticket 5:` em `aplicarFiltros`, com a data atual em ISO local |
| 6 | `filtrarDaSemana.js` → `filtrarDaSemana(eventos, hojeISO)` | lista, `"2026-12-17"` → lista | Eventos de hoje até hoje + 6 dias, inclusive; testar virada de mês e de ano (28/12 → 03/01) | `// ticket 6:` em `aplicarFiltros`, se `#so-semana` estiver marcado |
| 7 | `formatarHorario.js` → `formatarHorario(isoString)` | `"2026-12-20T19:30"` → `"19h30"` | `"T19:00"` vira `"19h"`; data sem hora devolve `""`; não converte fuso (lê o texto, como o `formatarData`) | `// ticket 7:` em `criarCartao`, ao lado da data |
| 8 | `formatarPreco.js` → `formatarPreco(evento)` | evento → texto | `gratuito: true` dá `"Gratuito"`; `preco: 20` dá `"R$ 20,00"` (`Intl.NumberFormat('pt-BR', {style:'currency', currency:'BRL'})`); sem preço dá `"Preço a confirmar"` | `// ticket 8:` em `criarCartao`, nos detalhes |
| 9 | `agruparPorLocal.js` → `agruparPorLocal(eventos)` | lista → `{ [local]: lista }` | Cada local vira uma chave com os seus eventos, na ordem em que vieram; lista vazia dá `{}` | `// ticket 9:` mostra quantos eventos cada local tem, numa linha de resumo |

Observação: com Node 20 ou mais novo, o `Intl` já vem com os dados de pt-BR completos; o `lts/*` do workflow atende.

---

## 2. Modelo de dados de um evento (`dados/itens.json`)

Mantém os 4 campos que o teste já exige e acrescenta 4.

| Campo | Tipo | Exemplo | Observação |
|---|---|---|---|
| `titulo` | texto | `"Noite de forró pé de serra"` | obrigatório |
| `data` | texto ISO local | `"2026-12-20T19:00"` | obrigatório; sem fuso, para o dia não mudar (`formatarData` já lê assim) |
| `local` | texto | `"Theatro São João"` | obrigatório |
| `descricao` | texto | frase curta | obrigatório |
| `categoria` | texto | `"música"`, `"teatro"`, `"cinema"`, `"exposição"`, `"cultura popular"`, `"oficina"`, `"literatura"` | lista fechada combinada pela turma |
| `gratuito` | booleano | `true` | |
| `preco` | número ou `null` | `20` | em reais; `null` quando gratuito ou a confirmar |
| `link` | texto ou `null` | `"https://…"` | página do evento ou do ingresso |

### Exemplos (TODOS FICTÍCIOS)

Os eventos abaixo **são inventados** para teste; os **locais existem** e foram conferidos (fontes na seção 4).

```json
[
  {
    "titulo": "[FICTÍCIO] Concerto de fim de ano da Orquestra Jovem",
    "data": "2026-12-20T19:00",
    "local": "Theatro São João",
    "descricao": "Evento fictício de exemplo: repertório natalino e música nordestina.",
    "categoria": "música",
    "gratuito": true,
    "preco": null,
    "link": null
  },
  {
    "titulo": "[FICTÍCIO] Sessão de curtas cearenses",
    "data": "2026-12-22T18:30",
    "local": "Casa da Cultura de Sobral (Sala de cinema Falb Rangel)",
    "descricao": "Evento fictício de exemplo: curtas de realizadores do interior, com conversa no fim.",
    "categoria": "cinema",
    "gratuito": true,
    "preco": null,
    "link": null
  },
  {
    "titulo": "[FICTÍCIO] Visita guiada: o eclipse de 1919",
    "data": "2026-12-27T09:00",
    "local": "Museu do Eclipse",
    "descricao": "Evento fictício de exemplo: visita mediada sobre a observação que testou a relatividade.",
    "categoria": "exposição",
    "gratuito": true,
    "preco": null,
    "link": null
  },
  {
    "titulo": "[FICTÍCIO] Encontro de bois e reisados do bairro",
    "data": "2027-01-06T18:00",
    "local": "Boulevard do Arco Nossa Senhora de Fátima",
    "descricao": "Evento fictício de exemplo: apresentação de grupos do ciclo natalino no Dia de Reis.",
    "categoria": "cultura popular",
    "gratuito": true,
    "preco": null,
    "link": null
  },
  {
    "titulo": "[FICTÍCIO] Oficina de cerâmica abstrata",
    "data": "2027-01-09T14:00",
    "local": "Museu Madi Sobral",
    "descricao": "Evento fictício de exemplo: oficina inspirada no acervo do movimento Madi.",
    "categoria": "oficina",
    "gratuito": false,
    "preco": 30,
    "link": null
  },
  {
    "titulo": "[FICTÍCIO] Peça infantil: O menino e o rio Acaraú",
    "data": "2027-01-16T16:00",
    "local": "Teatro Apolo",
    "descricao": "Evento fictício de exemplo: espetáculo para crianças sobre a história da cidade.",
    "categoria": "teatro",
    "gratuito": false,
    "preco": 20,
    "link": null
  },
  {
    "titulo": "[FICTÍCIO] Clube de leitura: autores sobralenses",
    "data": "2027-01-21T19:00",
    "local": "Biblioteca Municipal Lustosa da Costa",
    "descricao": "Evento fictício de exemplo: conversa mensal sobre um livro de autor da região.",
    "categoria": "literatura",
    "gratuito": true,
    "preco": null,
    "link": null
  },
  {
    "titulo": "[FICTÍCIO] Feira de economia criativa",
    "data": "2027-01-30T17:00",
    "local": "Cadeia Criativa de Sobral",
    "descricao": "Evento fictício de exemplo: artesanato, moda e design de produtores locais.",
    "categoria": "feira",
    "gratuito": true,
    "preco": null,
    "link": null
  }
]
```

### Quem usaria e para quê

- Morador e estudante (UVA, UFC Sobral, IFCE): "o que tem de graça esta semana?" (tickets 4, 6).
- Visitante e turista do Centro Histórico: "o que tem perto, em qual museu ou teatro?" (tickets 3, 9).
- Artista, produtor e coletivo: divulgar o evento num lugar só (hoje a informação fica espalhada em redes sociais e notícias da Prefeitura).
- Escolas e famílias: filtrar por categoria (teatro infantil, oficinas) (tickets 1, 2).

### Fonte de dados aberta: Mapa Cultural do Ceará

- O Mapa Cultural do Ceará (plataforma Mapas Culturais) tem API pública, sem chave, e **responde com `Access-Control-Allow-Origin: *`** (testado), então dá para chamar com `fetch` direto do navegador, sem backend.
- Espaços de Sobral: `https://mapacultural.secult.ce.gov.br/api/space/find?@select=id,name,endereco&En_Municipio=EQ(Sobral)&@limit=100` (testado: 82 espaços).
- Agenda: `https://mapacultural.secult.ce.gov.br/api/event/findOccurrences?@from=2026-12-17&@to=2026-12-31&@select=id,name,rule&space:En_Municipio=EQ(Sobral)` (endpoint testado e funcionando para o estado todo).
- **Problema:** em 2026 a API devolveu **0 ocorrências em espaços de Sobral** (8.813 no estado). Ou seja, a agenda real de Sobral não está sendo cadastrada ali. Serve para a lista de espaços, não para os eventos.
- Documentação: o código e as notas da API ficam no repositório oficial [mapasculturais/mapasculturais](https://github.com/mapasculturais/mapasculturais) (endpoint documentado em `src/core/Controllers/Event.php`, `@api {all} /api/event/findOccurrences`).
- Sobral teve um Mapa Cultural próprio (`cultura.sobral.ce.gov.br`, aparece em links de PDFs antigos), mas o domínio **não resolve** hoje (testado em 17/12/2026).
- `agenda.sobral.ce.gov.br` existe, mas é "Agenda Institucional" com login, não agenda cultural.
- Recomendação para a oficina: dados manuais em `dados/itens.json`. Ler a API seria um ticket extra, fora dos 9, porque muda o `app.js` e cria dependência de rede nos testes.

---

## 3. GitHub Actions e deploy no GitHub Pages

### Conceitos (fonte: [Understand GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions))

- **Workflow**: processo automático em YAML, guardado em `.github/workflows/`. Aqui: `.github/workflows/pages.yml`.
- **Evento**: o que dispara o workflow (`push`, `pull_request`, `workflow_dispatch` para rodar à mão).
- **Job**: conjunto de passos que roda numa mesma máquina. Aqui: `testes` e `deploy`; `needs: testes` faz o deploy esperar os testes.
- **Step**: um comando (`run: npm test`) ou uma action (`uses: …`).
- **Runner**: a máquina que executa o job (`ubuntu-latest`, da GitHub).
- **Action**: bloco reutilizável, como `actions/checkout`.

### Deploy no Pages por Actions

- Em Settings → Pages → Build and deployment, a fonte tem de ser **GitHub Actions** ([docs](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)). **No repo já está assim** (`build_type: workflow`, conferido pela API; site em `https://eusouosalmo.github.io/oficina-sobral/`).
- O job de deploy precisa de `pages: write` (criar o deploy) e `id-token: write` (token OIDC que prova de onde vem o deploy) ([README do deploy-pages](https://github.com/actions/deploy-pages)).
- O environment `github-pages` é criado sozinho, e a GitHub recomenda deixar só o branch padrão publicar nele ([docs](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)). No repo, só `main` pode publicar (conferido).
- `concurrency: group: pages` + `cancel-in-progress: false`: um deploy por vez, sem cancelar o que já começou (igual ao modelo oficial [starter-workflows/pages/static.yml](https://github.com/actions/starter-workflows/blob/main/pages/static.yml)).

| Action | O que faz | Versão atual (releases, 17/12/2026) |
|---|---|---|
| [actions/checkout](https://github.com/actions/checkout) | Baixa o código do repo no runner | v7.0.1 |
| [actions/setup-node](https://github.com/actions/setup-node) | Instala o Node (aqui `lts/*`) | v7.2.0 |
| [actions/configure-pages](https://github.com/actions/configure-pages) | Lê a configuração do Pages e devolve dados do site; não liga o Pages sozinho (o `enablement` exige outro token) | v6.0.0 |
| [actions/upload-pages-artifact](https://github.com/actions/upload-pages-artifact) | Empacota a pasta em `.tar` e sobe como artefato `github-pages`; exclui `.git`, `.github` e arquivos ocultos | v5.0.1 |
| [actions/deploy-pages](https://github.com/actions/deploy-pages) | Publica o artefato no Pages e devolve `page_url` | v5.0.1 |

### PRs, forks e quem contribui

- O evento `pull_request` testa o **commit de merge** do PR com a `main` ([docs](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows)).
- PR vindo de fork: o `GITHUB_TOKEN` fica só leitura e os secrets não são passados (mesma fonte). E o PR de quem contribui pela primeira vez precisa que um mantenedor clique em "Approve workflows to run" ([docs](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/approve-runs-from-forks)). No repo, a política é `first_time_contributors` (conferido).
- **Recomendação: colaboradores, não forks.** Com colaborador o check roda sozinho, sem aprovação manual, e todo mundo trabalha no mesmo repo com branch próprio. O repo já tem 10 colaboradores com `write` (conferido pela API). Como o ruleset exige PR, eles não conseguem dar push direto na `main`.
- O workflow não usa secrets, então o fork também funcionaria; o custo seria o clique de aprovação para cada primeira contribuição.

### Exigir testes verdes antes do merge

- Ruleset ou branch protection com **"Require status checks to pass"** e o check `testes` ([docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)). O nome do job deve ser único entre os workflows ([docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)); `testes` é.
- "Require branches to be up to date" vem ligado por padrão (mesma fonte). Com 9 PRs ao mesmo tempo isso obriga cada um a atualizar o branch antes do merge. Para a oficina, **deixe desligado**.
- No repo existe o ruleset "main exige PR" (PR obrigatório, sem force push, sem apagar a `main`, admin pode furar). **Ele não exige o check `testes`**, então hoje um PR vermelho pode ser mergeado.

### Limites do plano gratuito

- Actions em repo público com runners padrão: **grátis** ([docs](https://docs.github.com/en/actions/concepts/billing-and-usage)). Free: até 20 jobs ao mesmo tempo e 6 h por job ([docs](https://docs.github.com/en/actions/reference/limits)). 9 PRs ao mesmo tempo cabem.
- Pages: site publicado de até 1 GB, deploy com limite de 10 min, banda "soft" de 100 GB/mês. O limite de 10 builds/hora **não vale** para deploy por workflow próprio ([docs](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)).
- No GitHub Free, o Pages só funciona em repo **público** ([GitHub's plans](https://docs.github.com/en/get-started/learning-about-github/githubs-plans)). O repo é público.

### Revisão do `.github/workflows/pages.yml`

O arquivo está correto e atualizado: as versões batem com as últimas releases (tabela acima), as permissões são as que o README do `deploy-pages` pede, e ele segue o modelo oficial `static.yml`. Os 3 últimos runs na `main` foram verdes (jobs `testes` e `deploy`). Problemas concretos:

1. **O check de testes não bloqueia o merge.** O problema está no ruleset, não no arquivo: falta a regra "Require status checks to pass" com `testes` (ver acima). É o item mais importante para a oficina.
2. **`workflow_dispatch` num branch que não é a `main` tenta publicar e fica vermelho.** O `if` só exclui `pull_request`; o environment só aceita `main` (conferido), então o deploy é recusado. Correção: `if: github.ref == 'refs/heads/main' && github.event.repository.private == false`. Fonte: política de branch do environment ([docs](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)).
3. **`path: '.'` publica o repo inteiro**, inclusive `test/`, `AGENTS.md` e `package.json`. Não quebra nada (pastas ocultas como `.claude/` e `.agents/` ficam de fora pelo `--exclude=.[^/]*` do [action.yml](https://github.com/actions/upload-pages-artifact/blob/main/action.yml)), e é o que o modelo oficial faz. Só fica registrado.
4. Opcional: sem `concurrency` no job `testes`, cada push novo num PR deixa rodando o teste do push anterior. Dá para pôr `concurrency: { group: testes-${{ github.ref }}, cancel-in-progress: true }`. É só otimização.

### Passo a passo do dia

**Antes (facilitador):**
1. No ruleset "main exige PR": adicionar "Require status checks to pass" → `testes`, com "up to date" desligado.
2. Fazer o PR de preparação da seção 1 (dados novos, controles no HTML, pontos `// ticket N:`).
3. (Opcional) aplicar a correção do item 2 da revisão.
4. Conferir se os 9 participantes aceitaram o convite de colaborador.

**Cada participante:**
1. `git clone` → `git switch -c ticket-N-nome-da-funcao`.
2. Criar `src/<funcao>.js` e `test/<funcao>.test.js`; rodar `npm test`; ver no navegador com `npx serve .`.
3. Trocar só a linha `// ticket N:` no `src/app.js`.
4. `git push -u origin ticket-N-…` → abrir PR contra a `main`, sem `.claude/`, `.agents/` nem `skills-lock.json`.
5. Esperar o check `testes` ficar verde → merge.
6. O push na `main` dispara o job `deploy`; em cerca de 1 minuto o site atualiza. Se a `main` mudou antes do merge, rodar `git pull origin main` no branch e enviar de novo.

---

## 4. Sobral: o que foi confirmado

- **Cadeia Criativa de Sobral** (onde a oficina acontece, segundo o `index.html`): é um centro de inovação e economia criativa no prédio histórico da antiga Cadeia Pública, restaurado a partir de 2022 pela Prefeitura em parceria com o Governo do Ceará ([Prefeitura](https://www.sobral.ce.gov.br/informes/principais/prefeito-ivo-gomes-autoriza-inicio-das-obras-de-construcao-da-cadeia-criativa-de-sobral)). Foi inaugurado em 06/12/2024 e abriga o Sebraelab da região Norte ([Agência Sebrae](https://ce.agenciasebrae.com.br/inovacao-e-tecnologia/superintendente-do-sebrae-ce-participa-da-inauguracao-da-cadeia-criativa-em-sobral/)). Parceiros citados: IFCE, UFC, Uninta, UVA, Faculdade Luciano Feijão, Finep (fonte secundária: [O Povo](https://blogs.opovo.com.br/papodenegocios/2024/12/09/recem-inaugurada-cadeia-criativa-fortalece-inovacao-em-sobral-com-apoio-do-sebrae/)).
  - O valor investido diverge entre as fontes: cerca de R$ 7,3 mi no anúncio da obra (Prefeitura) e mais de R$ 10 mi na inauguração (Sebrae).
  - Seleção de pessoal em 2026 pela Secretaria do Trabalho e Desenvolvimento Econômico (STDE): só fonte secundária ([QConcursos](https://folha.qconcursos.com/n/prefeitura-de-sobral-ce-abre-processo-seletivo-para-centro-de-inovacao)).
  - Endereço (Rua Desembargador Moreira da Rocha, 1030, Centro): só fonte secundária (página de evento no Doity). **Não confirmado** em fonte oficial.
  - Quem faz a gestão do espaço como um todo: **não confirmado**.
- **Secretaria responsável pela cultura:** hoje é a Secretaria da Juventude e Cultura (SEJUC), em [sejuc.sobral.ce.gov.br](https://sejuc.sobral.ce.gov.br/) (o antigo `secult.sobral.ce.gov.br` redireciona para lá).
- **Equipamentos** (páginas da SEJUC e cadastro no [Mapa Cultural do Ceará](https://mapacultural.secult.ce.gov.br)):
  - [Theatro São João](https://sejuc.sobral.ce.gov.br/equipamentos/theatro-sao-joao): inaugurado em 26/09/1880, tombado pelo IPHAN em 1983 e restaurado entre 2000 e 2004. Fica na Praça São João, 156, Centro.
  - [Casa da Cultura](https://sejuc.sobral.ce.gov.br/equipamentos/casa-da-cultura): inaugurada em 1998, com galeria e a sala de cinema Falb Rangel.
  - [Casa do Capitão-Mor](https://sejuc.sobral.ce.gov.br/equipamentos/casa-do-capitao-mor): centro de referência do patrimônio, aberto em 2007.
  - [Museu Madi](https://sejuc.sobral.ce.gov.br/equipamentos/museu-madi): aberto em 05/07/2005, na Travessa Adriano Dias, 181.
  - Museu do Eclipse: criado em 1999 pelo eclipse de 29/05/1919, na Praça do Patrocínio (fonte: Mapa Cultural).
  - Biblioteca Municipal Lustosa da Costa e Escola de Música de Sobral (fonte: Mapa Cultural).
  - Teatro Apolo: reinaugurado com o IPHAN (PAC Cidades Históricas), vai abrigar uma escola de artes da SEJUC ([SEJUC](https://sejuc.sobral.ce.gov.br/noticias/principais/312-equipamento-historico-volta-a-receber-atividades-culturais-e-passa-a-abrigar-escola-de-artes-voltada-para-criancas-e-adolescentes)).
- **ECOA:** é o Instituto Escola de Cultura, Comunicação, Ofícios e Artes, com sede na R. Conselheiro Rodrigues Júnior, 5 (fonte: Mapa Cultural). Documentos municipais citam um contrato de gestão de equipamentos com a Prefeitura desde 2011; se ele está em vigor hoje, **não confirmado**. **Atenção:** o domínio antigo `ecoasobral.org` hoje mostra um site de apostas; não use esse link.
- **Centro Histórico:** o Conjunto Arquitetônico e Urbanístico foi tombado pelo IPHAN em 1999 (a inscrição no Livro do Tombo aparece como 2000 em outra página do IPHAN). As normas de preservação saíram na Portaria 243/2025 ([IPHAN](https://www.gov.br/iphan/pt-br/assuntos/noticias/publicada-norma-de-preservacao-do-conjunto-arquitetonico-e-urbanistico-de-sobral-ce)).
- **Eventos recorrentes confirmados pela SEJUC:**
  - [Festival de Quadrilhas do São João 2026](https://sejuc.sobral.ce.gov.br/noticias/principais/310-festival-de-quadrilhas-do-sao-joao-de-sobral-2026-reune-maior-investimento-da-historia-e-amplia-incentivo-a-cultura-junina).
  - [Encontro de Bois e Reisados 2026](https://sejuc.sobral.ce.gov.br/noticias/principais/308-prefeitura-de-sobral-da-continuidade-ao-encontro-de-bois-e-reisados-nesta-quarta-28-e-quinta-feira-29), no Boulevard do Arco Nossa Senhora de Fátima.
  - Editais da PNAB, com o 2º ciclo até 2027 ([SEJUC](https://sejuc.sobral.ce.gov.br/noticias/principais/314-sobral-se-prepara-para-novo-ciclo-da-politica-nacional-aldir-blanc-com-ampliacao-das-oportunidades-para-a-cultura)).
  - Festivais do aniversário da cidade (Festival Internacional de Orquestra de Jovens, Festival Internacional de Teatro Infantil): só fonte secundária (Diário do Nordeste).
- **Universidades:** [UVA](https://www.uva.ce.gov.br/), [UFC Sobral](https://sobral.ufc.br/) e [IFCE Sobral](https://portal.ifce.edu.br/campus/sobral/) têm sites oficiais ativos.
- **População:** 203.023 habitantes no Censo 2022 e estimativa de 217.690 em 2026 (API de dados do IBGE, município 2312908).

### Não confirmado

- **Museu Dom José:** só fontes secundárias e acadêmicas (seria da Diocese de Sobral). Não está na página de equipamentos da SEJUC e não foi usado nos exemplos.
- Endereço oficial e gestor da Cadeia Criativa; valor final do investimento.
- Contrato atual do ECOA com a Prefeitura.
- Datas de publicação das notícias da SEJUC (as páginas não mostram data).
- Calendário oficial de festivais de 2027.
- Programa formal chamado "cadeia criativa" além do prédio/centro de inovação: não foi encontrado; o termo se refere ao espaço.
