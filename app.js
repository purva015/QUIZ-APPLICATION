// STATE 
let questions = [];
let currentIndex = 0;
let score = 0;
let answered = false;

// ─── DOM REFS 
const questionEl = document.querySelector('.ques p');
const answerEl = document.querySelector('.ans');
const nextBtn = document.querySelector('.next-btn');
const questionCounter = document.querySelector('.updateng-entity ul li:first-child');
const scoreEl = document.querySelector('.updateng-entity ul li:last-child');

// (API returns encoded strings) 
function decode(str) {
  const txt = document.createElement('textarea');
  txt.innerHTML = str;
  return txt.value;
}

// ─── SHUFFLE ARRAY 
function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

// ─── FETCH ALL 10 QUESTIONS FROM API 
async function fetchQuestions() {
  questionEl.textContent = 'Loading questions...';
  answerEl.innerHTML = '';
  nextBtn.disabled = true;

  try {
    const res = await fetch('https://opentdb.com/api.php?amount=10&category=18&difficulty=medium&type=multiple');
    const data = await res.json();

    if (data.response_code !== 0) throw new Error('API error');

    questions = data.results.map(q => ({
      question: decode(q.question),
      correct: decode(q.correct_answer),
      options: shuffle([
        decode(q.correct_answer),
        ...q.incorrect_answers.map(decode)
      ])
    }));

    renderQuestion();
  } catch (err) {
    questionEl.textContent = '⚠️ Failed to load. Please refresh the page.';
    console.error(err);
  }
}

// ─── RENDER CURRENT QUESTION 
function renderQuestion() {
  answered = false;
  nextBtn.disabled = true;

  const q = questions[currentIndex];
  questionEl.textContent = `${currentIndex + 1}. ${q.question}`;
  questionCounter.textContent = `Question: ${currentIndex + 1}/10`;

  // Update next/finish button label
  nextBtn.textContent = currentIndex === 9 ? 'Finish ✓' : 'Next →';

  // Render options
  answerEl.innerHTML = '';
  q.options.forEach((option, i) => {
    const label = document.createElement('label');
    const letters = ['A', 'B', 'C', 'D'];
    label.innerHTML = `
      <input type="radio" name="quiz" value="${option}">
      ${letters[i]}) ${option}
    `;
    label.querySelector('input').addEventListener('change', () => handleAnswer(option, label));
    answerEl.appendChild(label);
  });
}

// ─── HANDLE ANSWER SELECTION 
function handleAnswer(selected, selectedLabel) {
  if (answered) return;
  answered = true;

  const correct = questions[currentIndex].correct;

  // Disable all inputs
  answerEl.querySelectorAll('input[type="radio"]').forEach(input => {
    input.disabled = true;
  });

  // Highlight correct answer green on all labels
  answerEl.querySelectorAll('label').forEach(lbl => {
    const val = lbl.querySelector('input').value;
    if (val === correct) {
      lbl.style.backgroundColor = '#d4edda';
      lbl.style.border = '2px solid #22c55e';
      lbl.style.borderRadius = '6px';
      lbl.style.color = '#155724';
      lbl.style.padding = '6px 10px';
    }
  });

  // If wrong, highlight selected label red
  if (selected !== correct) {
    selectedLabel.style.backgroundColor = '#f8d7da';
    selectedLabel.style.border = '2px solid #ef4444';
    selectedLabel.style.borderRadius = '6px';
    selectedLabel.style.color = '#721c24';
    selectedLabel.style.padding = '6px 10px';
  } else {
    score++;
    scoreEl.textContent = `Score: ${score}`;
  }

  nextBtn.disabled = false;
}

// ─── NEXT BUTTON 
nextBtn.addEventListener('click', () => {
  if (currentIndex >= 9) {
    showFinalScore();
    return;
  }
  currentIndex++;
  renderQuestion();
});

// ─── FINAL SCORE SCREEN 
function showFinalScore() {
  const percent = Math.round((score / 10) * 100);
  let emoji = '😐', message = 'Keep practicing!';
  if (percent >= 80) { emoji = '🏆'; message = 'Excellent work!'; }
  else if (percent >= 60) { emoji = '👍'; message = 'Good job!'; }
  else if (percent >= 40) { emoji = '📚'; message = 'Keep studying!'; }

  document.querySelector('.content').innerHTML = `
    <h1>QUIZ APPLICATION</h1>
    <div style="
      background: white;
      width: 80vw;
      border-radius: 12px;
      padding: 40px 24px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      margin-top: 20px;
    ">
      <div style="font-size: 4rem;">${emoji}</div>
      <h2 style="font-size: 1.6rem;">Quiz Complete!</h2>
      <p style="font-size: 3rem; font-weight: 800; color: darkslateblue;">${percent}%</p>
      <p style="font-size: 1rem; color: #444;">You scored <strong>${score}</strong> out of <strong>10</strong></p>
      <p style="font-size: 1.1rem; font-weight: 600; color: darkslateblue;">${message}</p>
      <button onclick="location.reload()" style="
        width: 100%;
        padding: 14px;
        background-color: bisque;
        border: none;
        border-radius: 8px;
        font-size: 1.1rem;
        font-weight: bold;
        cursor: pointer;
        margin-top: 10px;
        transition: background-color 0.2s;
      " onmouseover="this.style.backgroundColor='rgb(240,185,114)'" onmouseout="this.style.backgroundColor='bisque'">
        🔄 Reset & Play Again
      </button>
    </div>
  `;
}


fetchQuestions();
