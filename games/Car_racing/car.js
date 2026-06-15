/* ================== ELEMENTS ================== */
const car = document.querySelector(".car");
const gameArea = document.querySelector(".gameArea");
const lines = document.querySelectorAll(".line");

const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const speedEl = document.getElementById("speed");
const levelSelect = document.getElementById("level");
const themeSelect = document.getElementById("themeSelect");

const engineSound = document.getElementById("engineSound");
const crashSound = document.getElementById("crashSound");

/* ================== GAME DATA ================== */
let game = {
  speed: 5,
  score: 0,
  time: 60,
  running: false,
  paused: false,
  carX: 170
};

const levelSpeed = {
  easy: 5,
  medium: 7,
  hard: 9
};

let enemies = [];
const enemyImages = [
  "Enemy1.png",
  "Enemy2.png",
  "Enemy3.png"
];

/* ================== INIT ROAD ================== */
lines.forEach((line, i) => {
  line.style.top = i * 200 + "px";
});

/* ================== CAR SELECTION ================== */
function selectCar(img) {
  car.style.backgroundImage = `url(images/${img})`;
}

/* ================== BUTTONS ================== */
document.getElementById("startBtn").onclick = startGame;
document.getElementById("pauseBtn").onclick = () => game.paused = !game.paused;
document.getElementById("resetBtn").onclick = resetGame;

/* THEME */
themeSelect.onchange = () => {
  document.body.className = themeSelect.value;
}
/* ================== CONTROLS ================== */
document.addEventListener("keydown", e => {
  if (!game.running || game.paused) return;

  if (e.key === "ArrowLeft" && game.carX > 0) game.carX -= 20;
  if (e.key === "ArrowRight" && game.carX < 340) game.carX += 20;

  car.style.left = game.carX + "px";
});

/* ================== START GAME ================== */
function startGame() {
  game.running = true;
  game.paused = false;
  game.score = 0;
  game.time = 60;
  game.speed = levelSpeed[levelSelect.value];

  scoreEl.textContent = "Score: 0";
  timeEl.textContent = "Time: 60s";

  createEnemies(1);

  engineSound.currentTime = 0;
  engineSound.play();

  startTimer();
  requestAnimationFrame(playGame);
}

/* ================== GAME LOOP ================== */
function playGame() {
  if (!game.running) return;

  if (!game.paused) {
    moveLines();
    moveEnemies();

    game.score++;
    scoreEl.textContent = "Score: " + game.score;
    speedEl.textContent = "Speed: " + game.speed * 10 + " km/h";
  }

  requestAnimationFrame(playGame);
}

/* ================== TIMER ================== */
function startTimer() {
  const timer = setInterval(() => {
    if (!game.running) {
      clearInterval(timer);
      return;
    }
    if (!game.paused) {
      game.time--;
      timeEl.textContent = "Time: " + game.time + "s";
      if (game.time <= 0) endGame();
    }
  }, 1000);
}

/* ================== ROAD ANIMATION ================== */
function moveLines() {
  lines.forEach(line => {
    let top = line.offsetTop + game.speed;
    if (top > 650) top = -150;
    line.style.top = top + "px";
  });
}

/* ================== ENEMIES ================== */
function createEnemies(count) {
  enemies.forEach(e => e.remove());
  enemies = [];

  for (let i = 0; i < count; i++) {
    const enemy = document.createElement("div");
    enemy.classList.add("enemy");

    enemy.style.top = -Math.random() * 600 + "px";
    enemy.style.left = Math.floor(Math.random() * 330) + "px";

    const img = enemyImages[Math.floor(Math.random() * enemyImages.length)];
    enemy.style.backgroundImage = `url(images/${img})`;

    gameArea.appendChild(enemy);
    enemies.push(enemy);
  }
}

function moveEnemies() {
  enemies.forEach(enemy => {
    enemy.style.top = enemy.offsetTop + game.speed + "px";

    if (enemy.offsetTop > 650) {
      enemy.style.top = "-150px";
      enemy.style.left = Math.floor(Math.random() * 330) + "px";

      const img = enemyImages[Math.floor(Math.random() * enemyImages.length)];
      enemy.style.backgroundImage = `url(images/${img})`;
    }

    if (isCollide(car, enemy)) endGame();
  });
}

/* ================== COLLISION ================== */
function isCollide(a, b) {
  const r1 = a.getBoundingClientRect();
  const r2 = b.getBoundingClientRect();

  return !(
    r1.bottom < r2.top ||
    r1.top > r2.bottom ||
    r1.right < r2.left ||
    r1.left > r2.right
  );
}

/* ================== END GAME ================== */
function endGame() {
  game.running = false;
  engineSound.pause();
  crashSound.play();

  alert("💥 Game Over!\nScore: " + game.score);
}
gameRunning = false;

// SAVE SCORE
addScore("Car Racing", score);

/* ================== RESET ================== */
function resetGame() {
  game.running = false;
  engineSound.pause();
  location.reload();
}
