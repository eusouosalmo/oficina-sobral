// Recebe a lista de eventos e devolve um objeto em que cada local é uma chave com a lista dos seus eventos.
// Os eventos de cada local ficam na ordem em que vieram. Não altera a lista nem os eventos recebidos.
export function agruparPorLocal(eventos) {
  const porLocal = {};
  for (const evento of eventos) {
    porLocal[evento.local] ??= [];
    porLocal[evento.local].push(evento);
  }
  return porLocal;
}
