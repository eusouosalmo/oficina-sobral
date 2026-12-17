// Devolve uma nova lista apenas com os eventos da categoria informada (sem diferenciar maiúsculas e minúsculas).
// Se a categoria for vazia, nula, indefinida ou "todas", devolve uma cópia de todos os eventos.
export function filtrarPorCategoria(eventos, categoria) {
  const alvo = String(categoria ?? '').trim().toLowerCase();
  if (!alvo || alvo === 'todas') {
    return [...eventos];
  }
  return eventos.filter(
    (evento) => String(evento?.categoria ?? '').trim().toLowerCase() === alvo,
  );
}
