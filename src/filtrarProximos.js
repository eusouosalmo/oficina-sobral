// Recebe a lista e o "agora" em ISO local ("2026-12-17T10:00") e devolve os eventos que ainda não passaram, sem converter fuso.
export function filtrarProximos(eventos, agora) {
  if (!/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(agora ?? '')) {
    throw new Error(`Agora inválido: ${agora}`);
  }
  return eventos.filter((evento) => evento.data >= agora.slice(0, evento.data.length));
}
