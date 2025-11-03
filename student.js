const unitSelect = document.getElementById("unitSelect");
const startBtn = document.getElementById("startBtn");
const startContainer = document.getElementById("startContainer");
const quizContainer = document.getElementById("quizContainer");
const quizQuestion = document.getElementById("quizQuestion");
const answerInput = document.getElementById("answerInput");
const answerBtn = document.getElementById("answerBtn");
const endBtn = document.getElementById("endBtn");
const feedback = document.getElementById("feedback");
const scoreContainer = document.getElementById("scoreContainer");
const scoreText = document.getElementById("scoreText");
const mistakeList = document.getElementById("mistakeList");
const reviewBtn = document.getElementById("reviewBtn");
const finishBtn = document.getElementById("finishBtn");

let quizWords = [];
let currentIndex = 0;
let score = 0;
let mistakes = [];
let answered = false;

function loadUnits() {
  const units = JSON.parse(localStorage.getItem("units") || "{}");
  unitSelect.innerHTML = "";
  Object.keys(units).forEach(name => {
    const opt = document.createElement("option");
    opt.value = name;
    opt.textContent = name;
    unitSelect.appendChild(opt);
  });
}

function startQuiz() {
  const units = JSON.parse(localStorage.getItem("units") || "{}");
  const selected = unitSelect.value;
  if (!selected) return alert("単元を選んでください。");

  quizWords = Object.entries(units[selected]);
  if (quizWords.length === 0) return alert("この単元には単語がありません。");

  currentIndex = 0;
  score = 0;
  mistakes = [];

  startContainer.style.display = "none";
  scoreContainer.style.display = "none";
  quizContainer.style.display = "block";
  showQuestion();
}

function showQuestion() {
  if (currentIndex >= quizWords.length) {
    endQuiz();
    return;
  }

  const [jp] = quizWords[currentIndex];
  quizQuestion.textContent = `${jp} の英語は？`;
  answerInput.value = "";
  feedback.textContent = "";
  answered = false;
  answerInput.focus();
}

function checkAnswer() {
  if (answered) {
    nextQuestion();
    return;
  }

  const userAnswer = answerInput.value.trim().toLowerCase();
  const [jp, correct] = quizWords[currentIndex];
  const correctLower = correct.trim().toLowerCase();

  if (userAnswer === "") {
    feedback.textContent = "入力してください。";
    feedback.style.color = "gray";
    return;
  }

  if (userAnswer === correctLower) {
    feedback.textContent = "⭕ 正解！";
    feedback.style.color = "green";
    score++;
  } else {
    feedback.textContent = `❌ 不正解（正答：${correct}）`;
    feedback.style.color = "red";
    mistakes.push([jp, correct]);
  }

  answered = true;
}

function nextQuestion() {
  currentIndex++;
  showQuestion();
}

function endQuiz() {
  quizContainer.style.display = "none";
  scoreContainer.style.display = "block";
  scoreText.textContent = `スコア：${score} / ${quizWords.length}`;

  mistakeList.innerHTML = "<h3>間違えた単語</h3>";
  if (mistakes.length === 0) {
    mistakeList.innerHTML += "<p>全問正解！</p>";
  } else {
    const ul = document.createElement("ul");
    mistakes.forEach(([jp, en]) => {
      const li = document.createElement("li");
      li.textContent = `${jp} → ${en}`;
      ul.appendChild(li);
    });
    mistakeList.appendChild(ul);
  }
}

function reviewMistakes() {
  if (mistakes.length === 0) {
    alert("間違えた問題はありません！");
    return;
  }

  quizWords = mistakes;
  currentIndex = 0;
  score = 0;
  mistakes = [];

  scoreContainer.style.display = "none";
  quizContainer.style.display = "block";
  showQuestion();
}

function finishTest() {
  scoreContainer.style.display = "none";
  startContainer.style.display = "block";
  alert("お疲れさまでした！");
}

// ✅ イベント登録
startBtn.addEventListener("click", startQuiz);
answerBtn.addEventListener("click", checkAnswer);
endBtn.addEventListener("click", endQuiz);
reviewBtn.addEventListener("click", reviewMistakes);
finishBtn.addEventListener("click", finishTest);

// ✅ Enterキーで回答→もう一度Enterで次へ
answerInput.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    e.preventDefault();
    checkAnswer();
  }
});

loadUnits();