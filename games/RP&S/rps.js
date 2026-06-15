let matchHistory = JSON.parse(localStorage.getItem("matchHistory")) || [];
const playerHand = document.getElementById("playerHand");
const computerHand = document.getElementById("computerHand");
const resultText = document.getElementById("result");
const historyList = document.getElementById("historyList");
let round = 1;

const choices = ["rock", "paper", "scissors"];
const emojis = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️"
};
matchHistory.unshift({
  player: player,
  computer: computer
});
localStorage.setItem("matchHistory", JSON.stringify(matchHistory));
matchHistory.forEach((m, i) => {
  const li = document.createElement("li");
  li.innerHTML = `Round ${i+1}: You ${emoji[m.player]} vs AI ${emoji[m.computer]}`;
  historyList.appendChild(li);
});

function playGame(playerChoice) {
  resultText.textContent = "Rock... Paper... Scissors...";

  playerHand.classList.add("shake");
  computerHand.classList.add("shake");

  setTimeout(() => {
    playerHand.classList.remove("shake");
    computerHand.classList.remove("shake");

    const computerChoice = choices[Math.floor(Math.random() * 3)];

    playerHand.textContent = emojis[playerChoice];
    computerHand.textContent = emojis[computerChoice];

    determineWinner(playerChoice, computerChoice);
    addToHistory(playerChoice, computerChoice);

  }, 800);
}

function determineWinner(player, computer) {
  if (player === computer) {
    resultText.textContent = "😐 It's a Draw!";
  } else if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    resultText.textContent = "🎉 You Win!";
  } else {
    resultText.textContent = "😢 Computer Wins!";
  }
}
function addToHistory(player, computer) {
  const li = document.createElement("li");
  li.className = "list-group-item bg-light";
  li.textContent = `Round ${round}: You ${emoji[player]} vs AI ${emoji[computer]}`;
  historyList.prepend(li);
  round++;
  if (historyList.children.length > 10) {
    historyList.removeChild(historyList.lastChild);
  }
}
