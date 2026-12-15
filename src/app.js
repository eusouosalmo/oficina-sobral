// Código da página: busca os itens, usa as funções de itens.js e desenha a lista.
import { formatarData, ordenarPorData } from './itens.js';

const lista = document.querySelector('#lista');
const mensagem = document.querySelector('#mensagem');

function criarCartao(item) {
  const li = document.createElement('li');
  li.className = 'cartao';

  const titulo = document.createElement('h2');
  titulo.textContent = item.titulo;

  const detalhes = document.createElement('p');
  detalhes.className = 'detalhes';
  const quando = document.createElement('time');
  quando.dateTime = item.data;
  quando.textContent = formatarData(item.data);
  detalhes.append(quando, ` · ${item.local}`);

  const descricao = document.createElement('p');
  descricao.textContent = item.descricao;

  li.append(titulo, detalhes, descricao);
  return li;
}

async function iniciar() {
  try {
    const resposta = await fetch('dados/itens.json');
    if (!resposta.ok) {
      throw new Error(`o servidor respondeu ${resposta.status}`);
    }
    const itens = ordenarPorData(await resposta.json());

    lista.replaceChildren(...itens.map(criarCartao));
    mensagem.textContent = itens.length === 0 ? 'Nenhum item por enquanto.' : '';
  } catch (erro) {
    mensagem.textContent = `Não foi possível carregar os itens (${erro.message}).`;
    mensagem.classList.add('erro');
  }
}

iniciar();
