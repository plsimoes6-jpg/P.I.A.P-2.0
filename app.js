
const botaoRobo = document.querySelector('.robo');
const campoPergunta = document.querySelector('.pergunta');
const areaResposta = document.querySelector('.resposta');
const retanguloCinza = document.querySelector('.retangulo-cinza');
const botaoBiblioteca = document.querySelector('.biblioteca');
const botaoInicio = document.querySelector('.inicio');
const botaoMais = document.querySelector('.mais');
const areaExtra = document.querySelector('.Area-extra');


const inputNovaPergunta = document.querySelector('.nova-pergunta');
const inputNovaResposta = document.querySelector('.nova-resposta');
const botaoSalvar = document.querySelector('.salvar-conhecimento');


const botaoDados = document.querySelector('.project');
const telaDados = document.querySelector('.tela-dados');
const listaDados = document.querySelector('.lista-dados');
const botaoApagar = document.querySelector('.apagar-tudo');
const botaoFecharDados = document.querySelector('.fechar-dados');


const RESPOSTAS_PADRAO = {
  "quem e voce":       "Sou o P.I.A.P, seu assistente virtual neste projeto.",
  "obrigado":          "De nada! Estou aqui sempre que precisar.",
  "tchau":             "Até logo! Foi um prazer conversar com você.",
  "ajuda":             "Claro! Posso responder sobre HTML, CSS, JavaScript, projetos e biblioteca. Pergunte algo!",
  "horas":             "Não tenho relógio interno, mas posso te ajudar com outras coisas!",
  "nome":              "Meu nome é P.I.A.P — Programa Inteligente de Assistência Pessoal.",
  "biblioteca":        "A Biblioteca fica no menu lateral. Clique em 'Biblioteca' para acessar.",
  "projeto":           "Você pode acessar seus projetos no menu lateral esquerdo, em 'Projetos'.",
  "inicio":            "Para voltar ao início, clique em 'Inicio' no menu lateral.",
  "oi":                "Olá! Eu sou o P.I.A.P. Como posso ajudar?",
  "ola":               "Olá! Em que posso ser útil hoje?",
  "javascript":        "JavaScript é a linguagem de programação que dá vida às páginas.",
  "html":              "HTML é a linguagem de marcação que estrutura o conteúdo das páginas web.",
  "css":               "CSS é a linguagem de estilos que define a aparência das páginas web."
};

const RESPOSTAS_CUSTOMIZADAS = JSON.parse(localStorage.getItem('respostas_customizadas')) || {};
const RESPOSTAS = { ...RESPOSTAS_PADRAO, ...RESPOSTAS_CUSTOMIZADAS };


let audioContext;

function fazerRoboFalar() {
  botaoRobo.classList.add('falando');

  if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
  
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.type = 'sawtooth'; 
  oscillator.frequency.setValueAtTime(150, audioContext.currentTime); 
  oscillator.frequency.linearRampToValueAtTime(300, audioContext.currentTime + 0.5);
  oscillator.frequency.linearRampToValueAtTime(150, audioContext.currentTime + 1.0);
  oscillator.frequency.linearRampToValueAtTime(300, audioContext.currentTime + 1.5);

  gainNode.gain.setValueAtTime(0.1, audioContext.currentTime); 
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1.5); 

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 1.5);

  setTimeout(() => {
    botaoRobo.classList.remove('falando');
  }, 1500);
}

function obterResposta(texto) {
  const pergunta = texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  const chaves = Object.keys(RESPOSTAS).sort((a, b) => b.length - a.length);
  
  for (const chave of chaves) {
    if (pergunta.includes(chave)) {
      return RESPOSTAS[chave];
    }
  }
  return "Desculpe, ainda não sei responder isso. Vá em 'Biblioteca' e me ensine!";
}

function renderizarDados() {
  listaDados.innerHTML = ""; 

  const dadosSalvos = JSON.parse(localStorage.getItem('respostas_customizadas')) || {};
  const chaves = Object.keys(dadosSalvos);

  if (chaves.length === 0) {
    listaDados.innerHTML = "<p style='color: white; text-align: center;'>Nenhum dado salvo ainda.</p>";
    return;
  }

  chaves.forEach(chave => {
    const item = document.createElement('div');
    item.classList.add('item-dado');
    item.innerHTML = `<strong>${chave}:</strong> ${dadosSalvos[chave]}`;
    listaDados.appendChild(item);
  });
}



botaoRobo.addEventListener('click', fazerRoboFalar);

campoPergunta.addEventListener('keydown', (evento) => {
  if (evento.key === 'Enter') {
    evento.preventDefault();
    const texto = campoPergunta.value;
    if (!texto.trim()) return;

    fazerRoboFalar();
    areaResposta.textContent = obterResposta(texto);
  }
});

botaoBiblioteca.addEventListener('click', () => retanguloCinza.classList.toggle('escondido'));
botaoMais.addEventListener('click', () => areaExtra.classList.toggle('escondido'));
botaoInicio.addEventListener('click', () => location.reload());


botaoDados.addEventListener('click', () => {
  renderizarDados(); 
  telaDados.classList.toggle('escondido');
});


botaoFecharDados.addEventListener('click', () => {
  telaDados.classList.add('escondido');
});


botaoApagar.addEventListener('click', () => {
  if (confirm("Tem certeza que deseja apagar todos os dados salvos?")) {
    localStorage.removeItem('respostas_customizadas');
    renderizarDados(); 
    location.reload(); 
  }
});


botaoSalvar.addEventListener('click', () => {
  const chave = inputNovaPergunta.value.toLowerCase().trim();
  const resposta = inputNovaResposta.value.trim();

  if (!chave || !resposta) {
    alert("Por favor, preencha a palavra-chave e a resposta!");
    return;
  }

  RESPOSTAS[chave] = resposta;
  RESPOSTAS_CUSTOMIZADAS[chave] = resposta;
  localStorage.setItem('respostas_customizadas', JSON.stringify(RESPOSTAS_CUSTOMIZADAS));

  alert(`Resposta para "${chave}" salva com sucesso!`);
  inputNovaPergunta.value = "";
  inputNovaResposta.value = "";
  
  retanguloCinza.classList.add('escondido');
});