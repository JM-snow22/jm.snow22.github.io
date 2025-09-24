// script.js 🎮

// Preguntas (puedes editar/agregar más)
const questions = [
  {
    question: "¿Qué caracteriza a una ecuación diferencial homogénea con coeficientes constantes?",
    answers: [
      { text: "Todos los términos dependen solo de y y sus derivadas", correct: true },
      { text: "Tiene términos independientes de la variable", correct: false },
      { text: "Solo se resuelve con métodos numéricos", correct: false },
      { text: "Siempre tiene soluciones periódicas", correct: false },
    ],
  },
  {
    question: "Si la ecuación es y'' + 5y' + 6y = 0, ¿qué tipo de raíces tiene la ecuación característica?",
    answers: [
      { text: "Dos raíces reales distintas", correct: true },
      { text: "Una raíz real repetida", correct: false },
      { text: "Raíces complejas conjugadas", correct: false },
      { text: "No tiene raíces", correct: false },
    ],
  },
  {
    question: "El discriminante Δ = a² - 4b sirve para…",
    answers: [
      { text: "Determinar el tipo de raíces de la ecuación característica", correct: true },
      { text: "Calcular la derivada de la solución", correct: false },
      { text: "Encontrar el valor de y(0)", correct: false },
      { text: "Definir el orden de la ecuación", correct: false },
    ],
  },
  {
    question: "Si Δ < 0, ¿qué forma tiene la solución general?",
    answers: [
      { text: "Solución con senos y cosenos (raíz compleja)", correct: true },
      { text: "Exponenciales reales distintas", correct: false },
      { text: "Exponencial por polinomio", correct: false },
      { text: "Constante", correct: false },
    ],
  },
  {
    question: "Para la ecuación y'' - 4y' + 4y = 0, la solución general es:",
    answers: [
      { text: "y(t) = (C1 + C2t) e^(2t)", correct: true },
      { text: "y(t) = C1 e^(2t) + C2 e^(-2t)", correct: false },
      { text: "y(t) = C1 cos(2t) + C2 sin(2t)", correct: false },
      { text: "y(t) = C1 e^t + C2 e^(-t)", correct: false },
    ],
  },
];

// Variables de estado
let currentQuestionIndex = 0;
let score = 0;

// Elementos del DOM
const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const endScreen = document.getElementById("endScreen");
const questionText = document.getElementById("questionText");
const answersGrid = document.getElementById("answersGrid");
const feedbackBox = document.getElementById("feedbackBox");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const scoreValue = document.getElementById("scoreValue");
const btnNext = document.getElementById("btnNext");
const btnStart = document.getElementById("btnStart");
const btnQuit = document.getElementById("btnQuit");
const finalScore = document.getElementById("finalScore");
const endMessage = document.getElementById("endMessage");
const endTitle = document.getElementById("endTitle");
const endBadge = document.getElementById("endBadge");
const btnRestart = document.getElementById("btnRestart");

// Iniciar juego
btnStart.addEventListener("click", () => {
  startScreen.classList.remove("active");
  gameScreen.classList.add("active");
  startGame();
});

btnQuit.addEventListener("click", endGame);
btnRestart.addEventListener("click", () => {
  endScreen.classList.remove("active");
  gameScreen.classList.add("active");
  startGame();
});

function startGame() {
  currentQuestionIndex = 0;
  score = 0;
  scoreValue.textContent = score;
  showQuestion();
}

function showQuestion() {
  resetState();
  const currentQuestion = questions[currentQuestionIndex];
  questionText.textContent = currentQuestion.question;
  progressText.textContent = `Pregunta ${currentQuestionIndex + 1} / ${questions.length}`;
  progressFill.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("btn");
    button.addEventListener("click", () => selectAnswer(button, answer.correct));
    answersGrid.appendChild(button);
  });
}

function resetState() {
  btnNext.disabled = true;
  feedbackBox.textContent = "";
  answersGrid.innerHTML = "";
}

function selectAnswer(button, correct) {
  const buttons = answersGrid.querySelectorAll("button");

  buttons.forEach((btn) => {
    btn.disabled = true;
  });

  if (correct) {
    button.classList.add("correct");
    feedbackBox.textContent = "¡Correcto!";
    feedbackBox.style.color = "var(--success)";
    score++;
    scoreValue.textContent = score;
  } else {
    button.classList.add("wrong");
    feedbackBox.textContent = "Incorrecto. La respuesta correcta era:";
    feedbackBox.style.color = "var(--error)";
    // Resaltar la correcta
    const correctButton = Array.from(buttons).find(
      (btn) =>
        questions[currentQuestionIndex].answers.find(
          (a) => a.text === btn.textContent
        ).correct
    );
    if (correctButton) correctButton.classList.add("correct");
  }

  btnNext.disabled = false;
}

// Avanzar preguntas
btnNext.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    endGame();
  }
});

function endGame() {
  gameScreen.classList.remove("active");
  endScreen.classList.add("active");

  finalScore.textContent = `${score} / ${questions.length}`;

  let message = "";
  let badge = "";

  if (score === questions.length) {
    message = "¡Excelente! Dominas el tema por completo.";
    badge = "Maestro de EDO";
  } else if (score >= questions.length * 0.6) {
    message = "Muy bien, aunque aún puedes reforzar algunos conceptos.";
    badge = "Avanzado";
  } else {
    message = "Sigue practicando, ¡no te rindas!";
    badge = "Principiante";
  }

  endMessage.textContent = message;
  endBadge.textContent = badge;
}
