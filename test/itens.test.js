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

const CATEGORIAS = ['música', 'teatro', 'cinema', 'exposição', 'cultura popular', 'oficina', 'literatura'];

test('dados/itens.json é uma lista de eventos com os 7 campos e os tipos certos', async () => {
  const texto = await readFile(new URL('../dados/itens.json', import.meta.url), 'utf8');
  const eventos = JSON.parse(texto);

  assert.ok(Array.isArray(eventos), 'o arquivo deve ser uma lista [ ... ]');
  for (const evento of eventos) {
    const onde = JSON.stringify(evento);
    assert.deepEqual(
      Object.keys(evento).sort(),
      ['categoria', 'data', 'descricao', 'gratuito', 'local', 'preco', 'titulo'],
      `o evento deve ter exatamente os 7 campos: ${onde}`,
    );
    for (const campo of ['titulo', 'local', 'descricao']) {
      assert.equal(typeof evento[campo], 'string', `"${campo}" deve ser texto: ${onde}`);
      assert.notEqual(evento[campo].trim(), '', `"${campo}" não pode ficar vazio: ${onde}`);
    }
    assert.ok(CATEGORIAS.includes(evento.categoria), `"categoria" deve ser uma de ${CATEGORIAS.join(', ')}: ${onde}`);
    assert.equal(typeof evento.gratuito, 'boolean', `"gratuito" deve ser true ou false: ${onde}`);
    assert.ok(
      evento.preco === null || (typeof evento.preco === 'number' && evento.preco >= 0),
      `"preco" deve ser um número em reais ou null: ${onde}`,
    );
    assert.match(
      evento.data,
      /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/,
      `"data" deve ser ISO local, como "2026-12-20" ou "2026-12-20T19:00", sem fuso: ${onde}`,
    );
    // Ida e volta em UTC: pega dia e hora que não existem, como 30/02 ou 25:00.
    const comHora = evento.data.length === 10 ? `${evento.data}T00:00` : evento.data;
    const lida = new Date(`${comHora}Z`);
    assert.ok(
      !Number.isNaN(lida.getTime()) && lida.toISOString().slice(0, 16) === comHora,
      `"data" não é uma data que existe: ${onde}`,
    );
  }
});
