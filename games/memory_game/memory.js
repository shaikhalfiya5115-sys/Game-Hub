const board = document.getElementById("board");
const timeEl = document.getElementById("time");
const scoreEl = document.getElementById("score");
const flipSound = document.getElementById("flipSound");
const matchSound = document.getElementById("matchSound");
const victoryScreen = document.getElementById("victoryScreen");

const levelSelect = document.getElementById("levelSelect");
const modeSelect = document.getElementById("modeSelect");

let first = null, second = null, lock = false;
let time = 60, score = 0, interval, paused = false;

const emojiSet = ["🍎","🍌","🍇","🍓","🍍","🥝","🍉","🍒","🥥","🍑","🍊","🍐"];
const numberSet = ["1","2","3","4","5","6","7","8","9","10","11","12"];

const levels = {
  easy: { cols: 4, pairs: 8, time: 60 },
  medium: { cols: 5, pairs: 10, time: 90 },
  hard: { cols: 6, pairs: 12, time: 120 }
};

// --- GAME FUNCTIONS ---
function startGame() {
  resetGame();      // reset everything
  paused = false;   // allow flipping

  buildBoard();     // create the card grid

  // Start timer
  interval = setInterval(() => {
    if (!paused && time > 0) {
      time--;
      timeEl.textContent = time;
      if (time === 0) endGame();  // show game over only when time is up
    }
  }, 1000);
}


function pauseGame() {
  paused = !paused;
}

function resetGame() {
  clearInterval(interval);
  time = levels[levelSelect.value].time; // reset time based on level
  score = 0;
  timeEl.textContent = time;
  scoreEl.textContent = score;
  board.innerHTML = ""; // clear previous cards
  first = second = null;
  lock = false;
  paused = false;

  // Hide the victory screen at start
  victoryScreen.classList.add("hidden");
}


function buildBoard() {
  const level = levels[levelSelect.value];
  const set = modeSelect.value === "emoji" ? emojiSet : numberSet;
  let symbols = set.slice(0, level.pairs);
  symbols = [...symbols, ...symbols].sort(() => 0.5 - Math.random());

  board.style.gridTemplateColumns = `repeat(${level.cols}, 90px)`;

  symbols.forEach(val => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="inner">
        <div class="front"></div>
        <div class="back">${val}</div>
      </div>`;
    card.dataset.value = val;
    card.addEventListener("click", () => flip(card));
    board.appendChild(card);
  });
}

function flip(card) {
  if (lock || card.classList.contains("flipped")) return;
  flipSound.play();
  card.classList.add("flipped");

  if (!first) first = card;
  else {
    second = card;
    lock = true;
    setTimeout(checkMatch, 700);
  }
}

function checkMatch() {
  if (first.dataset.value === second.dataset.value) {
    matchSound.play();
    first.classList.add("matched");
    second.classList.add("matched");
    score += 100;
    scoreEl.textContent = score;
  } else {
    first.classList.remove("flipped");
    second.classList.remove("flipped");
  }

  first = second = null;
  lock = false;

  checkVictory();
}

function checkVictory() {
  const matched = document.querySelectorAll(".matched").length;
  const total = document.querySelectorAll(".card").length;

  if (matched === total) {
    clearInterval(interval);
    document.getElementById("finalScore").textContent = score;
    victoryScreen.classList.remove("hidden");
  }
}


function endGame() {
  clearInterval(interval);    // stop timer
  paused = true;              // stop card flips

  // Reveal all remaining cards when time is up
  document.querySelectorAll(".card:not(.flipped)").forEach(card => {
    card.classList.add("flipped");
  });

  // Update final score
  document.getElementById("finalScore").textContent = score;

  // Show victory/game over screen
  victoryScreen.classList.remove("hidden");
}

function changeTheme(theme) {
  document.body.className = theme;
}
