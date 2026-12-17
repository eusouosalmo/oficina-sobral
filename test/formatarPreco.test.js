import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatarPreco } from '../src/formatarPreco.js';

test('formatarPreco dá "Gratuito" para evento gratuito, mesmo com preço', () => {
  assert.equal(formatarPreco({ gratuito: true, preco: null }), 'Gratuito');
  assert.equal(formatarPreco({ gratuito: true, preco: 20 }), 'Gratuito');
});

// O Intl põe um espaço especial (não separável) depois do "R$"; o teste troca por espaço comum.
const comEspacoComum = (texto) => texto.replace(/\s/g, ' ');

test('formatarPreco mostra o preço em reais', () => {
  assert.equal(comEspacoComum(formatarPreco({ gratuito: false, preco: 20 })), 'R$ 20,00');
  assert.equal(comEspacoComum(formatarPreco({ gratuito: false, preco: 12.5 })), 'R$ 12,50');
});

test('formatarPreco dá "Preço a confirmar" quando o evento pago não tem preço', () => {
  assert.equal(formatarPreco({ gratuito: false, preco: null }), 'Preço a confirmar');
});

test('formatarPreco não altera o evento recebido', () => {
  const evento = { titulo: 'Show', gratuito: false, preco: 20 };

  formatarPreco(evento);

  assert.deepEqual(evento, { titulo: 'Show', gratuito: false, preco: 20 });
});
