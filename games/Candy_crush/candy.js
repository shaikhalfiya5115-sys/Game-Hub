const grid = document.querySelector(".grid");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const finalScore = document.getElementById("finalScore");
const gameOverScreen = document.getElementById("gameOver");

const width = 8;
let squares = [];
let score = 0;
let timeLeft = 60;
let timer = null;
let loop = null;
let paused = false;

const candies = ['🍫','🍬','🍭','🍩','🍪','💎'];

let colorDragged;
let colorReplaced;
let squareIdDragged;
let squareIdReplaced;

/* ================= CREATE BOARD ================= */
function createBoard() {
  grid.innerHTML = "";
  squares = [];

  for (let i = 0; i < width * width; i++) {
    const square = document.createElement("div");
    square.className = "candy";
    square.id = i;
    square.textContent = candies[Math.floor(Math.random() * candies.length)];
    square.setAttribute("draggable", true);

    square.addEventListener("dragstart", dragStart);
    square.addEventListener("dragover", e => e.preventDefault());
    square.addEventListener("drop", dragDrop);
    square.addEventListener("dragend", dragEnd);

    squares.push(square);
    grid.appendChild(square);
  }
}

/* ================= DRAG LOGIC ================= */
function dragStart() {
  colorDragged = this.textContent;
  squareIdDragged = parseInt(this.id);
}

function dragDrop() {
  colorReplaced = this.textContent;
  squareIdReplaced = parseInt(this.id);

  this.textContent = colorDragged;
  squares[squareIdDragged].textContent = colorReplaced;
}

function dragEnd() {
  const validMoves = [
    squareIdDragged - 1,
    squareIdDragged + 1,
    squareIdDragged - width,
    squareIdDragged + width
  ];

  if (!squareIdReplaced || !validMoves.includes(squareIdReplaced)) {
    squares[squareIdDragged].textContent = colorDragged;
  }

  squareIdDragged = null;
  squareIdReplaced = null;
}

/* ================= MATCH CHECKS ================= */
function checkRow(amount) {
  for (let i = 0; i < 64; i++) {
    let row = [...Array(amount).keys()].map(x => i + x);
    if (row.some(idx => Math.floor(idx / width) !== Math.floor(i / width))) continue;

    let value = squares[i].textContent;
    if (value && row.every(idx => squares[idx].textContent === value)) {
      row.forEach(idx => squares[idx].textContent = "");
      score += amount * 5;
    }
  }
}

function checkColumn(amount) {
  for (let i = 0; i < 64 - width * (amount - 1); i++) {
    let col = [...Array(amount).keys()].map(x => i + x * width);
    let value = squares[i].textContent;

    if (value && col.every(idx => squares[idx].textContent === value)) {
      col.forEach(idx => squares[idx].textContent = "");
      score += amount * 5;
    }
  }
}

/* ================= FALLING ================= */
function dropCandies() {
  for (let i = 55; i >= 0; i--) {
    if (squares[i + width].textContent === "") {
      squares[i + width].textContent = squares[i].textContent;
      squares[i].textContent = "";
    }
  }

  for (let i = 0; i < width; i++) {
    if (squares[i].textContent === "") {
      squares[i].textContent =
        candies[Math.floor(Math.random() * candies.length)];
    }
  }
}

/* ================= GAME LOOP ================= */
function gameLoop() {
  if (paused) return;

  setTimeout(() => {
    checkRow(5);
    checkColumn(5);
    checkRow(4);
    checkColumn(4);
    checkRow(3);
    checkColumn(3);
    dropCandies();
    scoreEl.textContent = score;
  }, 100);
}

/* ================= GAME CONTROL ================= */
function startGame() {
  score = 0;
  timeLeft = 60;
  paused = false;

  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;

  gameOverScreen.classList.add("d-none");

  createBoard();

  clearInterval(loop);
  clearInterval(timer);

  loop = setInterval(gameLoop, 150);

  timer = setInterval(() => {
    if (!paused) {
      timeLeft--;
      timeEl.textContent = timeLeft;
      if (timeLeft <= 0) endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(loop);
  clearInterval(timer);
  finalScore.textContent = score;
  gameOverScreen.classList.remove("d-none");
}

/* ================= BUTTONS ================= */
document.getElementById("startBtn").onclick = startGame;
document.getElementById("pauseBtn").onclick = () => paused = true;
document.getElementById("resumeBtn").onclick = () => paused = false;
document.getElementById("resetBtn").onclick = startGame;

/* ================= THEME ================= */
document.getElementById("theme").onchange = e => {
  document.body.className = e.target.value;
};
