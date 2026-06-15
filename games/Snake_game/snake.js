const board = document.getElementById("board");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const levelEl = document.getElementById("level");

const size = 20;
let snake, food, dir;
let score = 0;
let timeLeft = 100;
let level = 1;
let speed = 175;
let gameInterval = null;
let timerInterval = null;
let paused = false;
let showGrid = false;
let skin = "green";

/* CREATE GRID */
for (let i = 0; i < size * size; i++) {
  board.appendChild(document.createElement("div"));
}

function resetGame() {
  clearInterval(gameInterval);
  clearInterval(timerInterval);
  gameInterval = null;

  snake = [{ x: 10, y: 10 }];
  dir = { x: 1, y: 0 };
  score = 0;
  timeLeft = 100;
  level = 1;
  speed = 175;
  paused = false;

  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;
  levelEl.textContent = level;

  food = newFood();
  draw();
}

function startGame() {
  if (gameInterval) return;

  gameInterval = setInterval(gameLoop, speed);

  timerInterval = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    if (timeLeft <= 0) showGameOver();
  }, 1000);
}

function pauseGame() {
  paused = !paused;
}

function gameLoop() {
  if (paused) return;

  const head = {
    x: snake[0].x + dir.x,
    y: snake[0].y + dir.y
  };

  if (
    head.x < 0 || head.y < 0 ||
    head.x >= size || head.y >= size ||
    snake.some(s => s.x === head.x && s.y === head.y)
  ) {
    showGameOver();
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreEl.textContent = score;
    food = newFood();
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  [...board.children].forEach(c => c.className = "");

  snake.forEach((s, i) => {
    const cell = board.children[s.y * size + s.x];
    cell.classList.add("snake", skin);
    if (i === 0) cell.classList.add("head");
    else cell.classList.add("body");
  });

  board.children[food.y * size + food.x].classList.add("food");
}

function newFood() {
  return {
    x: Math.floor(Math.random() * size),
    y: Math.floor(Math.random() * size)
  };
}

/* OPTIONS */
function toggleGrid() {
  showGrid = !showGrid;
  document.body.classList.toggle("grid", showGrid);
}

function setSkin(s) {
  skin = s;
}

function setTheme(t) {
  document.body.className = "theme-" + t + " text-white";
}

/* GAME OVER */
function showGameOver() {
  clearInterval(gameInterval);
  clearInterval(timerInterval);
  gameInterval = null;

  const over = document.createElement("div");
  over.className = "game-over";
  over.innerHTML = `
    <div class="game-over-box">
      💀 <br> Game Over <br>
      Score: <b>${score}</b><br>
      <button class="btn btn-success mt-3" onclick="playAgain()">▶ Play Again</button>
    </div>
  `;
  document.body.appendChild(over);
}

function playAgain() {
  document.querySelector(".game-over")?.remove();
  resetGame();
  startGame();
}

/* CONTROLS */
document.addEventListener("keydown", e => {
  if (e.key === "ArrowUp" && dir.y === 0) dir = { x: 0, y: -1 };
  if (e.key === "ArrowDown" && dir.y === 0) dir = { x: 0, y: 1 };
  if (e.key === "ArrowLeft" && dir.x === 0) dir = { x: -1, y: 0 };
  if (e.key === "ArrowRight" && dir.x === 0) dir = { x: 1, y: 0 };
});

resetGame();
function logout() {
  localStorage.removeItem("gameLogin");
  window.location.href = "login.html";
}
