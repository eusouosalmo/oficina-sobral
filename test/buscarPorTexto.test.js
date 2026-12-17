import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buscarPorTexto } from '../src/buscarPorTexto.js';

// Lista de exemplo com os campos em que a busca procura.
const EVENTOS = [
  {
    titulo: 'Feira de Artesanato',
    descricao: 'Peças feitas à mão por artistas da região.',
    local: 'Praça do Mercado',
  },
  {
    titulo: 'São João no Theatro',
    descricao: 'Uma noite de forró pé de serra.',
    local: 'Theatro São João',
  },
  {
    titulo: 'Cinema na Praça',
    descricao: 'Sessão ao ar livre com clássicos do cinema brasileiro.',
    local: 'Centro Cultural de Sobral',
  },
];

test('buscarPorTexto acha o evento pelo título', () => {
  const achados = buscarPorTexto(EVENTOS, 'feira');

  assert.deepEqual(
    achados.map((evento) => evento.titulo),
    ['Feira de Artesanato'],
  );
});

test('buscarPorTexto acha o evento pela descrição', () => {
  const achados = buscarPorTexto(EVENTOS, 'forró');

  assert.deepEqual(
    achados.map((evento) => evento.titulo),
    ['São João no Theatro'],
  );
});

test('buscarPorTexto acha o evento pelo local', () => {
  const achados = buscarPorTexto(EVENTOS, 'mercado');

  assert.deepEqual(
    achados.map((evento) => evento.titulo),
    ['Feira de Artesanato'],
  );
});

test('buscarPorTexto ignora maiúsculas', () => {
  const achados = buscarPorTexto(EVENTOS, 'FEIRA');

  assert.deepEqual(
    achados.map((evento) => evento.titulo),
    ['Feira de Artesanato'],
  );
});

test('buscarPorTexto ignora acentos, como "sao joao" acha "São João"', () => {
  const achados = buscarPorTexto(EVENTOS, 'sao joao');

  assert.deepEqual(
    achados.map((evento) => evento.titulo),
    ['São João no Theatro'],
  );
});

test('buscarPorTexto com termo vazio devolve a lista inteira', () => {
  assert.deepEqual(buscarPorTexto(EVENTOS, ''), EVENTOS);
});

test('buscarPorTexto com termo só de espaços devolve a lista inteira', () => {
  assert.deepEqual(buscarPorTexto(EVENTOS, '   '), EVENTOS);
});

test('buscarPorTexto aceita lista vazia', () => {
  assert.deepEqual(buscarPorTexto([], 'cinema'), []);
});

test('buscarPorTexto não altera a lista nem os eventos recebidos', () => {
  const copia = structuredClone(EVENTOS);

  buscarPorTexto(EVENTOS, 'sao joao');

  assert.deepEqual(EVENTOS, copia);
});
