// Filtra os eventos que têm o texto no título, na descrição ou no local.
// Ignora maiúsculas e acentos, como se digita no celular. Não altera a lista recebida.
export function buscarPorTexto(eventos, termo) {
  const procurado = semAcento(termo ?? '').trim();
  if (procurado === '') {
    return eventos;
  }
  return eventos.filter((evento) =>
    [evento.titulo, evento.descricao, evento.local].some((campo) => semAcento(campo).includes(procurado)),
  );
}

// "São João" vira "sao joao": separa a letra do acento (NFD) e joga o acento fora.
function semAcento(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
