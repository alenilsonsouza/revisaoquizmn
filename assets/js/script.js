const perguntas = [
  {
    id: 1,
    texto: "Qual componente é responsável por processar instruções do computador?",
    alternativas: ["CPU", "SSD", "Monitor", "Teclado"],
    respostaCorreta: 0
  },
  {
    id: 2,
    texto: "Qual memória é usada para armazenar temporariamente dados em uso pelo sistema?",
    alternativas: ["HD", "RAM", "DVD", "Impressora"],
    respostaCorreta: 1
  },
  {
    id: 3,
    texto: "O que significa a sigla SSD?",
    alternativas: ["Sistema de Segurança Digital", "Solid State Drive", "Servidor de Suporte de Dados", "Sistema de Som Digital"],
    respostaCorreta: 1
  },
  {
    id: 4,
    texto: "Qual componente fornece energia elétrica para os demais itens do computador?",
    alternativas: ["Placa-mãe", "Fonte de alimentação", "Cooler", "HD"],
    respostaCorreta: 1
  },
  {
    id: 5,
    texto: "Qual dispositivo é usado para entrada de dados?",
    alternativas: ["Monitor", "Caixa de som", "Teclado", "Projetor"],
    respostaCorreta: 2
  },
  {
    id: 6,
    texto: "Qual componente conecta a CPU, memória e placas de expansão?",
    alternativas: ["Placa-mãe", "Scanner", "Webcam", "SSD"],
    respostaCorreta: 0
  },
  {
    id: 7,
    texto: "O que é um sistema operacional?",
    alternativas: ["Um programa de edição de imagem", "Um software que gerencia hardware e programas", "Um tipo de processador", "Uma rede sem fio"],
    respostaCorreta: 1
  },
  {
    id: 8,
    texto: "Qual destas peças é usada para resfriar o processador?",
    alternativas: ["Cooler", "HD", "Mouse", "Switch"],
    respostaCorreta: 0
  },
  {
    id: 9,
    texto: "Qual porta é frequentemente usada para conectar um mouse USB?",
    alternativas: ["HDMI", "USB", "VGA", "RJ45"],
    respostaCorreta: 1
  },
  {
    id: 10,
    texto: "Qual é a função principal de um gabinete?",
    alternativas: ["Guardar arquivos de texto", "Proteger e organizar os componentes", "Transmitir internet", "Exibir vídeos"],
    respostaCorreta: 1
  },
  {
    id: 11,
    texto: "O que é um driver?",
    alternativas: ["Um tipo de processador", "Um programa que permite comunicação entre hardware e sistema", "Um cabo de rede", "Um periférico de saída"],
    respostaCorreta: 1
  },
  {
    id: 12,
    texto: "Qual tipo de armazenamento é mais comum em notebooks modernos?",
    alternativas: ["Fita cassete", "SSD", "CD-ROM", "Disquete"],
    respostaCorreta: 1
  },
  {
    id: 13,
    texto: "O que significa BIOS?",
    alternativas: ["Basic Input Output System", "Binary Interface of System", "Broadband Internet Operating System", "Baseboard Input Output Service"],
    respostaCorreta: 0
  },
  {
    id: 14,
    texto: "Qual componente armazena dados permanentemente no computador?",
    alternativas: ["RAM", "CPU", "HD ou SSD", "Cooler"],
    respostaCorreta: 2
  },
  {
    id: 15,
    texto: "Qual periférico é usado para exibir imagens na tela?",
    alternativas: ["Monitor", "Teclado", "Microfone", "Impressora"],
    respostaCorreta: 0
  },
  {
    id: 16,
    texto: "Qual destes é um exemplo de memória volátil?",
    alternativas: ["SSD", "HD", "RAM", "Pendrive"],
    respostaCorreta: 2
  },
  {
    id: 17,
    texto: "Em um computador, o que faz a placa de vídeo?",
    alternativas: ["Controla a alimentação", "Processa e envia imagens para a tela", "Armazena arquivos", "Conecta cabos de rede"],
    respostaCorreta: 1
  },
  {
    id: 18,
    texto: "Qual tipo de cabo é usado para rede com fio?",
    alternativas: ["USB", "HDMI", "RJ45", "VGA"],
    respostaCorreta: 2
  },
  {
    id: 19,
    texto: "Qual ferramenta é usada para apertar parafusos pequenos em montagem de computadores?",
    alternativas: ["Martelo", "Chave de fenda Phillips", "Lápis", "Tesoura"],
    respostaCorreta: 1
  },
  {
    id: 20,
    texto: "O que acontece se a fonte de alimentação estiver com defeito?",
    alternativas: ["O teclado deixa de funcionar", "O computador pode não ligar ou apresentar falhas", "O mouse fica mais rápido", "A tela fica mais nítida"],
    respostaCorreta: 1
  },
  {
    id: 21,
    texto: "Qual componente é responsável pela comunicação entre a CPU e a memória RAM?",
    alternativas: ["Placa de rede", "Chipset", "Monitor", "SSD"],
    respostaCorreta: 1
  },
  {
    id: 22,
    texto: "Qual é o papel de um antivírus?",
    alternativas: ["Aumentar a frequência da CPU", "Proteger o sistema contra malwares", "Substituir o HD", "Melhorar o som"],
    respostaCorreta: 1
  },
  {
    id: 23,
    texto: "Qual componente permite a conexão sem fio à internet?",
    alternativas: ["Placa de rede Wi-Fi", "Fonte de alimentação", "Cooler", "Monitor"],
    respostaCorreta: 0
  },
  {
    id: 24,
    texto: "Qual é a função de uma memória RAM?",
    alternativas: ["Armazenar dados de forma permanente", "Executar cálculos gráficos", "Disponibilizar espaço rápido para processos em execução", "Aumentar a capacidade de rede"],
    respostaCorreta: 2
  },
  {
    id: 25,
    texto: "Qual peça deve ser conectada corretamente ao processador para evitar superaquecimento?",
    alternativas: ["Cooler", "Teclado", "Impressora", "Scanner"],
    respostaCorreta: 0
  },
  {
    id: 26,
    texto: "Qual desses dispositivos é de saída?",
    alternativas: ["Teclado", "Mouse", "Monitor", "Microfone"],
    respostaCorreta: 2
  },
  {
    id: 27,
    texto: "Qual tipo de conexão é usada para exibir vídeo em muitos monitores modernos?",
    alternativas: ["RJ11", "HDMI", "USB", "PS2"],
    respostaCorreta: 1
  },
  {
    id: 28,
    texto: "O que é manutenção preventiva em um computador?",
    alternativas: ["Trocar a CPU por outra maior", "Realizar limpezas e verificações antes de falhas", "Instalar mais RAM sempre", "Desligar o computador todos os dias"],
    respostaCorreta: 1
  },
  {
    id: 29,
    texto: "Qual componente é usado para armazenar dados do sistema em formato permanente?",
    alternativas: ["RAM", "CPU", "SSD", "Ventoinha"],
    respostaCorreta: 2
  },
  {
    id: 30,
    texto: "Qual é a função do botão de ligar do computador?",
    alternativas: ["Abrir o navegador", "Iniciar o boot do sistema", "Aumentar o volume", "Fechar a porta USB"],
    respostaCorreta: 1
  },
  {
    id: 31,
    texto: "Qual é um exemplo de hardware?",
    alternativas: ["Windows", "Linux", "Teclado", "Google Chrome"],
    respostaCorreta: 2
  },
  {
    id: 32,
    texto: "Qual é um exemplo de software?",
    alternativas: ["Monitor", "Placa-mãe", "Microsoft Word", "HD"],
    respostaCorreta: 2
  },
  {
    id: 33,
    texto: "O que é uma atualização de sistema?",
    alternativas: ["Troca de monitor", "Instalação de melhorias e correções de segurança", "Aumento de energia", "Troca de mouse"],
    respostaCorreta: 1
  },
  {
    id: 34,
    texto: "Qual componente é essencial para a inicialização do computador?",
    alternativas: ["Placa-mãe", "Mouse", "Impressora", "Caixa de som"],
    respostaCorreta: 0
  },
  {
    id: 35,
    texto: "Qual é a função de um ventilador dentro do gabinete?",
    alternativas: ["Guardar dados", "Resfriar componentes", "Enviar e-mail", "Ler cartões de memória"],
    respostaCorreta: 1
  },
  {
    id: 36,
    texto: "Qual tipo de conexão é usada por muitos mouses e teclados sem fio?",
    alternativas: ["Bluetooth", "RJ45", "VGA", "HDMI"],
    respostaCorreta: 0
  },
  {
    id: 37,
    texto: "O que significa a sigla USB?",
    alternativas: ["Universal Serial Bus", "Ultra Storage Board", "User Service Browser", "Universal Signal Backup"],
    respostaCorreta: 0
  },
  {
    id: 38,
    texto: "Qual é a função principal de um switch de rede?",
    alternativas: ["Realizar cálculos", "Conectar dispositivos em uma rede local", "Aumentar a memória RAM", "Exibir vídeo"],
    respostaCorreta: 1
  },
  {
    id: 39,
    texto: "Qual é uma boa prática ao montar um computador?",
    alternativas: ["Ignorar o manual", "Desligar a energia antes de manusear componentes", "Usar força excessiva em peças", "Conectar tudo sem organização"],
    respostaCorreta: 1
  },
  {
    id: 40,
    texto: "Qual item ajuda a manter o computador livre de poeira?",
    alternativas: ["Antivírus", "Pano seco e ar comprimido", "Mouse sem fio", "HD externo"],
    respostaCorreta: 1
  },
  {
    id: 41,
    texto: "Qual componente é responsável por interpretar instruções da CPU?",
    alternativas: ["Teclado", "Placa de rede", "Chipset", "Impressora"],
    respostaCorreta: 2
  },
  {
    id: 42,
    texto: "O que é um pendrive?",
    alternativas: ["Um tipo de processador", "Um dispositivo de armazenamento portátil", "Um periférico de entrada", "Um cabo de força"],
    respostaCorreta: 1
  },
  {
    id: 43,
    texto: "Qual é o principal objetivo de uma manutenção corretiva?",
    alternativas: ["Evitar problemas antes que ocorram", "Corrigir um problema já identificado", "Aumentar a velocidade da internet", "Trocar a placa-mãe por acidente"],
    respostaCorreta: 1
  },
  {
    id: 44,
    texto: "Qual componente ajuda a preservar o desempenho do computador ao longo do tempo?",
    alternativas: ["Manutenção preventiva", "Monitor maior", "Teclado RGB", "Cabos mais longos"],
    respostaCorreta: 0
  },
  {
    id: 45,
    texto: "Qual componente é normalmente usado para armazenar o sistema operacional?",
    alternativas: ["Mouse", "HD ou SSD", "Caixa de som", "Webcam"],
    respostaCorreta: 1
  },
  {
    id: 46,
    texto: "Qual destas opções é uma consequência de superaquecimento?",
    alternativas: ["Melhora da estabilidade", "Falhas e travamentos", "Maior velocidade de rede", "Mais espaço em disco"],
    respostaCorreta: 1
  },
  {
    id: 47,
    texto: "Qual tipo de memória é usada para guardar dados quando o computador é desligado?",
    alternativas: ["RAM", "Cache", "SSD", "VRAM"],
    respostaCorreta: 2
  },
  {
    id: 48,
    texto: "Qual é a função da placa de rede?",
    alternativas: ["Controlar a temperatura", "Permitir comunicação em rede", "Aumentar a capacidade de armazenamento", "Ler documentos impressos"],
    respostaCorreta: 1
  },
  {
    id: 49,
    texto: "Em uma montagem, qual é o cuidado correto com os componentes delicados?",
    alternativas: ["Manuseá-los com força", "Evitar descargas elétricas e tocar em contatos", "Lavar com água", "Colocar em qualquer posição"],
    respostaCorreta: 1
  },
  {
    id: 50,
    texto: "Qual é a principal vantagem de um SSD em relação a um HD tradicional?",
    alternativas: ["Maior tamanho físico", "Menor velocidade", "Mais rapidez no acesso aos dados", "Não precisa de energia"],
    respostaCorreta: 2
  }
];

