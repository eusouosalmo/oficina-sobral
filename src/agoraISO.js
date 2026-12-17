// Recebe um Date e devolve a data e a hora locais no formato dos eventos: "2026-12-17T19:30".
// Usa a hora da máquina de quem abre a página, sem converter para UTC, para o dia nunca mudar.
export function agoraISO(data) {
  const doisDigitos = (numero) => String(numero).padStart(2, '0');
  const dia = `${data.getFullYear()}-${doisDigitos(data.getMonth() + 1)}-${doisDigitos(data.getDate())}`;
  return `${dia}T${doisDigitos(data.getHours())}:${doisDigitos(data.getMinutes())}`;
}
