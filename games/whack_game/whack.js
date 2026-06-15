const grid = document.getElementById("grid");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const highScoreEl = document.getElementById("highScore");
const gameUI = document.getElementById("gameUI");
const victoryScreen = document.getElementById("victoryScreen");
const finalScore = document.getElementById("finalScore");

const hitSound = document.getElementById("hitSound");
const missSound = document.getElementById("missSound");
const bombSound = document.getElementById("bombSound");

let score = 0, time = 30, combo = 0;
let interval, moleInterval, paused = false;

let highScore = localStorage.getItem("whackHighScore") || 0;
highScoreEl.textContent = highScore;

const levels = {
  easy: { holes: 12, speed: 1200 },
  medium: { holes: 16, speed: 900 },
  hard: { holes: 20, speed: 600 }
};

function startGame() {
  // 🔥 FIX: SHOW GAME AGAIN
  gameUI.classList.remove("hidden");
  victoryScreen.classList.add("hidden");

  resetGame();
  paused = false;
  createGrid();

  interval = setInterval(() => {
    if (!paused && time > 0) {
      time--;
      timeEl.textContent = time;
      if (time === 0) endGame();
    }
  }, 1000);

  moleInterval = setInterval(showAnimals, levels[getLevel()].speed);
}

function pauseGame() {
  paused = !paused;
}

function resetGame() {
  clearInterval(interval);
  clearInterval(moleInterval);
  score = combo = 0;
  time = 30;
  scoreEl.textContent = 0;
  timeEl.textContent = 30;
  grid.innerHTML = "";
}

function endGame() {
  clearInterval(interval);
  clearInterval(moleInterval);
  finalScore.textContent = score;
  gameUI.classList.add("hidden");
  victoryScreen.classList.remove("hidden");
}

function createGrid() {
  grid.innerHTML = "";
  for (let i = 0; i < levels[getLevel()].holes; i++) {
    const hole = document.createElement("div");
    hole.className = "hole";
    hole.innerHTML = `<div class="animal"></div>`;
    hole.onclick = () => hit(hole);
    grid.appendChild(hole);
  }
}
document.querySelector(".btn-warning").textContent =
  paused ? "▶ Resume" : "⏸ Pause";

function showAnimals() {
  if (paused) return;

  document.querySelectorAll(".hole").forEach(h => {
    h.className = "hole";
    h.querySelector(".animal").textContent = "";
  });

  const holes = document.querySelectorAll(".hole");
  const randomHole = holes[Math.floor(Math.random() * holes.length)];
  const isBomb = Math.random() < 0.25;

  randomHole.classList.add("active");
  randomHole.querySelector(".animal").textContent =
    isBomb ? "💣" : document.getElementById("animal").value;

  if (isBomb) randomHole.classList.add("bomb");
}

function hit(hole) {
  if (!hole.classList.contains("active")) {
    missSound.play();
    combo = 0;
    return;
  }

  if (hole.classList.contains("bomb")) {
    bombSound.play();
    score -= 20;
    combo = 0;
  } else {
    hitSound.play();
    combo++;
    score += 10 + combo * 2;
  }

  scoreEl.textContent = score;
  updateHighScore();
  hole.className = "hole";
}

function updateHighScore() {
  if (score > highScore) {
    highScore = score;
    highScoreEl.textContent = highScore;
    localStorage.setItem("whackHighScore", highScore);
  }
}

function getLevel() {
  return document.getElementById("level").value;
}
