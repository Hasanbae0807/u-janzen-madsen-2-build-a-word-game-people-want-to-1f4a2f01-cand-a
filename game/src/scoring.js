// The tier multiplier: common affixes pay x1, uncommon x2, rare x3.
function rarityMultiplier(tier) {
  if (tier === 3) return 3;
  if (tier === 2) return 2;
  return 1;
}

// Score one successful attachment: length of the new word x tier x combo.
// Call streakChain FIRST so the combo already counts this attachment (1st
// correct pays x1, 2nd x2, ... capped x5). A word already grown this round
// pays 0 (no farming the same word twice) but still counts as correct.
function addScore(game, word, tile) {
  if (game.grownWords.has(word)) return 0;
  const points = word.length * rarityMultiplier(tile.tier) * game.combo;
  game.roundScore += points;
  game.totalScore += points;
  return points;
}

// Advance the streak after a correct attachment: the combo climbs x1 -> x5
// and stays at x5. A strike resets it (see streakChain's reset below).
function streakChain(game) {
  game.streak += 1;
  game.combo = Math.min(game.streak, 5);
  if (game.combo > game.bestCombo) game.bestCombo = game.combo;
  return game.combo;
}

// Reset the streak after a strike: the next correct attachment pays x1 again.
function streakReset(game) {
  game.streak = 0;
  game.combo = 1;
}

// The best score across sessions, kept in localStorage (best effort only).
function bestScore() {
  try {
    return Number(window.localStorage.getItem('rootcraft_best') || 0);
  } catch (e) {
    return 0;
  }
}

// Remember a new best score; returns true when it set a record.
function saveBestScore(total) {
  try {
    const prev = bestScore();
    if (total > prev) {
      window.localStorage.setItem('rootcraft_best', String(total));
      return true;
    }
  } catch (e) {
    // Storage unavailable (file:// in some browsers): records just don't persist.
  }
  return false;
}
