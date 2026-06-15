function addScore(gameName, score) {
  const name = localStorage.getItem("playerName") || "Player";

  let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

  leaderboard.push({
    name,
    game: gameName,
    score,
    time: new Date().toLocaleString()
  });

  // Sort by score (highest first)
  leaderboard.sort((a, b) => b.score - a.score);

  // Keep top 10 only
  leaderboard = leaderboard.slice(0, 10);

  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
}
