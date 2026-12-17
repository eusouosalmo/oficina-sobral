// Recebe a lista de eventos e a data de hoje em ISO ("2026-12-17") e devolve só os eventos
// de hoje até hoje + 6 dias, inclusive nas duas pontas. Eventos com hora ("2026-12-20T19:00")
// contam pelo dia. Não converte fuso horário e não altera a lista nem os eventos recebidos.
export function filtrarDaSemana(eventos, hoje) {
  const inicio = hoje.slice(0, 10);
  const fim = somarDias(inicio, 6);
  // Datas "AAAA-MM-DD" do mesmo tamanho ficam em ordem certa quando comparadas como texto.
  return eventos.filter((evento) => {
    const dia = evento.data.slice(0, 10);
    return dia >= inicio && dia <= fim;
  });
}

// Soma dias a uma data "AAAA-MM-DD" e devolve outra no mesmo formato.
// Faz a conta em UTC só como calendário: entra e sai em UTC, então o fuso da máquina não muda o dia.
// O Date.UTC cuida da virada de mês e de ano (32 de dezembro vira 1º de janeiro).
function somarDias(diaISO, dias) {
  const [ano, mes, dia] = diaISO.split('-').map(Number);
  return new Date(Date.UTC(ano, mes - 1, dia + dias)).toISOString().slice(0, 10);
}
