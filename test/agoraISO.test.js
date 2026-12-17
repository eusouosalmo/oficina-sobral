import { test } from 'node:test';
import assert from 'node:assert/strict';
import { agoraISO } from '../src/agoraISO.js';

test('agoraISO devolve a data e a hora locais no formato dos eventos', () => {
  // new Date(ano, mês começando em 0, dia, hora, minuto) monta a data no fuso da máquina.
  assert.equal(agoraISO(new Date(2026, 11, 17, 19, 30)), '2026-12-17T19:30');
});

test('agoraISO completa com zero à esquerda', () => {
  assert.equal(agoraISO(new Date(2027, 0, 3, 9, 5)), '2027-01-03T09:05');
});

test('agoraISO não muda o dia por causa do fuso perto da meia-noite', () => {
  assert.equal(agoraISO(new Date(2026, 11, 31, 23, 59)), '2026-12-31T23:59');
  assert.equal(agoraISO(new Date(2027, 0, 1, 0, 0)), '2027-01-01T00:00');
});
