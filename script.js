const questions = [
  { category: "CIÊNCIA", question: "Qual é o planeta conhecido como Planeta Vermelho?", answers: ["Vénus", "Marte", "Júpiter", "Mercúrio"], correct: 1 },
  { category: "GEOGRAFIA", question: "Qual é a capital de Portugal?", answers: ["Porto", "Coimbra", "Lisboa", "Braga"], correct: 2 },
  { category: "MATEMÁTICA", question: "Quanto é 9 × 7?", answers: ["56", "63", "72", "49"], correct: 1 },
  { category: "NATUREZA", question: "Qual é o maior animal do planeta?", answers: ["Elefante-africano", "Tubarão-branco", "Girafa", "Baleia-azul"], correct: 3 },
  { category: "HISTÓRIA", question: "Em que ano chegou o ser humano à Lua pela primeira vez?", answers: ["1959", "1969", "1979", "1989"], correct: 1 },
  { category: "TECNOLOGIA", question: "O que significa a sigla CPU?", answers: ["Central Processing Unit", "Computer Power Utility", "Control Program User", "Central Pixel Unit"], correct: 0 },
  { category: "DESPORTO", question: "Quantos jogadores de cada equipa estão em campo no início de um jogo de futebol?", answers: ["9", "10", "11", "12"], correct: 2 },
  { category: "CULTURA GERAL", question: "Quantas cores tem tradicionalmente o arco-íris?", answers: ["5", "6", "7", "8"], correct: 2 }
];

let currentQuestion = 0;
let activeTeam = 0;
let scores = [0, 0];
let answered = false;

const $ = (id) => document.getElementById(id);
const answerLetters = ["A", "B", "C", "D"];

function renderQuestion() {
  const item = questions[currentQuestion];
  answered = false;
  $("question-number").textContent = `PERGUNTA ${currentQuestion + 1} / ${questions.length}`;
  $("progress-fill").style.width = `${(currentQuestion + 1) / questions.length * 100}%`;
  $("category").textContent = item.category;
  $("question").textContent = item.question;
  $("feedback").textContent = "Escolhe a resposta certa para ganhar pontos.";
  $("feedback").className = "feedback";
  $("next-question").disabled = true;
  $("next-question").textContent = currentQuestion === questions.length - 1 ? "Ver resultado →" : "Próxima pergunta →";
  $("answers").replaceChildren();

  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.innerHTML = `<span class="answer-key">${answerLetters[index]}</span><span></span>`;
    button.querySelector("span:last-child").textContent = answer;
    button.addEventListener("click", () => chooseAnswer(index));
    $("answers").append(button);
  });
  updateTeams();
}

function chooseAnswer(index) {
  if (answered) return;
  answered = true;
  const item = questions[currentQuestion];
  const buttons = [...$("answers").children];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === item.correct) button.classList.add("correct");
    else if (i === index) button.classList.add("wrong");
  });

  if (index === item.correct) {
    scores[activeTeam] += 10;
    $("feedback").textContent = `Certo! +10 pontos para ${teamName(activeTeam)}.`;
    $("feedback").className = "feedback good";
  } else {
    $("feedback").textContent = `Não foi desta vez. A resposta certa era: ${item.answers[item.correct]}.`;
    $("feedback").className = "feedback bad";
  }
  $("next-question").disabled = false;
  updateTeams();
}

function teamName(index) {
  return $(`team-name-${index}`).value.trim() || `Equipa ${index + 1}`;
}

function updateTeams() {
  [0, 1].forEach((team) => {
    $(`score-${team}`).textContent = scores[team];
    $(`team-card-${team}`).classList.toggle("active", team === activeTeam);
  });
  $("active-team-name").textContent = teamName(activeTeam);
  $("active-team-name").style.color = activeTeam === 0 ? "var(--blue)" : "var(--purple)";
}

$("switch-team").addEventListener("click", () => {
  activeTeam = 1 - activeTeam;
  updateTeams();
});

$("next-question").addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    activeTeam = 1 - activeTeam;
    renderQuestion();
    return;
  }
  showResults();
});

function showResults() {
  const winner = scores[0] === scores[1] ? "Empate!" : `${teamName(scores[0] > scores[1] ? 0 : 1)} venceu!`;
  $("category").textContent = "FIM DO JOGO";
  $("question").textContent = winner;
  $("answers").replaceChildren();
  $("feedback").textContent = `Resultado final: ${teamName(0)} — ${scores[0]} pontos · ${teamName(1)} — ${scores[1]} pontos.`;
  $("feedback").className = "feedback good";
  $("next-question").disabled = false;
  $("next-question").textContent = "Jogar novamente ↻";
  $("next-question").onclick = () => {
    currentQuestion = 0;
    activeTeam = 0;
    scores = [0, 0];
    $("next-question").onclick = null;
    renderQuestion();
  };
  $("progress-fill").style.width = "100%";
  $("question-number").textContent = "JOGO CONCLUÍDO";
}

$("team-name-0").addEventListener("input", updateTeams);
$("team-name-1").addEventListener("input", updateTeams);
renderQuestion();
