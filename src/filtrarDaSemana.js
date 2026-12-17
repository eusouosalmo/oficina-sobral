// Recebe a lista de eventos e "hoje" em ISO ("2026-12-17") e devolve só os de hoje até hoje + 6 dias, inclusive.
// Trata as datas como texto ISO local, sem converter fuso, como o agoraISO e o filtrarProximos.
// Evento com hora ("2026-12-20T19:00") é comparado só pelo dia.
// Não altera a lista nem os eventos recebidos.
export function filtrarDaSemana(eventos, hoje) {
  const fimDaSemana = somarDias(hoje, 6);
  return eventos.filter((evento) => {
    const dia = evento.data.slice(0, 10);
    return dia >= hoje && dia <= fimDaSemana;
  });
}

// Soma dias a uma data ISO ("2026-12-28" + 6 = "2027-01-03").
// Monta e lê a data em UTC nas duas pontas, então o fuso da máquina nunca muda o dia.
function somarDias(diaISO, dias) {
  const [ano, mes, dia] = diaISO.split('-').map(Number);
  return new Date(Date.UTC(ano, mes - 1, dia + dias)).toISOString().slice(0, 10);
}
