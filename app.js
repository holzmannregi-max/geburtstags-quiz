const { questions, results, calculateResult } = BirthdayQuiz;

const screens = {
  start: document.getElementById("start-screen"),
  quiz: document.getElementById("quiz-screen"),
  result: document.getElementById("result-screen")
};

const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");
const yesButton = document.getElementById("yes-button");
const noButton = document.getElementById("no-button");
const backButton = document.getElementById("back-button");
const progressLabel = document.getElementById("progress-label");
const progressPercent = document.getElementById("progress-percent");
const progressBar = document.getElementById("progress-bar");
const progressFill = document.getElementById("progress-fill");
const questionNumber = document.getElementById("question-number");
const questionTitle = document.getElementById("question-title");
const resultIcon = document.getElementById("result-icon");
const resultTitle = document.getElementById("result-title");
const resultDescription = document.getElementById("result-description");
const confetti = document.getElementById("confetti");

const state = {
  currentQuestion: 0,
  answers: []
};

let confettiTimer;

function showScreen(activeScreen) {
  Object.entries(screens).forEach(([name, screen]) => {
    screen.hidden = name !== activeScreen;
  });
}

function renderQuestion() {
  const index = state.currentQuestion;
  const progress = index + 1;
  const percent = Math.round((progress / questions.length) * 100);

  questionNumber.textContent = `Frage ${progress}`;
  questionTitle.textContent = questions[index].text;
  progressLabel.textContent = `Frage ${progress} von ${questions.length}`;
  progressPercent.textContent = `${percent} %`;
  progressBar.setAttribute("aria-valuenow", String(progress));
  progressFill.style.width = `${percent}%`;
  backButton.disabled = index === 0;
  questionTitle.focus({ preventScroll: true });
}

function startQuiz() {
  window.clearTimeout(confettiTimer);
  confetti.replaceChildren();
  state.currentQuestion = 0;
  state.answers = [];
  showScreen("quiz");
  renderQuestion();
}

function createConfetti() {
  confetti.replaceChildren();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const colors = ["#7057d9", "#e85d9e", "#f4bd4f", "#65c6b4", "#ffffff"];
  for (let index = 0; index < 42; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.setProperty("--x", `${Math.random() * 100}%`);
    piece.style.setProperty("--delay", `${Math.random() * 0.8}s`);
    piece.style.setProperty("--duration", `${2.4 + Math.random() * 1.8}s`);
    piece.style.setProperty("--rotation", `${Math.random() * 360}deg`);
    piece.style.backgroundColor = colors[index % colors.length];
    confetti.appendChild(piece);
  }

  confettiTimer = window.setTimeout(() => confetti.replaceChildren(), 5200);
}

function showResult() {
  const resultId = calculateResult(state.answers);
  const result = results[resultId];

  resultIcon.textContent = result.icon;
  resultTitle.textContent = result.title;
  resultDescription.textContent = result.description;
  screens.result.dataset.result = resultId;
  showScreen("result");
  createConfetti();
  resultTitle.focus({ preventScroll: true });
}

function answerQuestion(answer) {
  state.answers[state.currentQuestion] = answer;
  if (state.currentQuestion === questions.length - 1) {
    showResult();
    return;
  }
  state.currentQuestion += 1;
  renderQuestion();
}

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", startQuiz);
yesButton.addEventListener("click", () => answerQuestion(true));
noButton.addEventListener("click", () => answerQuestion(false));
backButton.addEventListener("click", () => {
  if (state.currentQuestion === 0) {
    return;
  }
  state.currentQuestion -= 1;
  state.answers.length = state.currentQuestion;
  renderQuestion();
});
