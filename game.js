"use strict";

const exercises = [
  {
    sentence: "Les réseaux sociaux sont des outils ___ permettent de communiquer rapidement.",
    answer: "qui",
    explanation: "« qui » est le sujet du verbe « permettent » : les outils permettent de communiquer.",
  },
  {
    sentence: "Les vidéos ___ je regarde sont parfois éducatives.",
    answer: "que",
    explanation: "« que » remplace le complément direct : je regarde les vidéos.",
  },
  {
    sentence: "TikTok est une plateforme ___ beaucoup de jeunes passent du temps.",
    answer: "où",
    explanation: "« où » indique un lieu, ici un espace numérique où l'on passe du temps.",
  },
  {
    sentence: "C'est un sujet ___ tout le monde parle.",
    answer: "dont",
    explanation: "« dont » remplace « de ce sujet » : tout le monde parle de ce sujet.",
  },
  {
    sentence: "Les informations ___ tu partages doivent être vérifiées.",
    answer: "que",
    explanation: "« que » remplace le complément direct : tu partages les informations.",
  },
  {
    sentence: "Les personnes ___ utilisent trop leur téléphone dorment parfois mal.",
    answer: "qui",
    explanation: "« qui » est le sujet du verbe « utilisent » : les personnes utilisent leur téléphone.",
  },
  {
    sentence: "Instagram est un espace ___ les influenceurs publient des photos.",
    answer: "où",
    explanation: "« où » indique le lieu dans lequel les influenceurs publient des photos.",
  },
  {
    sentence: "Voilà un article ___ les sources ne sont pas fiables.",
    answer: "dont",
    explanation: "« dont » remplace « de cet article » : les sources de cet article.",
  },
  {
    sentence: "L'application ___ j'utilise tous les jours est très pratique.",
    answer: "que",
    explanation: "« que » remplace le complément direct : j'utilise l'application.",
  },
  {
    sentence: "Les comptes ___ donnent de bons conseils sont utiles.",
    answer: "qui",
    explanation: "« qui » est le sujet du verbe « donnent » : les comptes donnent des conseils.",
  },
];

const state = {
  current: 0,
  answers: Array(exercises.length).fill(null),
  started: false,
};

const homeScreen = document.querySelector("#homeScreen");
const exerciseScreen = document.querySelector("#exerciseScreen");
const startButton = document.querySelector("#startButton");
const homeResetButton = document.querySelector("#homeResetButton");
const backHomeButton = document.querySelector("#backHomeButton");
const progressLabel = document.querySelector("#progressLabel");
const progressBar = document.querySelector("#progressBar");
const scoreLabel = document.querySelector("#scoreLabel");
const questionNumber = document.querySelector("#questionNumber");
const statusBadge = document.querySelector("#statusBadge");
const questionText = document.querySelector("#questionText");
const choiceButtons = [...document.querySelectorAll(".choice-button")];
const feedbackBox = document.querySelector("#feedbackBox");
const prevButton = document.querySelector("#prevButton");
const nextButton = document.querySelector("#nextButton");
const summaryPanel = document.querySelector("#summaryPanel");
const summaryTitle = document.querySelector("#summaryTitle");
const summaryText = document.querySelector("#summaryText");
const correctionList = document.querySelector("#correctionList");
const restartButton = document.querySelector("#restartButton");

function getScore() {
  return state.answers.reduce((total, answer, index) => {
    return total + (answer === exercises[index].answer ? 1 : 0);
  }, 0);
}

function answeredCount() {
  return state.answers.filter(Boolean).length;
}

function renderSentence(sentence, selectedAnswer) {
  const safeSentence = sentence.replace("___", "<<<blank>>>");
  const parts = safeSentence.split("<<<blank>>>");
  const blankText = selectedAnswer || "";
  questionText.innerHTML = `${parts[0]}<span class="blank">${blankText}</span>${parts[1]}`;
}

function setFeedback(exercise, selectedAnswer) {
  feedbackBox.className = "feedback-box";
  statusBadge.className = "";

  if (!selectedAnswer) {
    feedbackBox.classList.add("is-muted");
    feedbackBox.textContent = "Choisis le pronom qui complète le mieux la phrase.";
    statusBadge.textContent = "Choisis une réponse";
    return;
  }

  const isCorrect = selectedAnswer === exercise.answer;
  feedbackBox.classList.add(isCorrect ? "is-correct" : "is-wrong");
  statusBadge.classList.add(isCorrect ? "is-correct" : "is-wrong");
  statusBadge.textContent = isCorrect ? "Correct" : "À revoir";
  feedbackBox.textContent = isCorrect
    ? `Correct : ${exercise.explanation}`
    : `La bonne réponse est « ${exercise.answer} ». ${exercise.explanation}`;
}

