# 🧠 JavaScript Quiz Application

A dynamic quiz web application that fetches Computer Science questions from the [Open Trivia Database API](https://opentdb.com/) and tests your knowledge with 10 multiple choice questions.

---

## 📸 Preview

```
┌─────────────────────────────┐
│      QUIZ APPLICATION       │
├─────────────────────────────┤
│  Question: 1/10  | Score: 0 │
├─────────────────────────────┤
│  1. What does typeof null   │
│     return in JavaScript?   │
├─────────────────────────────┤
│  ○ A) "null"                │
│  ○ B) "undefined"           │
│  ● C) "object"   ✅ GREEN   │
│  ○ D) "string"              │
├─────────────────────────────┤
│         [ Next → ]          │
└─────────────────────────────┘
```

---

## 🚀 Features

- ✅ Fetches 10 fresh questions every time from Open Trivia DB API
- ✅ Multiple choice (4 options) with radio buttons
- ✅ Answer highlighted **green** if correct, **red** if wrong
- ✅ Correct answer always revealed after selection
- ✅ Score updates in real-time
- ✅ Question counter updates (1/10 → 2/10 → ...)
- ✅ Options shuffled randomly so correct answer isn't predictable
- ✅ Final score screen with percentage and emoji rating
- ✅ Reset & Play Again button

---

## 📁 Project Structure

```
quiz-app/
│
├── index.html       # Main HTML structure
├── style.css        # Styling and layout
├── app.js           # All JavaScript logic
└── README.md        # Project documentation
```

---

## 🔧 How to Run

No installation needed. Just open in browser:

1. Clone or download the project
```bash
git clone https://github.com/your-username/quiz-app.git
```

2. Open `index.html` in your browser
```
Just double-click index.html  OR  use Live Server in VS Code
```

> ⚠️ Requires internet connection to fetch questions from the API.

---

## 🌐 API Used

**Open Trivia Database** — free, no API key required

```
https://opentdb.com/api.php?amount=10&category=18&difficulty=medium&type=multiple
```

| Parameter  | Value    | Meaning                        |
|------------|----------|--------------------------------|
| `amount`   | 10       | Number of questions            |
| `category` | 18       | Computer Science               |
| `difficulty` | medium | Medium difficulty level        |
| `type`     | multiple | Multiple choice questions only |

---

## 🧠 How the Logic Works

```
Page loads
    │
    ▼
fetchQuestions()  ──→  API call to OpenTDB
    │                       │
    │               Store 10 questions in array
    │
    ▼
renderQuestion()  ──→  Display question[currentIndex]
    │                       │
    │               Create 4 option labels dynamically
    │               Attach click event to each option
    │
    ▼
handleAnswer()    ──→  User clicks an option
    │                       │
    │               Lock all options (disable inputs)
    │               Highlight correct → GREEN
    │               Highlight wrong selected → RED
    │               Update score if correct
    │               Enable Next button
    │
    ▼
Next Button Click ──→  currentIndex++
    │                       │
    │               If index < 10 → renderQuestion()
    │               If index = 10 → showFinalScore()
    │
    ▼
showFinalScore()  ──→  Display result screen
                            │
                        Score % + emoji + message
                        Reset button → location.reload()
```

---

## 📊 Score Rating

| Score     | Percentage | Emoji | Message           |
|-----------|------------|-------|-------------------|
| 8–10      | 80–100%    | 🏆    | Excellent work!   |
| 6–7       | 60–79%     | 👍    | Good job!         |
| 4–5       | 40–59%     | 📚    | Keep studying!    |
| 0–3       | 0–39%      | 😐    | Keep practicing!  |

---

## 🛠️ Key JavaScript Concepts Used

| Concept | Where Used |
|---|---|
| `async / await` | Fetching data from API |
| `fetch()` | Making the API request |
| `Array.map()` | Transforming API data |
| `Array.sort()` | Shuffling answer options |
| `addEventListener` | Handling answer clicks |
| `innerHTML` | Dynamically rendering questions |
| `DOM manipulation` | Updating score, counter, colors |
| Template literals | Building HTML strings in JS |

---

## 💡 What I Learned Building This

- How to fetch and use data from a public API
- How to dynamically create and render HTML with JavaScript
- How to manage application state with variables
- How to prevent multiple answer selections with a flag
- How to decode HTML entities returned by APIs
- How to structure a project with separate HTML, CSS, JS files

---

## 🔮 Future Improvements

- [ ] Add a countdown timer per question
- [ ] Add difficulty selector (easy / medium / hard)
- [ ] Add category selector (JS, Python, General etc.)
- [ ] Add sound effects on correct / wrong answer
- [ ] Store high score in localStorage
- [ ] Add progress bar instead of just counter

---

## 👨‍💻 Author
purva ughade
Built as a learning project to practice JavaScript, API integration, and DOM manipulation.

---

## 📄 License

This project is open source and free to use for learning purposes.