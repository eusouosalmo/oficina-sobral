import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { formatarData, ordenarPorData } from '../src/itens.js';

test('ordenarPorData coloca os itens da data mais antiga para a mais nova', () => {
  const itens = [
    { titulo: 'C', data: '2027-01-10' },
    { titulo: 'A', data: '2026-12-18' },
    { titulo: 'B', data: '2026-12-20' },
  ];

  const ordenados = ordenarPorData(itens);

  assert.deepEqual(
    ordenados.map((item) => item.titulo),
    ['A', 'B', 'C'],
  );
});

test('ordenarPorData não altera a lista original', () => {
  const itens = [
    { titulo: 'B', data: '2026-12-20' },
    { titulo: 'A', data: '2026-12-18' },
  ];

  ordenarPorData(itens);

  assert.equal(itens[0].titulo, 'B');
});

test('ordenarPorData aceita lista vazia', () => {
  assert.deepEqual(ordenarPorData([]), []);
});

test('formatarData devolve dia/mês/ano', () => {
  assert.equal(formatarData('2026-12-17'), '17/12/2026');
});

test('formatarData ignora o horário e não muda o dia por causa do fuso', () => {
  assert.equal(formatarData('2026-12-17T23:30'), '17/12/2026');
  assert.equal(formatarData('2027-01-01T00:00:00Z'), '01/01/2027');
});

test('formatarData recusa texto que não é data ISO', () => {
  assert.throws(() => formatarData('17/12/2026'), /Data inválida/);
  assert.throws(() => formatarData(undefined), /Data inválida/);
});

test('dados/itens.json é uma lista de itens com todos os campos', async () => {
  const texto = await readFile(new URL('../dados/itens.json', import.meta.url), 'utf8');
  const itens = JSON.parse(texto);

  assert.ok(Array.isArray(itens), 'o arquivo deve ser uma lista [ ... ]');
  for (const item of itens) {
    for (const campo of ['titulo', 'data', 'local', 'descricao']) {
      assert.equal(typeof item[campo], 'string', `item sem o campo "${campo}": ${JSON.stringify(item)}`);
    }
    formatarData(item.data);
  }
});
