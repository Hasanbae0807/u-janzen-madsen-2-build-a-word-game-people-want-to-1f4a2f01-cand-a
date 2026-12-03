// Glue one affix onto the growing word: a prefix goes in front, a suffix
// goes behind. The hyphen on the tile is a marker only, never part of the word.
// Silent-E rule: a word ending in E drops it before a vowel-initial suffix
// (CARE + -ING = CARING, CARE + -ER = CARER, HOPE + -ING = HOPING) —
// standard English spelling, and the word list itself is built on it: without
// the drop, CARING / CARED / HOPING could never be grown at all.
function growWord(word, tile) {
  const bare = tile.affix.replace(/-/g, '');
  if (tile.kind === 'pre') return bare + word;
  if (word.endsWith('E') && /^[AEIOU]/.test(bare)) return word.slice(0, -1) + bare;
  return word + bare;
}

// Is the grown word a real word in this round? The round's word list is the
// only source of truth: a real English word missing from the list is a defect
// in the list, not a pass. Returns the grown word when valid, else null.
function validateGrowth(word, tile, validSet) {
  const grown = growWord(word, tile);
  if (validSet.has(grown)) return grown;
  return null;
}

// ROOT SHIFT: swap the growing word for the round's alternate root. The swap
// pays +50, resets the combo to x1, and can happen once per round from round
// 2 on. Returns the new current word, or null when the shift is unavailable.
function rootShift(game) {
  const row = roundRow(game.round);
  if (!row.altRoot) return null;
  if (game.shiftUsed) return null;
  game.shiftUsed = true;
  game.streak = 0;
  game.combo = 1;
  game.currentRoot = row.altRoot;
  game.current = row.altRoot;
  game.roundScore += 50;
  game.totalScore += 50;
  return row.altRoot;
}

// LOCK (Enter): bank the grown word and start a fresh branch from the same
// root. Free: no slot, no strike, combo kept. Returns true when it did work.
function lockWord(game) {
  if (game.current === game.currentRoot) return false;
  game.current = game.currentRoot;
  return true;
}
