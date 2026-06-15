let level = "";
let questions = [];
let currentIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let paused = false;

// ---------- QUIZ DATA ----------
const quizData = {
  easy: [
    { q: "What does HTML stand for?", img: "images/htmllogo.png", o: ["Hyper Text Markup Language", "High Text", "Hyperlinks", "Home Tool"], a: 0 },
    { q: "Which tag is for images?", img: "images/htmllogo.png", o: ["<div>", "<img>", "<p>", "<span>"], a: 1 },
    { q: "Which language styles web pages?", img: "images/csslogo.png", o: ["HTML", "Java", "CSS", "Python"], a: 2 },
    { q: "which of the following are physical device of a computer?", img: "images/jslogo.png", o: ["Software", "package", "Hardware", "System software"], a: 2 },
    { q: "HTML file extension?", img: "images/htmllogo.png", o: [".css", ".js", ".html", ".exe"], a: 2 },
    { q: "CSS is used for?", img: "images/csslogo.png", o: ["Logic", "Styling", "Data", "Security"], a: 1 },
    { q: "JS symbol for comment?", img: "images/jslogo.png", o: ["//", "#", "<!--", "**"], a: 0 },
    { q: "Button tag?", img: "images/htmllogo.png", o: ["<btn>", "<click>", "<button>", "<input>"], a: 2 },
    { q: "Text color property?", img: "images/csslogo.png", o: ["font", "bg", "color", "style"], a: 2 },
    { q: "JS is a?", img: "images/jslogo.png", o: ["Markup", "Style", "Programming", "Query"], a: 2 }
  ],

  medium: [
    { q: "Which prints output?", img: "images/jslogo.png", o: ["print()", "log()", "console.log()", "output()"], a: 2 },
    { q: "who is Father of computer?", img: "images/jslogo.png", o: [" James Gosling", "charles babbage", "Dennis Ritchie", "Bjarne Stroustrup"], a: 1 },
    { q: "Link CSS tag?", img: "images/htmllogo.png", o: ["<style>", "<css>", "<link>", "<script>"], a: 2 },
    { q: "Which of the following devices provides the communication between a computer and the outer world?", img: "images/htmllogo.png", o: ["Compact", "I/O", "path", "storage"], a: 1 },
    { q: "Box model includes?", img: "images/csslogo.png", o: ["Margin, Border, Padding, Content", "Font", "Align", "Float"], a: 0 },
    { q: "Equality operator?", img: "images/jslogo.png", o: ["=", "==", "+", "!="], a: 1 },
    { q: "List tag?", img: "images/htmllogo.png", o: ["<ul>", "<table>", "<div>", "<form>"], a: 0 },
    { q: " Which of the following can access the server?", img: "images/jslogo.png", o: ["Web Client", "User", "web Beowser", "Web Server"], a: 0 },
    { q: "Bold text?", img: "images/csslogo.png", o: ["font-style", "font-weight", "text-bold", "bold"], a: 1 },
    { q: "Form tag?", img: "images/htmllogo.png", o: ["<input>", "<form>", "<table>", "<div>"], a: 1 }
  ],

  hard: [
    { q: "Which is not language?", img: "images/htmllogo.png", o: ["Python", "HTML", "Java", "C++"], a: 1 },
    { q: "Constant keyword?", img: "images/jslogo.png", o: ["var", "let", "const", "static"], a: 2 },
    { q: "DOM stands for?", img: "images/jslogo.png", o: ["Document Object Model", "Data Model", "Digital Object", "Design Model"], a: 0 },
    { q: " Which of the following language does the computer understand?", img: "images/csslogo.png", o: [" Computer understands only C Language", "Computer understands only Assembly Language", "Computer understands only Binary Language", "Computer understands only BASIC"], a: 2 },
    { q: "JSON to object?", img: "images/jslogo.png", o: ["JSON.parse()", "JSON.stringify()", "convert()", "parseJSON()"], a: 0 },
    { q: "Which of the following is the correct abbreviation of COMPUTER?", img: "images/csslogo.png", o: ["Commonly Occupied Machines Used in Technical and Educational Research", " Commonly Operated Machines Used in Technical and Environmental Research", " Commonly Oriented Machines Used in Technical and Educational Research", " Commonly Operated Machines Used in Technical and Educational Research"], a: 3 },
    { q: "Loop runs once?", img: "images/jslogo.png", o: ["for", "while", "do-while", "foreach"], a: 2 },
    { q: "Select by ID?", img: "images/jslogo.png", o: ["query()", "getElementById()", "getClass()", "selectId()"], a: 1 },
    { q: "Table row tag?", img: "images/htmllogo.png", o: ["<td>", "<th>", "<tr>", "<table>"], a: 2 },
    { q: "Local storage method?", img: "images/jslogo.png", o: ["setItem()", "save()", "store()", "insert()"], a: 0 }
  ]
};

// ---------- FUNCTIONS ----------
function startQuiz(selected) {
  level = selected;
  questions = quizData[level];
  currentIndex = 0;
  score = 0;
  paused = false;

  document.getElementById("levelBox").classList.add("hidden");
  document.getElementById("quizBox").classList.remove("hidden");
  document.getElementById("resultBox").classList.add("hidden");

  loadQuestion();
}

function loadQuestion() {
  resetTimer();
  let q = questions[currentIndex];

  document.getElementById("question").textContent = q.q;
  document.getElementById("questionImg").src = q.img;
  document.getElementById("score").textContent = "Score: " + score;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.o.forEach((opt, index) => {
    let btn = document.createElement("button");
    btn.className = "btn btn-light";
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(index);
    optionsDiv.appendChild(btn);
  });

  startTimer();
}

function checkAnswer(index) {
  if (index === questions[currentIndex].a) {
    score++;
  }
  nextQuestion();
}

function nextQuestion() {
  clearInterval(timer);
  currentIndex++;

  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    endQuiz();
  }
}

// ---------- TIMER ----------
function startTimer() {
  timeLeft = 15;
  paused = false;
  document.getElementById("timer").textContent = "⏱ " + timeLeft;

  timer = setInterval(() => {
    if (!paused) {
      timeLeft--;
      document.getElementById("timer").textContent = "⏱ " + timeLeft;

      if (timeLeft <= 0) nextQuestion();
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
}

// ---------- PAUSE / RESUME ----------
function pauseQuiz() {
  paused = true;
}
function resumeQuiz() {
  paused = false;
}

// ---------- END / RESET ----------
function endQuiz() {
  document.getElementById("quizBox").classList.add("hidden");
  document.getElementById("resultBox").classList.remove("hidden");
  document.getElementById("finalScore").textContent = `Your Score: ${score} / ${questions.length}`;
}
const finalScore = correctAnswers * 10;
addScore("Quiz Game", finalScore);

function resetQuiz() {
  clearInterval(timer);
  startQuiz(level);
}

function restartQuiz() {
  document.getElementById("levelBox").classList.remove("hidden");
  document.getElementById("resultBox").classList.add("hidden");
  document.getElementById("quizBox").classList.add("hidden");
  clearInterval(timer);
}
