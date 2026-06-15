const loginScreen = document.getElementById("loginScreen");
const app = document.getElementById("app");

// AUTO LOGIN CHECK
if (localStorage.getItem("loggedIn") === "true") {
  loginScreen.style.display = "none";
  app.style.display = "block";
}

// LOGIN FUNCTION
function login() {
  const u = document.getElementById("loginUser").value;
  const p = document.getElementById("loginPass").value;

  if (u === "player" && p === "1234") {
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("playerName", u);

    loginScreen.style.display = "none";
    app.style.display = "block";
  } else {
    alert("Invalid Login");
  }
}

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const nameInput = document.getElementById("playerName");
const clickSound = new Audio("assets/sounds/click.mp3");

let musicOn = localStorage.getItem("music") !== "off";

if (musicOn) {
  bgMusic.volume = 0.4;
  bgMusic.play();
} else {
  musicBtn.textContent = "🔇";
}

musicBtn.onclick = () => {
  musicOn = !musicOn;
  musicBtn.textContent = musicOn ? "🔊" : "🔇";
  localStorage.setItem("music", musicOn ? "on" : "off");
  musicOn ? bgMusic.play() : bgMusic.pause();
};
function setTheme(theme) {
  document.body.className = theme;
  localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme") || "blue";
document.body.className = savedTheme;

function openGame(path) {
  clickSound.play();
  setTimeout(() => location.href = path, 200);
  localStorage.setItem("currentGame", path);
}

nameInput.value = localStorage.getItem("playerName") || "";

function saveProfile() {
  localStorage.setItem("playerName", nameInput.value);
  alert("Profile saved!");
}

function renderLeaderboard() {
  const list = document.getElementById("leaderList");
  list.innerHTML = "";

  const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

  leaderboard.forEach((entry, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      🏅 ${index + 1}. 
      <strong>${entry.name}</strong> 
      <span style="opacity:.8">(${entry.game})</span>
      — <b>${entry.score}</b>
    `;
    list.appendChild(li);
  });
}

renderLeaderboard();
function logout() {
  localStorage.removeItem("loggedIn");
  location.reload();
}