const state = {
  currentIndex: 0,
  answers: [],
  completed: false
};

const questionArea = document.getElementById("question-area");
const progressLabel = document.getElementById("progress-label");
const progressPercent = document.getElementById("progress-percent");
const progressFill = document.getElementById("progress-fill");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");
const restartButton = document.getElementById("restart-button");

function renderQuestion() {
  const question = perguntas[state.currentIndex];
  const progress = ((state.currentIndex + 1) / perguntas.length) * 100;
  const answeredIndex = state.answers[state.currentIndex];
  const hasAnswered = typeof answeredIndex === "number";

  questionArea.innerHTML = `
    <h2>${question.id}. ${question.texto}</h2>
    <div class="options">
      ${question.alternativas
        .map((alternativa, index) => {
          let optionClass = "";

          if (hasAnswered) {
            if (index === question.respostaCorreta) {
              optionClass = "correct";
            } else if (index === answeredIndex) {
              optionClass = "incorrect";
            }
          }

          const checked = answeredIndex === index ? "checked" : "";

          return `
            <label class="option ${optionClass}">
              <input type="radio" name="answer" value="${index}" ${checked} />
              <span>${alternativa}</span>
            </label>
          `;
        })
        .join("")}
    </div>
  `;

  questionArea.querySelectorAll('input[name="answer"]').forEach((input) => {
    input.addEventListener("change", () => {
      state.answers[state.currentIndex] = Number(input.value);
      renderQuestion();
    });
  });

  progressLabel.textContent = `Pergunta ${state.currentIndex + 1} de ${perguntas.length}`;
  progressPercent.textContent = `${Math.round(progress)}%`;
  progressFill.style.width = `${progress}%`;

  if (hasAnswered) {
    feedback.className = "feedback";
    feedback.textContent = answeredIndex === question.respostaCorreta
      ? "Correta!"
      : `Incorreta. A resposta correta é: ${question.alternativas[question.respostaCorreta]}`;

    if (answeredIndex === question.respostaCorreta) {
      feedback.classList.add("correct");
    } else {
      feedback.classList.add("incorrect");
    }
  } else {
    feedback.className = "feedback";
    feedback.textContent = "";
  }

  nextButton.textContent = state.currentIndex === perguntas.length - 1 ? "Ver resultado" : "Próxima";
  state.completed = false;
}

