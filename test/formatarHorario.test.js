import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatarHorario } from '../src/formatarHorario.js';

test('formatarHorario mostra hora e minutos no jeito brasileiro', () => {
  assert.equal(formatarHorario('2026-12-20T19:30'), '19h30');
});

test('formatarHorario omite os minutos na hora cheia', () => {
  assert.equal(formatarHorario('2026-12-20T19:00'), '19h');
});

test('formatarHorario tira o zero à esquerda da hora, mas não dos minutos', () => {
  assert.equal(formatarHorario('2026-12-20T09:05'), '9h05');
});

test('formatarHorario devolve texto vazio quando o evento não tem hora', () => {
  assert.equal(formatarHorario('2026-12-20'), '');
});

test('formatarHorario mostra a meia-noite como 0h', () => {
  assert.equal(formatarHorario('2026-12-31T00:00'), '0h');
  assert.equal(formatarHorario('2027-01-01T00:30'), '0h30');
});

test('formatarHorario lê o texto sem converter fuso horário', () => {
  assert.equal(formatarHorario('2026-12-20T19:30Z'), '19h30');
  assert.equal(formatarHorario('2026-12-20T23:45-03:00'), '23h45');
});

test('formatarHorario devolve texto vazio para data vazia ou ausente', () => {
  assert.equal(formatarHorario(''), '');
  assert.equal(formatarHorario(undefined), '');
});
