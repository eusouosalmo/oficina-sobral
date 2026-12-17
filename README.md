# oficina-sobral

App construído pela turma da oficina Do Prompt ao Deploy, na Cadeia Criativa de Sobral.

No ar: https://eusouosalmo.github.io/oficina-sobral/

É a agenda cultural de Sobral: os eventos de `dados/itens.json` em cartões, por ordem de data, com filtros. Os eventos são fictícios; os locais existem. A spec e os 9 tickets estão nas issues.

## Rodar

Precisa do Node (versão LTS).

- Testes: `npm test`
- Ver no navegador: `npx serve .` e abrir o endereço que aparecer. Na primeira vez ele baixa o `serve` e pergunta se pode continuar (precisa de internet). Abrir o `index.html` direto como arquivo não funciona.

No Windows, se o PowerShell disser que a execução de scripts está desabilitada, rode uma vez `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` (ou use `npm.cmd test` e `npx.cmd serve .`).

As regras para quem contribui (pessoa ou agente) estão em [AGENTS.md](AGENTS.md).
