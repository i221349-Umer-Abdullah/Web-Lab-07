const questions = [
  {
    text: "Which keyword declares a constant in JavaScript?",
    choices: ["const", "let", "var", "fixed"],
    correct: "const"
  },
  {
    text: "Which DOM method returns the first matching element?",
    choices: [
      "querySelector()",
      "getManyElements()",
      "findElement()",
      "closestAll()"
    ],
    correct: "querySelector()"
  },
  {
    text: "Which event runs when a form is submitted?",
    choices: ["submit", "input", "hover", "dragstart"],
    correct: "submit"
  },
  {
    text: "What does localStorage store?",
    choices: [
      "Only arrays",
      "Only numbers",
      "String key-value pairs",
      "Only JSON objects"
    ],
    correct: "String key-value pairs"
  },
  {
    text: "Which array method creates a new transformed array?",
    choices: ["forEach()", "map()", "splice()", "sort()"],
    correct: "map()"
  }
];

const quizCard = document.querySelector("#quizCard");
const resultCard = document.querySelector("#resultCard");
const progressFill = document.querySelector("#progressFill");
const stepText = document.querySelector("#stepText");
const prompt = document.querySelector("#prompt");
const answers = document.querySelector("#answers");
const backBtn = document.querySelector("#backBtn");
const nextBtn = document.querySelector("#nextBtn");
const finishBtn = document.querySelector("#finishBtn");
const resultBody = document.querySelector("#resultBody");
const summaryText = document.querySelector("#summaryText");

const state = {
  index: 0,
  picked: Array(questions.length).fill(null)
};

function paintProgress() {
  const percent = ((state.index + 1) / questions.length) * 100;
  progressFill.style.width = `${percent}%`;
}

function paintControls() {
  backBtn.disabled = state.index === 0;
  const atLast = state.index === questions.length - 1;
  nextBtn.classList.toggle("hidden", atLast);
  finishBtn.classList.toggle("hidden", !atLast);
}

function createChoice(choiceText, i) {
  const label = document.createElement("label");
  label.className = "option";
  label.setAttribute("for", `choice-${i}`);

  const input = document.createElement("input");
  input.type = "radio";
  input.id = `choice-${i}`;
  input.name = "answer";
  input.value = choiceText;
  input.checked = state.picked[state.index] === choiceText;
  input.addEventListener("change", () => {
    state.picked[state.index] = choiceText;
  });

  label.appendChild(input);
  label.append(` ${choiceText}`);
  return label;
}

function renderQuestion() {
  const current = questions[state.index];
  stepText.textContent = `Question ${state.index + 1} of ${questions.length}`;
  prompt.textContent = current.text;

  answers.innerHTML = "";
  current.choices.forEach((choice, i) => {
    answers.appendChild(createChoice(choice, i));
  });

  paintProgress();
  paintControls();
}

function renderResults() {
  resultBody.innerHTML = "";
  let score = 0;

  questions.forEach((q, i) => {
    const pickedAnswer = state.picked[i];
    const isCorrect = pickedAnswer === q.correct;
    const marks = isCorrect ? 2 : 0;
    score += marks;

    const row = document.createElement("tr");
    row.className = isCorrect ? "ok" : "bad";
    row.innerHTML = `
      <td>${q.text}</td>
      <td>${pickedAnswer || "Not attempted"}</td>
      <td>${q.correct}</td>
      <td>${marks}</td>
    `;
    resultBody.appendChild(row);
  });

  summaryText.textContent = `Total: ${score} / ${questions.length * 2}`;
}

backBtn.addEventListener("click", () => {
  state.index -= 1;
  renderQuestion();
});

nextBtn.addEventListener("click", () => {
  state.index += 1;
  renderQuestion();
});

finishBtn.addEventListener("click", () => {
  renderResults();
  quizCard.classList.add("hidden");
  resultCard.classList.remove("hidden");
});

renderQuestion();
