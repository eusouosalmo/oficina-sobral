// Recebe uma data ISO do evento ("2026-12-20T19:30") e devolve o horário como se fala no Brasil: "19h30".
// Lê só o texto, sem converter fuso horário, como o formatarData faz.
// Evento sem hora ("2026-12-20") devolve "", para a página não inventar horário.
export function formatarHorario(data) {
  const partes = /T(\d{2}):(\d{2})/.exec(data ?? '');
  if (!partes) {
    return '';
  }
  const [, hora, minuto] = partes;
  // Number("09") vira 9: a hora sai sem zero à esquerda; os minutos ficam com dois dígitos.
  const horaSemZero = Number(hora);
  return minuto === '00' ? `${horaSemZero}h` : `${horaSemZero}h${minuto}`;
}
