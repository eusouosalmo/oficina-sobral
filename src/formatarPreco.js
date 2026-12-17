// Recebe um evento e devolve o texto do preço para o cartão: "Gratuito", "R$ 20,00" ou "Preço a confirmar".
// Não altera o evento recebido.
const reais = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function formatarPreco(evento) {
  if (evento.gratuito) {
    return 'Gratuito';
  }
  if (evento.preco === null || evento.preco === undefined) {
    return 'Preço a confirmar';
  }
  return reais.format(evento.preco);
}