function getSelectedAnswer() {
  const checkedInput = document.querySelector('input[name="answer"]:checked');
  if (checkedInput) {
    return Number(checkedInput.value);
  }

  return typeof state.answers[state.currentIndex] === "number" ? state.answers[state.currentIndex] : null;
}

function showResult() {
  const acertos = perguntas.reduce((total, pergunta, index) => {
    return total + (state.answers[index] === pergunta.respostaCorreta ? 1 : 0);
  }, 0);

  const nota = (acertos / perguntas.length) * 10;

  questionArea.innerHTML = `
    <div class="result-card">
      <h2>Quiz concluído!</h2>
      <p class="result-score">Você acertou ${acertos}/${perguntas.length}</p>
      <p class="result-note">Nota ${nota.toFixed(1)}/10</p>
      <p class="result-message">Parabéns por finalizar a revisão. Continue praticando para fortalecer seus conhecimentos em montagem e manutenção.</p>
    </div>
  `;

  progressLabel.textContent = "Quiz concluído";
  progressPercent.textContent = "100%";
  progressFill.style.width = "100%";
  feedback.className = "feedback";
  feedback.textContent = "";
  nextButton.textContent = "Reiniciar";
  state.completed = true;
}

function startQuiz() {
  state.currentIndex = 0;
  state.answers = [];
  state.completed = false;
  renderQuestion();
}

nextButton.addEventListener("click", () => {
  if (state.completed) {
    startQuiz();
    return;
  }

  const selectedAnswer = getSelectedAnswer();

  if (selectedAnswer === null) {
    feedback.textContent = "Selecione uma alternativa para continuar.";
    return;
  }

  state.answers[state.currentIndex] = selectedAnswer;

  if (state.currentIndex === perguntas.length - 1) {
    showResult();
  } else {
    state.currentIndex += 1;
    renderQuestion();
  }
});

restartButton.addEventListener("click", () => {
  startQuiz();
});

startQuiz();