function renderChoices(exercise, selectedAnswer) {
  choiceButtons.forEach((button) => {
    const value = button.dataset.answer;
    button.className = "choice-button";
    button.disabled = Boolean(selectedAnswer);

    if (selectedAnswer === value) {
      button.classList.add("is-selected");
      button.classList.add(value === exercise.answer ? "is-correct" : "is-wrong");
    }

    if (selectedAnswer && value === exercise.answer) {
      button.classList.add("is-correct");
    }
  });
}

function renderSummary() {
  const score = getScore();
  const completed = answeredCount() === exercises.length;

  if (!completed) {
    summaryPanel.classList.add("is-hidden");
    return;
  }

  summaryPanel.classList.remove("is-hidden");
  summaryTitle.textContent = `Résultat : ${score}/${exercises.length}`;
  summaryText.textContent =
    score >= 8
      ? "Très bien. Tu distingues le sujet, le complément direct, le lieu et le complément introduit par de."
      : "Bon travail. Relis les phrases à revoir, puis recommence l'exercice.";
  correctionList.innerHTML = exercises
    .map((exercise, index) => `<li>${index + 1}. ${exercise.answer}</li>`)
    .join("");
}

function render() {
  const exercise = exercises[state.current];
  const selectedAnswer = state.answers[state.current];
  const score = getScore();
  const progress = ((state.current + 1) / exercises.length) * 100;
  const plural = score > 1 ? "s" : "";

  homeScreen.classList.toggle("is-hidden", state.started);
  exerciseScreen.classList.toggle("is-hidden", !state.started);
  progressLabel.textContent = `Question ${state.current + 1} sur ${exercises.length}`;
  progressBar.style.width = `${progress}%`;
  scoreLabel.textContent = `${score} bonne${plural} réponse${plural}`;
  questionNumber.textContent = `Phrase ${state.current + 1}`;

  renderSentence(exercise.sentence, selectedAnswer);
  renderChoices(exercise, selectedAnswer);
  setFeedback(exercise, selectedAnswer);
  renderSummary();

  prevButton.disabled = state.current === 0;
  nextButton.disabled = !selectedAnswer;
  nextButton.textContent = state.current === exercises.length - 1 ? "Voir le résultat" : "Suivant";
}

function startExercise() {
  state.started = true;
  render();
  exerciseScreen.scrollIntoView({ behavior: "smooth", block: "start" });
}

function goHome() {
  state.started = false;
  render();
  document.querySelector(".app-shell").scrollIntoView({ behavior: "smooth" });
}

function chooseAnswer(answer) {
  if (!state.started) return;
  if (state.answers[state.current]) return;
  state.answers[state.current] = answer;
  render();
}

function goNext() {
  if (!state.started || !state.answers[state.current]) return;

  if (state.current < exercises.length - 1) {
    state.current += 1;
    render();
    return;
  }

  summaryPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function goPrevious() {
  if (!state.started) return;

  if (state.current > 0) {
    state.current -= 1;
    render();
  }
}

function resetExercise(showHome = true) {
  state.current = 0;
  state.answers = Array(exercises.length).fill(null);
  state.started = !showHome;
  render();
  document.querySelector(".app-shell").scrollIntoView({ behavior: "smooth" });
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => chooseAnswer(button.dataset.answer));
});

startButton.addEventListener("click", startExercise);
homeResetButton.addEventListener("click", () => resetExercise(true));
backHomeButton.addEventListener("click", goHome);
nextButton.addEventListener("click", goNext);
prevButton.addEventListener("click", goPrevious);
restartButton.addEventListener("click", () => resetExercise(true));

window.addEventListener("keydown", (event) => {
  const keyMap = {
    1: "qui",
    2: "que",
    3: "où",
    4: "dont",
  };

  if (keyMap[event.key]) chooseAnswer(keyMap[event.key]);
  if (event.key === "ArrowRight") goNext();
  if (event.key === "ArrowLeft") goPrevious();
});

render();