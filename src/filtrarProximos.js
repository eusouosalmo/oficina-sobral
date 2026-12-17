// Recebe a lista de eventos e "agora" em ISO local ("2026-12-17T10:00") e devolve só os que não passaram.
// Compara as datas como texto ISO, sem converter fuso, como o formatarData faz.
// Evento com hora sai quando a hora passou; evento sem hora ("2026-12-17") fica o dia inteiro.
// Não altera a lista nem os eventos recebidos.
export function filtrarProximos(eventos, agora) {
  return eventos.filter((evento) => evento.data >= agora.slice(0, evento.data.length));
}
