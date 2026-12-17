// Código da página: busca os eventos, aplica os filtros e desenha a agenda.
import { formatarData, ordenarPorData } from './itens.js';
import { agoraISO } from './agoraISO.js';

// Pontos dos tickets. Cada linha abaixo é uma versão provisória, sem efeito, da função de um ticket.
// O ticket N troca só a sua linha pelo import da função que criou, por exemplo:
//   import { filtrarPorCategoria } from './filtrarPorCategoria.js';
// O resto da página já chama as funções. Não apague as linhas em branco entre os pontos:
// são elas que deixam os 9 pull requests entrarem sem conflito.

const filtrarPorCategoria = (eventos, categoria) => eventos; // ticket 1: troque esta linha por import { filtrarPorCategoria } from './filtrarPorCategoria.js';

const listarCategorias = (eventos) => []; // ticket 2: troque esta linha por import { listarCategorias } from './listarCategorias.js';

const buscarPorTexto = (eventos, termo) => eventos; // ticket 3: troque esta linha por import { buscarPorTexto } from './buscarPorTexto.js';

const filtrarGratuitos = (eventos) => eventos; // ticket 4: troque esta linha por import { filtrarGratuitos } from './filtrarGratuitos.js';

const filtrarProximos = (eventos, agora) => eventos; // ticket 5: troque esta linha por import { filtrarProximos } from './filtrarProximos.js';

const filtrarDaSemana = (eventos, hoje) => eventos; // ticket 6: troque esta linha por import { filtrarDaSemana } from './filtrarDaSemana.js';

const formatarHorario = (data) => ''; // ticket 7: troque esta linha por import { formatarHorario } from './formatarHorario.js';

const formatarPreco = (evento) => ''; // ticket 8: troque esta linha por import { formatarPreco } from './formatarPreco.js';

const agruparPorLocal = (eventos) => ({}); // ticket 9: troque esta linha por import { agruparPorLocal } from './agruparPorLocal.js';

const formulario = document.querySelector('#filtros');
const campoCategoria = document.querySelector('#categoria');
const campoBusca = document.querySelector('#busca');
const campoGratuitos = document.querySelector('#so-gratuitos');
const campoSemana = document.querySelector('#so-semana');
const botaoLimpar = document.querySelector('#limpar');
const contagem = document.querySelector('#contagem');
const resumo = document.querySelector('#resumo');
const mensagem = document.querySelector('#mensagem');
const lista = document.querySelector('#lista');

let todosOsEventos = [];

function preencherCategorias(eventos) {
  const categorias = listarCategorias(eventos);
  if (categorias.length === 0) {
    return;
  }
  const opcoes = categorias.map((categoria) => new Option(categoria, categoria));
  campoCategoria.replaceChildren(new Option('todas as categorias', 'todas'), ...opcoes);
}

function aplicarFiltros(eventos) {
  const agora = agoraISO(new Date());
  let resultado = eventos;
  resultado = filtrarPorCategoria(resultado, campoCategoria.value);
  resultado = buscarPorTexto(resultado, campoBusca.value);
  if (campoGratuitos.checked) {
    resultado = filtrarGratuitos(resultado);
  }
  resultado = filtrarProximos(resultado, agora);
  if (campoSemana.checked) {
    resultado = filtrarDaSemana(resultado, agora.slice(0, 10));
  }
  return resultado;
}

function temFiltroAtivo() {
  return campoCategoria.value !== 'todas'
    || campoBusca.value.trim() !== ''
    || campoGratuitos.checked
    || campoSemana.checked;
}

function criarCartao(evento) {
  const li = document.createElement('li');
  li.className = 'cartao';

  const quando = document.createElement('p');
  quando.className = 'quando';
  const tempo = document.createElement('time');
  tempo.dateTime = evento.data;
  const horario = formatarHorario(evento.data);
  tempo.textContent = horario ? `${formatarData(evento.data)} · ${horario}` : formatarData(evento.data);
  quando.append(tempo);

  const titulo = document.createElement('h2');
  titulo.textContent = evento.titulo;

  const local = document.createElement('p');
  local.className = 'local';
  local.textContent = evento.local;

  const etiquetas = document.createElement('p');
  etiquetas.className = 'etiquetas';
  const categoria = document.createElement('span');
  categoria.className = 'categoria';
  categoria.textContent = evento.categoria;
  etiquetas.append(categoria);
  const preco = formatarPreco(evento);
  if (preco) {
    const etiquetaPreco = document.createElement('span');
    etiquetaPreco.className = evento.gratuito ? 'preco gratuito' : 'preco';
    etiquetaPreco.textContent = preco;
    etiquetas.append(etiquetaPreco);
  }

  const descricao = document.createElement('p');
  descricao.className = 'descricao';
  descricao.textContent = evento.descricao;

  li.append(quando, titulo, local, etiquetas, descricao);
  return li;
}

function desenharResumo(eventos) {
  const partes = Object.entries(agruparPorLocal(eventos))
    .map(([nomeDoLocal, doLocal]) => `${nomeDoLocal}: ${doLocal.length}`);
  resumo.textContent = `Eventos por local: ${partes.join(' · ')}`;
  resumo.hidden = partes.length === 0;
}

function desenhar() {
  const eventos = aplicarFiltros(todosOsEventos);

  lista.replaceChildren(...eventos.map(criarCartao));
  contagem.textContent = eventos.length === 1 ? '1 evento' : `${eventos.length} eventos`;
  desenharResumo(eventos);

  if (eventos.length > 0) {
    mensagem.textContent = '';
  } else if (temFiltroAtivo()) {
    mensagem.textContent = 'Nenhum evento com esses filtros. Toque em “Limpar filtros” para ver todos.';
  } else {
    mensagem.textContent = 'Nenhum evento na agenda por enquanto.';
  }
}

async function iniciar() {
  try {
    const resposta = await fetch('dados/itens.json');
    if (!resposta.ok) {
      throw new Error(`o servidor respondeu ${resposta.status}`);
    }
    todosOsEventos = ordenarPorData(await resposta.json());
  } catch (erro) {
    mensagem.textContent = `Não foi possível carregar os eventos (${erro.message}). Tente recarregar a página.`;
    mensagem.classList.add('erro');
    return;
  }

  preencherCategorias(todosOsEventos);
  formulario.hidden = false;
  formulario.addEventListener('input', desenhar);
  formulario.addEventListener('submit', (evento) => evento.preventDefault());
  botaoLimpar.addEventListener('click', () => {
    formulario.reset();
    desenhar();
  });
  desenhar();
}

iniciar();
