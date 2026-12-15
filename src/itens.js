// Funções puras sobre a lista de itens. Não mexem no DOM, então dá para testar com `npm test`.

// Devolve uma cópia da lista em ordem de data, da mais antiga para a mais nova.
// Não altera a lista original.
export function ordenarPorData(itens) {
  return [...itens].sort((a, b) => a.data.localeCompare(b.data));
}

// Recebe uma data ISO ("2026-12-17" ou "2026-12-17T19:00") e devolve "17/12/2026".
// Lê só a parte da data, sem converter fuso horário, para o dia nunca mudar.
export function formatarData(isoString) {
  const partes = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoString ?? '');
  if (!partes) {
    throw new Error(`Data inválida: ${isoString}`);
  }
  const [, ano, mes, dia] = partes;
  return `${dia}/${mes}/${ano}`;
}
