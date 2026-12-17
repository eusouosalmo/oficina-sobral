import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filtrarDaSemana } from '../src/filtrarDaSemana.js';

// Monta um evento só com o que importa para o filtro: o título e a data.
const evento = (titulo, data) => ({ titulo, data });

test('filtrarDaSemana mantém os eventos de hoje até hoje + 6 dias, inclusive nas duas pontas', () => {
  const eventos = [
    evento('Ontem', '2026-12-16'),
    evento('Hoje', '2026-12-17'),
    evento('Meio da semana', '2026-12-20'),
    evento('Último dia', '2026-12-23'),
    evento('Fora da semana', '2026-12-24'),
  ];
  assert.deepEqual(
    filtrarDaSemana(eventos, '2026-12-17').map((e) => e.titulo),
    ['Hoje', 'Meio da semana', 'Último dia'],
  );
});

test('filtrarDaSemana funciona na virada do ano', () => {
  const eventos = [evento('Ainda na semana', '2027-01-03'), evento('Já fora', '2027-01-04')];
  assert.deepEqual(
    filtrarDaSemana(eventos, '2026-12-28').map((e) => e.titulo),
    ['Ainda na semana'],
  );
});

test('filtrarDaSemana funciona na virada do mês', () => {
  const eventos = [evento('Ainda na semana', '2027-02-04'), evento('Já fora', '2027-02-05')];
  assert.deepEqual(
    filtrarDaSemana(eventos, '2027-01-29').map((e) => e.titulo),
    ['Ainda na semana'],
  );
});

test('filtrarDaSemana compara eventos com hora pelo dia, sem mudar o dia por causa do fuso', () => {
  const eventos = [
    evento('Hoje bem cedo', '2026-12-17T00:00'),
    evento('Com hora', '2026-12-20T19:00'),
    evento('Último dia à noite', '2026-12-23T23:59'),
    evento('Dia seguinte de madrugada', '2026-12-24T00:00'),
  ];
  assert.deepEqual(
    filtrarDaSemana(eventos, '2026-12-17').map((e) => e.titulo),
    ['Hoje bem cedo', 'Com hora', 'Último dia à noite'],
  );
});

test('filtrarDaSemana devolve lista vazia quando recebe lista vazia', () => {
  assert.deepEqual(filtrarDaSemana([], '2026-12-17'), []);
});

test('filtrarDaSemana não altera a lista nem os eventos que recebe', () => {
  const eventos = [evento('Fora', '2026-12-30'), evento('Dentro', '2026-12-18T20:00')];
  const copia = structuredClone(eventos);
  const resultado = filtrarDaSemana(eventos, '2026-12-17');
  assert.deepEqual(eventos, copia);
  assert.notEqual(resultado, eventos);
});
