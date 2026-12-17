import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filtrarProximos } from '../src/filtrarProximos.js';

const evento = (data) => ({ titulo: data, data });
const datas = (eventos) => eventos.map((e) => e.data);
const AGORA = '2026-12-17T10:00';

test('filtrarProximos tira os eventos de dias anteriores', () => {
  const eventos = [evento('2026-12-12T19:00'), evento('2026-12-20T19:30')];
  assert.deepEqual(datas(filtrarProximos(eventos, AGORA)), ['2026-12-20T19:30']);
});

test('filtrarProximos mantém o evento de hoje mais tarde e tira o de hoje mais cedo', () => {
  const eventos = [evento('2026-12-17T09:59'), evento('2026-12-17T18:30')];
  assert.deepEqual(datas(filtrarProximos(eventos, AGORA)), ['2026-12-17T18:30']);
});

test('filtrarProximos mantém o evento que começa exatamente agora', () => {
  assert.deepEqual(datas(filtrarProximos([evento(AGORA)], AGORA)), [AGORA]);
});

test('filtrarProximos mantém o evento de hoje sem hora o dia inteiro', () => {
  const hoje = [evento('2026-12-17')];
  assert.deepEqual(datas(filtrarProximos(hoje, '2026-12-17T23:59')), ['2026-12-17']);
});

test('filtrarProximos tira o evento sem hora de um dia que já passou', () => {
  assert.deepEqual(filtrarProximos([evento('2026-12-16')], '2026-12-17T00:00'), []);
});

test('filtrarProximos funciona na virada do ano', () => {
  const eventos = [evento('2026-12-31T23:00'), evento('2027-01-01'), evento('2027-01-01T00:30')];
  assert.deepEqual(datas(filtrarProximos(eventos, '2026-12-31T23:59')), ['2027-01-01', '2027-01-01T00:30']);
});

test('filtrarProximos mantém a ordem recebida', () => {
  const eventos = [evento('2027-01-09T14:00'), evento('2026-12-18T18:30')];
  assert.deepEqual(datas(filtrarProximos(eventos, AGORA)), ['2027-01-09T14:00', '2026-12-18T18:30']);
});

test('filtrarProximos aceita lista vazia', () => {
  assert.deepEqual(filtrarProximos([], AGORA), []);
});

test('filtrarProximos recusa agora que não é data ISO local', () => {
  assert.throws(() => filtrarProximos([], undefined), /Agora inválido: undefined/);
  assert.throws(() => filtrarProximos([], ''), /Agora inválido/);
  assert.throws(() => filtrarProximos([], '17/12/2026'), /Agora inválido: 17\/12\/2026/);
});

test('filtrarProximos não altera a lista nem os eventos recebidos', () => {
  const eventos = Object.freeze([evento('2026-12-12'), evento('2026-12-20')].map(Object.freeze));
  const resultado = filtrarProximos(eventos, AGORA);
  assert.notEqual(resultado, eventos);
  assert.deepEqual(datas(eventos), ['2026-12-12', '2026-12-20']);
});
