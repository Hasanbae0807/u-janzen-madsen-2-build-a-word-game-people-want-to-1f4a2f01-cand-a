// Wire mouse + keyboard to the game. Tiles are clicked or picked with keys
// 1-8, Enter locks the word (starts a fresh branch), R restarts instantly,
// P pauses, M mutes. All coordinates are canvas pixels (1280x720).
function bindInput(canvas, g) {
  canvas.addEventListener('click', (ev) => {
    ensureAudio();
    const rect = canvas.getBoundingClientRect();
    const x = (ev.clientX - rect.left) * (1280 / rect.width);
    const y = (ev.clientY - rect.top) * (720 / rect.height);
    handleClick(g, x, y);
  });
  window.addEventListener('keydown', (ev) => {
    if (ev.repeat) return;
    ensureAudio();
    handleKey(g, ev.key);
  });
}

// One click: title starts, clear advances, tiles attach, buttons act.
function handleClick(g, x, y) {
  if (g.screen === 'title') {
    startRound(g, 1);
    return;
  }
  if (g.screen === 'clear') {
    advanceRound(g);
    return;
  }
  if (g.screen === 'win' || g.screen === 'over') {
    if (g.overAt && performance.now() - g.overAt < 600) return;
    startRound(g, 1);
    return;
  }
  if (g.screen !== 'play') return;
  for (let i = 0; i < g.tiles.length; i++) {
    const t = g.tiles[i];
    if (x >= t.x && x <= t.x + t.w && y >= t.y && y <= t.y + t.h) {
      applyTile(g, i);
      return;
    }
  }
  if (pointInRect(x, y, g.lockButton)) {
    applyLock(g);
    return;
  }
  if (pointInRect(x, y, g.shiftButton)) {
    applyShift(g);
  }
}

// One key press: digits pick tiles, Enter locks / advances, R restarts.
function handleKey(g, key) {
  const k = key.toUpperCase();
  if (k === 'R') {
    startRound(g, 1);
    return;
  }
  if (k === 'M') {
    sfx.muted = !sfx.muted;
    return;
  }
  if (k === 'P') {
    if (g.screen === 'play') g.screen = 'pause';
    else if (g.screen === 'pause') g.screen = 'play';
    return;
  }
  if (g.screen === 'title' && (k === 'ENTER' || k === ' ')) {
    startRound(g, 1);
    return;
  }
  if (g.screen === 'clear' && k === 'ENTER') {
    advanceRound(g);
    return;
  }
  if ((g.screen === 'win' || g.screen === 'over') && k === 'ENTER') {
    if (g.overAt && performance.now() - g.overAt < 600) return;
    startRound(g, 1);
    return;
  }
  if (g.screen !== 'play') return;
  if (k >= '1' && k <= '8') {
    applyTile(g, Number(k) - 1);
    return;
  }
  if (k === 'ENTER') applyLock(g);
}

// Click a rack tile: attach its affix, pay a TEMPA slot either way.
// A word already grown this round pays 0 and does NOT advance the combo
// (no farming the same word to pump the multiplier); it still costs a slot.
function applyTile(g, index) {
  if (g.screen !== 'play' || index < 0 || index >= g.rack.length) return;
  const tile = g.rack[index];
  if (!tile || g.slotsLeft <= 0) return;
  g.slotsLeft -= 1;
  g.attachments += 1;
  const grown = validateGrowth(g.current, tile, g.validSet);
  if (grown) {
    const wasGrown = g.grownWords.has(grown);
    g.correctAttachments += 1;
    if (!wasGrown) {
      streakChain(g);
      g.wordsGrown += 1;
    }
    const points = addScore(g, grown, tile);
    g.grownWords.add(grown);
    g.chain.push(grown);
    if (g.chain.length > 5) g.chain.shift();
    g.current = grown;
    g.wrongWord = '';
    g.popup = {
      text: wasGrown ? '+0 ALREADY GROWN' : '+' + points + ' x' + g.combo,
      life: 1.4,
      maxLife: 1.4,
    };
    sfx.grow();
  } else {
    const bad = growWord(g.current, tile);
    g.wrongWord = bad + '  ✗';
    g.strikes += 1;
    g.totalStrikes += 1;
    streakReset(g);
    g.popup = { text: 'NOT A WORD', life: 1.4, maxLife: 1.4 };
    sfx.wrong();
  }
  checkRoundEnd(g);
}

// Lock the word (Enter / LOCK button): fresh branch from the same root.
function applyLock(g) {
  if (g.screen !== 'play') return;
  if (lockWord(g)) {
    g.wrongWord = '';
    sfx.lock();
  }
}

// ROOT SHIFT button: swap to the alternate root for +50, combo resets.
function applyShift(g) {
  if (g.screen !== 'play') return;
  if (rootShift(g)) {
    g.wrongWord = '';
    g.popup = { text: '+50 ROOT SHIFT', life: 1.4, maxLife: 1.4 };
    sfx.shift();
    checkRoundEnd(g);
  }
}

// After every scoring event: target reached, slots out, or 3 strikes?
function checkRoundEnd(g) {
  if (g.roundScore >= g.target) {
    g.screen = 'clear';
    g.clearAt = performance.now();
    sfx.clear();
    return;
  }
  if (g.strikes >= 3) {
    endGame(g, '3 STRIKES');
    return;
  }
  if (g.slotsLeft <= 0) {
    endGame(g, 'OUT OF GROWS');
  }
}

// The round timer hit zero without the target: game over.
function timeUp(g) {
  if (g.screen !== 'play') return;
  if (g.roundScore >= g.target) {
    g.screen = 'clear';
    g.clearAt = performance.now();
    sfx.clear();
  } else {
    endGame(g, "TIME'S UP");
  }
}

// Game over: record the cause, the final score, and whether it is a record.
function endGame(g, cause) {
  g.screen = 'over';
  g.endCause = cause;
  g.overAt = performance.now();
  g.isRecord = saveBestScore(g.totalScore);
  sfx.lose();
}

// Clear screen -> next round, or the win screen after round 5.
function advanceRound(g) {
  if (g.screen !== 'clear') return;
  if (g.round >= 5) {
    g.screen = 'win';
    g.overAt = performance.now();
    g.isRecord = saveBestScore(g.totalScore);
    g.stars = g.totalStrikes === 0 ? 3 : g.totalStrikes <= 3 ? 2 : 1;
    sfx.win();
    return;
  }
  startRound(g, g.round + 1);
}

// (Re)start a round: fresh word, rack, timer, slots, strikes, combo.
function startRound(g, roundNumber) {
  const row = roundRow(roundNumber);
  g.round = roundNumber;
  g.target = row.target;
  g.timeLimit = row.timeLimit;
  g.timeLeft = row.timeLimit;
  g.slotsLeft = row.slots;
  g.strikes = 0;
  g.streak = 0;
  g.combo = 1;
  g.roundScore = 0;
  g.currentRoot = row.root;
  g.current = row.root;
  g.shiftUsed = false;
  g.validSet = validWordSets()[String(roundNumber)];
  g.rack = shuffledRack(roundNumber, g.seed);
  g.grownWords = new Set([row.root]);
  g.chain = [row.root];
  g.wrongWord = '';
  g.popup = null;
  g.endCause = '';
  if (roundNumber === 1) {
    g.totalScore = 0;
    g.totalStrikes = 0;
    g.attachments = 0;
    g.correctAttachments = 0;
    g.bestCombo = 1;
    g.wordsGrown = 0;
  }
  g.screen = 'play';
}

function pointInRect(x, y, r) {
  return r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}
