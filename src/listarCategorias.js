// Recebe a lista de eventos e devolve os nomes das categorias, sem repetição e em ordem alfabética do português.
// Não altera a lista original.
export function listarCategorias(eventos) {
  const categorias = new Set(eventos.map((evento) => evento.categoria));
  return [...categorias].sort((a, b) => a.localeCompare(b, 'pt-BR'));
}
