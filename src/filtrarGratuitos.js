// Recebe a lista de eventos e devolve uma nova lista só com os gratuitos (gratuito === true), na mesma ordem.
export function filtrarGratuitos(eventos) {
  return eventos.filter((evento) => evento.gratuito === true);
}
