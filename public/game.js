// Save Score (localStorage version)
function saveScore() {
  const playerName = playerNameInput.value.trim() || 'Anonymous';
  const scoreValue = Math.floor(score);
  
  if (scoreValue === 0) {
    alert('You need to score at least 1 point to save!');
    return;
  }

  // Get existing scores from localStorage
  let savedScores = JSON.parse(localStorage.getItem('dinoScores') || '[]');
  
  // Add new score
  savedScores.push({
    player_name: playerName,
    score: scoreValue,
    date: new Date().toISOString()
  });
  
  // Sort by score (descending)
  savedScores.sort((a, b) => b.score - a.score);
  
  // Keep only top 10
  savedScores = savedScores.slice(0, 10);
  
  // Save back to localStorage
  localStorage.setItem('dinoScores', JSON.stringify(savedScores));
  
  // Refresh leaderboard
  displayLeaderboard();
  alert('Score saved! 🎉');
  playerNameInput.value = '';
}

// Load Leaderboard from localStorage
function loadLeaderboard() {
  const savedScores = JSON.parse(localStorage.getItem('dinoScores') || '[]');
  leaderboard = savedScores;
  displayLeaderboard();
}