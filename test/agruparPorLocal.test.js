import { test } from 'node:test';
import assert from 'node:assert/strict';
import { agruparPorLocal } from '../src/agruparPorLocal.js';

test('agruparPorLocal devolve {} para lista vazia', () => {
  assert.deepEqual(agruparPorLocal([]), {});
});

test('agruparPorLocal põe cada local como chave com os seus eventos, na ordem em que vieram', () => {
  const recital = { titulo: 'Recital', local: 'Theatro São João' };
  const mostra = { titulo: 'Mostra', local: 'Casa da Cultura' };
  const peca = { titulo: 'Peça', local: 'Theatro São João' };

  assert.deepEqual(agruparPorLocal([recital, mostra, peca]), {
    'Theatro São João': [recital, peca],
    'Casa da Cultura': [mostra],
  });
});

test('agruparPorLocal não altera a lista nem os eventos que recebe', () => {
  const eventos = [
    { titulo: 'Recital', local: 'Theatro São João' },
    { titulo: 'Mostra', local: 'Casa da Cultura' },
  ];
  const copia = structuredClone(eventos);

  agruparPorLocal(eventos);

  assert.deepEqual(eventos, copia);
});
