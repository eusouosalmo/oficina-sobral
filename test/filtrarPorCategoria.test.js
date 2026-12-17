import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filtrarPorCategoria } from '../src/filtrarPorCategoria.js';

const EVENTOS_EXEMPLO = [
  { titulo: 'Show na Praça', categoria: 'música' },
  { titulo: 'Peça no Theatro São João', categoria: 'teatro' },
  { titulo: 'Mostra de Curtas', categoria: 'cinema' },
  { titulo: 'Auto de Natal', categoria: 'Teatro' },
];

test('filtrarPorCategoria devolve apenas os eventos da categoria informada', () => {
  const resultado = filtrarPorCategoria(EVENTOS_EXEMPLO, 'cinema');

  assert.deepEqual(
    resultado.map((evento) => evento.titulo),
    ['Mostra de Curtas'],
  );
});

test('filtrarPorCategoria compara categorias sem diferenciar maiúsculas e minúsculas', () => {
  const comMinuscula = filtrarPorCategoria(EVENTOS_EXEMPLO, 'teatro');
  const comMaiuscula = filtrarPorCategoria(EVENTOS_EXEMPLO, 'Teatro');
  const tudoMaiusculo = filtrarPorCategoria(EVENTOS_EXEMPLO, 'TEATRO');

  assert.deepEqual(
    comMinuscula.map((evento) => evento.titulo),
    ['Peça no Theatro São João', 'Auto de Natal'],
  );
  assert.deepEqual(comMaiuscula, comMinuscula);
  assert.deepEqual(tudoMaiusculo, comMinuscula);
});

test('filtrarPorCategoria devolve todos os eventos quando categoria é vazia, nula, indefinida, espaços ou "todas"', () => {
  for (const categoria of ['', '   ', null, undefined, 'todas', 'Todas', 'TODAS']) {
    const resultado = filtrarPorCategoria(EVENTOS_EXEMPLO, categoria);
    assert.deepEqual(resultado, EVENTOS_EXEMPLO);
    assert.notEqual(resultado, EVENTOS_EXEMPLO);
  }
});

test('filtrarPorCategoria devolve lista vazia quando nenhum evento corresponde à categoria', () => {
  assert.deepEqual(filtrarPorCategoria(EVENTOS_EXEMPLO, 'literatura'), []);
});

test('filtrarPorCategoria aceita lista de eventos vazia', () => {
  assert.deepEqual(filtrarPorCategoria([], 'teatro'), []);
  assert.deepEqual(filtrarPorCategoria([], 'todas'), []);
  assert.deepEqual(filtrarPorCategoria([], ''), []);
});

test('filtrarPorCategoria não altera a lista original nem os objetos de evento', () => {
  const eventos = [
    Object.freeze({ titulo: 'Show na Praça', categoria: 'música' }),
    Object.freeze({ titulo: 'Peça no Theatro São João', categoria: 'teatro' }),
  ];
  Object.freeze(eventos);

  const resultado = filtrarPorCategoria(eventos, 'música');

  assert.deepEqual(resultado, [{ titulo: 'Show na Praça', categoria: 'música' }]);
  assert.equal(eventos.length, 2);
  assert.equal(eventos[0].titulo, 'Show na Praça');
  assert.equal(eventos[1].titulo, 'Peça no Theatro São João');
});
