import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filtrarGratuitos } from '../src/filtrarGratuitos.js';

const gratis = { titulo: 'Concerto', gratuito: true, preco: null };
const pago = { titulo: 'Recital', gratuito: false, preco: 25 };
const aConfirmar = { titulo: 'Peça', gratuito: false, preco: null };

test('filtrarGratuitos devolve só os eventos com gratuito igual a true', () => {
  assert.deepEqual(filtrarGratuitos([gratis, pago, aConfirmar]), [gratis]);
});

test('filtrarGratuitos deixa de fora o evento com preço a confirmar', () => {
  assert.deepEqual(filtrarGratuitos([aConfirmar]), []);
});

test('filtrarGratuitos não aceita valores parecidos com verdadeiro', () => {
  const texto = { titulo: 'A', gratuito: 'true', preco: null };
  const numero = { titulo: 'B', gratuito: 1, preco: null };
  assert.deepEqual(filtrarGratuitos([texto, numero]), []);
});

test('filtrarGratuitos mantém a ordem recebida', () => {
  const outro = { titulo: 'Exposição', gratuito: true, preco: null };
  assert.deepEqual(filtrarGratuitos([outro, pago, gratis]), [outro, gratis]);
});

test('filtrarGratuitos aceita lista vazia', () => {
  assert.deepEqual(filtrarGratuitos([]), []);
});

test('filtrarGratuitos não altera a lista nem os eventos recebidos', () => {
  const eventos = Object.freeze([gratis, pago].map((evento) => Object.freeze({ ...evento })));
  const resultado = filtrarGratuitos(eventos);
  assert.notEqual(resultado, eventos);
  assert.deepEqual(eventos, [gratis, pago]);
});
