const botaoMenu = document.querySelector('#botaoMenu');
const menuPrincipal = document.querySelector('#menuPrincipal');
const botaoTema = document.querySelector('#botaoTema');
const perguntaQuiz = document.querySelector('#perguntaQuiz');
const opcoesQuiz = document.querySelector('#opcoesQuiz');
const resultadoQuiz = document.querySelector('#resultadoQuiz');
const proximaPergunta = document.querySelector('#proximaPergunta');

const perguntas = [
  {
    pergunta: 'Qual é a ideia principal de um agro sustentável?',
    opcoes: [
      'Produzir mais ignorando os impactos ambientais.',
      'Equilibrar produção, preservação e responsabilidade social.',
      'Abandonar completamente a tecnologia no campo.',
      'Usar recursos naturais sem planejamento.'
    ],
    correta: 1,
    explicacao: 'Sustentabilidade exige equilíbrio: produtividade, preservação e decisões responsáveis.'
  },
  {
    pergunta: 'Como a tecnologia pode ajudar o produtor rural?',
    opcoes: [
      'Substituindo todo conhecimento humano.',
      'Aumentando desperdício de água e energia.',
      'Gerando dados para decisões mais precisas.',
      'Eliminando a necessidade de cuidar do solo.'
    ],
    correta: 2,
    explicacao: 'Tecnologia boa não decide sozinha: ela oferece informações para decisões melhores.'
  },
  {
    pergunta: 'Por que proteger o solo é essencial?',
    opcoes: [
      'Porque o solo é apenas um espaço vazio para plantar.',
      'Porque erosão e perda de nutrientes prejudicam a produção e o ambiente.',
      'Porque solo não influencia a qualidade dos alimentos.',
      'Porque cuidar do solo só importa em grandes fazendas.'
    ],
    correta: 1,
    explicacao: 'Solo saudável sustenta a produtividade e reduz impactos como erosão e assoreamento.'
  }
];

let indiceAtual = 0;
let respostaSelecionada = false;

function alternarMenu() {
  const estaAberto = menuPrincipal.classList.toggle('aberto');
  botaoMenu.setAttribute('aria-expanded', String(estaAberto));
}

function fecharMenuAoClicarNoLink(evento) {
  if (evento.target.tagName === 'A') {
    menuPrincipal.classList.remove('aberto');
    botaoMenu.setAttribute('aria-expanded', 'false');
  }
}

function carregarTemaSalvo() {
  const temaSalvo = localStorage.getItem('tema-agrinho');

  if (temaSalvo === 'escuro') {
    document.body.classList.add('modo-escuro');
    botaoTema.textContent = '☀️';
  }
}

function alternarTema() {
  document.body.classList.toggle('modo-escuro');
  const modoEscuroAtivo = document.body.classList.contains('modo-escuro');
  localStorage.setItem('tema-agrinho', modoEscuroAtivo ? 'escuro' : 'claro');
  botaoTema.textContent = modoEscuroAtivo ? '☀️' : '🌙';
}

function renderizarPergunta() {
  const perguntaAtual = perguntas[indiceAtual];
  respostaSelecionada = false;

  perguntaQuiz.textContent = perguntaAtual.pergunta;
  resultadoQuiz.textContent = '';
  proximaPergunta.disabled = true;
  opcoesQuiz.innerHTML = '';

  perguntaAtual.opcoes.forEach((opcao, indice) => {
    const botao = document.createElement('button');
    botao.className = 'quiz__opcao';
    botao.type = 'button';
    botao.textContent = opcao;
    botao.addEventListener('click', () => verificarResposta(indice, botao));
    opcoesQuiz.appendChild(botao);
  });
}

function verificarResposta(indiceEscolhido, botaoClicado) {
  if (respostaSelecionada) return;

  const perguntaAtual = perguntas[indiceAtual];
  const botoes = document.querySelectorAll('.quiz__opcao');
  respostaSelecionada = true;

  botoes.forEach((botao, indice) => {
    botao.disabled = true;
    if (indice === perguntaAtual.correta) {
      botao.classList.add('correta');
    }
  });

  if (indiceEscolhido === perguntaAtual.correta) {
    resultadoQuiz.textContent = `✅ Correto! ${perguntaAtual.explicacao}`;
  } else {
    botaoClicado.classList.add('errada');
    resultadoQuiz.textContent = `❌ Quase. ${perguntaAtual.explicacao}`;
  }

  proximaPergunta.disabled = false;
}

function irParaProximaPergunta() {
  indiceAtual = (indiceAtual + 1) % perguntas.length;
  renderizarPergunta();
}

botaoMenu.addEventListener('click', alternarMenu);
menuPrincipal.addEventListener('click', fecharMenuAoClicarNoLink);
botaoTema.addEventListener('click', alternarTema);
proximaPergunta.addEventListener('click', irParaProximaPergunta);

carregarTemaSalvo();
renderizarPergunta();
