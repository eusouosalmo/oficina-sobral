import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filtrarDaSemana } from '../src/filtrarDaSemana.js';

const hoje = '2026-12-17';

test('filtrarDaSemana mantém de hoje até hoje + 6 dias, inclusive nas duas pontas', () => {
  const eventos = [
    { titulo: 'Ontem', data: '2026-12-16' },
    { titulo: 'Hoje', data: '2026-12-17' },
    { titulo: 'Daqui a 6 dias', data: '2026-12-23' },
    { titulo: 'Daqui a 7 dias', data: '2026-12-24' },
  ];

  const daSemana = filtrarDaSemana(eventos, hoje);

  assert.deepEqual(daSemana.map((evento) => evento.titulo), ['Hoje', 'Daqui a 6 dias']);
});

test('filtrarDaSemana funciona na virada do mês e do ano', () => {
  const eventos = [
    { titulo: 'Réveillon', data: '2026-12-31' },
    { titulo: 'Último dia da semana', data: '2027-01-03' },
    { titulo: 'Fora da semana', data: '2027-01-04' },
  ];

  const daSemana = filtrarDaSemana(eventos, '2026-12-28');

  assert.deepEqual(daSemana.map((evento) => evento.titulo), ['Réveillon', 'Último dia da semana']);
});

test('filtrarDaSemana compara eventos com hora só pelo dia', () => {
  const eventos = [
    { titulo: 'Hoje cedo', data: '2026-12-17T08:00' },
    { titulo: 'No meio da semana', data: '2026-12-20T19:00' },
    { titulo: 'Último dia à noite', data: '2026-12-23T23:30' },
    { titulo: 'Dia seguinte de madrugada', data: '2026-12-24T00:30' },
  ];

  const daSemana = filtrarDaSemana(eventos, hoje);

  assert.deepEqual(daSemana.map((evento) => evento.titulo), ['Hoje cedo', 'No meio da semana', 'Último dia à noite']);
});

test('filtrarDaSemana não muda o dia por causa do fuso da máquina', () => {
  const fusoOriginal = process.env.TZ;
  const eventos = [
    { titulo: 'Último dia da semana', data: '2027-01-03' },
    { titulo: 'Fora da semana', data: '2027-01-04' },
  ];

  try {
    // Kiritimati (UTC+14) é o fuso que pega o erro clássico de montar a data no horário local e ler com toISOString.
    for (const fuso of ['America/Fortaleza', 'Pacific/Kiritimati', 'Pacific/Pago_Pago']) {
      process.env.TZ = fuso;
      const daSemana = filtrarDaSemana(eventos, '2026-12-28');
      assert.deepEqual(daSemana.map((evento) => evento.titulo), ['Último dia da semana'], fuso);
    }
  } finally {
    if (fusoOriginal === undefined) delete process.env.TZ;
    else process.env.TZ = fusoOriginal;
  }
});

test('filtrarDaSemana devolve lista vazia quando recebe lista vazia', () => {
  assert.deepEqual(filtrarDaSemana([], hoje), []);
});

test('filtrarDaSemana não altera a lista nem os eventos recebidos', () => {
  const eventos = [
    { titulo: 'Ontem', data: '2026-12-16T19:00' },
    { titulo: 'Amanhã', data: '2026-12-18' },
  ];
  const copia = structuredClone(eventos);

  filtrarDaSemana(eventos, hoje);

  assert.deepEqual(eventos, copia);
});
