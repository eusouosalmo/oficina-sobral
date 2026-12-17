import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listarCategorias } from '../src/listarCategorias.js';

test('listarCategorias devolve cada categoria uma vez só', () => {
  const eventos = [
    { categoria: 'teatro' },
    { categoria: 'música' },
    { categoria: 'teatro' },
  ];

  assert.deepEqual(listarCategorias(eventos), ['música', 'teatro']);
});

test('listarCategorias ordena em português: "exposição" vem antes de "música"', () => {
  const eventos = [
    { categoria: 'música' },
    { categoria: 'exposição' },
    { categoria: 'cinema' },
  ];

  assert.deepEqual(listarCategorias(eventos), ['cinema', 'exposição', 'música']);
});

test('listarCategorias aceita lista vazia', () => {
  assert.deepEqual(listarCategorias([]), []);
});

test('listarCategorias não altera a lista original', () => {
  const eventos = [
    { categoria: 'música' },
    { categoria: 'teatro' },
  ];
  const antes = eventos.map((evento) => evento.categoria);

  listarCategorias(eventos);

  assert.deepEqual(eventos.map((evento) => evento.categoria), antes);
});
