import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filtrarProximos } from '../src/filtrarProximos.js';

const agora = '2026-12-17T10:00';

test('filtrarProximos tira os eventos de dias anteriores e mantém os de dias seguintes', () => {
  const eventos = [
    { titulo: 'Ontem', data: '2026-12-16T19:00' },
    { titulo: 'Amanhã', data: '2026-12-18T19:00' },
    { titulo: 'Mês passado sem hora', data: '2026-11-30' },
    { titulo: 'Ano que vem sem hora', data: '2027-01-02' },
  ];

  const proximos = filtrarProximos(eventos, agora);

  assert.deepEqual(proximos.map((evento) => evento.titulo), ['Amanhã', 'Ano que vem sem hora']);
});

test('filtrarProximos mantém o evento de hoje mais tarde e tira o de hoje mais cedo', () => {
  const eventos = [
    { titulo: 'Hoje cedo', data: '2026-12-17T09:30' },
    { titulo: 'Hoje mais tarde', data: '2026-12-17T19:00' },
  ];

  const proximos = filtrarProximos(eventos, agora);

  assert.deepEqual(proximos.map((evento) => evento.titulo), ['Hoje mais tarde']);
});

test('filtrarProximos mantém o evento de hoje sem hora o dia inteiro', () => {
  const eventos = [{ titulo: 'Hoje sem hora', data: '2026-12-17' }];

  assert.deepEqual(filtrarProximos(eventos, '2026-12-17T23:59'), eventos);
});

test('filtrarProximos mantém o evento que começa exatamente agora', () => {
  const eventos = [{ titulo: 'Começando', data: '2026-12-17T10:00' }];

  assert.deepEqual(filtrarProximos(eventos, agora), eventos);
});

test('filtrarProximos devolve lista vazia quando recebe lista vazia', () => {
  assert.deepEqual(filtrarProximos([], agora), []);
});

test('filtrarProximos não altera a lista nem os eventos recebidos', () => {
  const eventos = [
    { titulo: 'Ontem', data: '2026-12-16T19:00' },
    { titulo: 'Amanhã', data: '2026-12-18' },
  ];
  const copia = structuredClone(eventos);

  filtrarProximos(eventos, agora);

  assert.deepEqual(eventos, copia);
});
