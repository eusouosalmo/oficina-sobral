// Recebe a lista de eventos e "agora" em ISO local ("2026-12-17T10:00") e devolve só os que não passaram.
// Trata as datas como texto ISO local, sem converter fuso, como o agoraISO e o formatarData.
// Evento com hora sai quando a hora passou; evento sem hora ("2026-12-17") fica o dia inteiro.
// Não altera a lista nem os eventos recebidos.
export function filtrarProximos(eventos, agora) {
  return eventos.filter((evento) => {
    // Corta "agora" no tamanho da data do evento: um evento sem hora é comparado só com o dia de hoje.
    const agoraNaMesmaPrecisao = agora.slice(0, evento.data.length);
    return evento.data >= agoraNaMesmaPrecisao;
  });
}
