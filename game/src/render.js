// Draw the whole game: title, play, pause, round-clear, win and game-over.
// Bright paper palette (cream + dark ink) so letters stay readable at any
// size; the growing word sits on a plain cream panel, never on wood grain.
function drawGame(ctx, g) {
  ctx.fillStyle = '#f7f0dc';
  ctx.fillRect(0, 0, 1280, 720);
  if (g.screen === 'title') drawTitle(ctx, g);
  else if (g.screen === 'play') drawPlay(ctx, g);
  else if (g.screen === 'pause') { drawPlay(ctx, g); drawPause(ctx, g); }
  else if (g.screen === 'clear') drawClear(ctx, g);
  else if (g.screen === 'win') drawWin(ctx, g);
  else if (g.screen === 'over') drawOver(ctx, g);
}

// Shrink-to-fit text: start big, step down until it fits, never below min.
function fitText(ctx, text, maxWidth, startSize, minSize, weight) {
  let size = startSize;
  while (size > minSize) {
    ctx.font = weight + ' ' + size + 'px Arial, sans-serif';
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  }
  ctx.font = weight + ' ' + size + 'px Arial, sans-serif';
  return size;
}

// Rounded-rect path helper (works in every canvas, no roundRect needed).
function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// ---- title / how-to: the START screen (shot 2) ----
function drawTitle(ctx, g) {
  ctx.textAlign = 'center';
  ctx.fillStyle = '#2b2118';
  fitText(ctx, 'ROOTCRAFT', 1100, 96, 72, 'bold');
  ctx.fillText('ROOTCRAFT', 640, 92);
  ctx.fillStyle = '#6b543a';
  ctx.font = '32px Arial, sans-serif';
  ctx.fillText('GROW REAL WORDS FROM ONE ROOT', 640, 145);

  // The rules: at most 4 short lines, each 7 words or fewer, huge type.
  ctx.fillStyle = '#2b2118';
  const rules = [
    'CLICK A TILE TO GROW',
    'IT MUST BE A REAL WORD',
    'RARE TILES SCORE x3',
  ];
  const ruleY = [230, 312, 394];
  for (let i = 0; i < rules.length; i++) {
    fitText(ctx, rules[i], 1150, 80, 64, 'bold');
    ctx.fillText(rules[i], 640, ruleY[i]);
  }

  ctx.fillStyle = '#b8860b';
  ctx.font = 'bold 28px Arial, sans-serif';
  ctx.fillText('— THE TWIST —', 640, 452);
  fitText(ctx, 'GROW ONE WORD', 1150, 100, 80, 'bold');
  ctx.fillText('GROW ONE WORD', 640, 545);

  ctx.fillStyle = '#2e7d32';
  fitText(ctx, 'PLAY → PLAYFUL → PLAYFULNESS', 1150, 56, 44, 'bold');
  ctx.fillText('PLAY → PLAYFUL → PLAYFULNESS', 640, 612);

  ctx.fillStyle = '#6b543a';
  ctx.font = '26px Arial, sans-serif';
  ctx.fillText('x1 COMMON · x2 RARE · x3 EPIC — MAX 6 GROWS A ROUND', 640, 655);

  if (g.shot || Math.floor(performance.now() / 500) % 2 === 0) {
    ctx.fillStyle = '#2b2118';
    ctx.font = 'bold 34px Arial, sans-serif';
    ctx.fillText('CLICK TO START', 640, 700);
  }
}

// ---- play: HUD, chain, word panel, rack, buttons, control strip ----
function drawPlay(ctx, g) {
  drawScoreboard(ctx, g);
  drawChain(ctx, g);
  drawTargetBar(ctx, g);
  drawHintLine(ctx, g);
  drawWordPanel(ctx, g);
  drawRack(ctx, g);
  drawButtons(ctx, g);
  drawControlStrip(ctx, g);
  drawPopup(ctx, g);
}

// The chain of words grown this round, vertical on the left, newest last.
// Five entries at most, packed tight (32px steps) so the last one still
// clears the rack below; later entries carry a down-arrow.
function drawChain(ctx, g) {
  const x = 24;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#6b543a';
  ctx.font = 'bold 20px Arial, sans-serif';
  ctx.fillText('GROWN WORDS', x, 148);
  ctx.font = '28px Arial, sans-serif';
  for (let i = 0; i < g.chain.length; i++) {
    const y = 178 + i * 32;
    const text = i === 0 ? g.chain[i] : '↓ ' + g.chain[i];
    ctx.fillStyle = i === g.chain.length - 1 ? '#2e7d32' : '#2b2118';
    if (i === g.chain.length - 1) ctx.font = 'bold 28px Arial, sans-serif';
    ctx.fillText(text, x, y);
  }
}

// Tier legend in the right column, under the target bar.
// One hint line under the action buttons: the tier pay table and the
// LOCK escape hatch. It lives in the free strip between the buttons and
// the control strip, where it can never collide with the rack.
function drawHintLine(ctx, g) {
  ctx.textAlign = 'center';
  ctx.fillStyle = '#6b543a';
  ctx.font = '22px Arial, sans-serif';
  ctx.fillText('×1 COMMON  ·  ×2 RARE  ·  ×3 EPIC      STUCK? ENTER = LOCK & REGROW', 640, 648);
}

// The growing word on its plain cream panel, big and black.
function drawWordPanel(ctx, g) {
  const x = 280;
  const y = 130;
  const w = 720;
  const h = 140;
  ctx.fillStyle = '#fffdf5';
  rr(ctx, x, y, w, h, 14);
  ctx.fill();
  ctx.strokeStyle = '#d8c9a3';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.fillStyle = '#6b543a';
  ctx.font = '20px Arial, sans-serif';
  ctx.fillText('ROOT: ' + g.currentRoot + '   ·   CURRENT WORD', x + 20, y + 22);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#2b2118';
  fitText(ctx, g.current, w - 40, 92, 72, 'bold');
  ctx.fillText(g.current, x + w / 2, y + 100);
  if (g.wrongWord) {
    ctx.fillStyle = '#c62828';
    ctx.font = 'bold 30px Arial, sans-serif';
    const wy = y + h - 12;
    const ww = ctx.measureText(g.wrongWord).width;
    ctx.fillText(g.wrongWord, x + w / 2, wy);
    ctx.strokeStyle = '#c62828';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x + w / 2 - ww / 2 - 6, wy - 10);
    ctx.lineTo(x + w / 2 + ww / 2 + 6, wy - 10);
    ctx.stroke();
  }
}

// The rack: 2 rows x 4 wooden tiles, tier badge on each, key number on each.
function drawRack(ctx, g) {
  g.tiles = [];
  for (let i = 0; i < g.rack.length; i++) {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = 116 + col * 266;
    const y = 320 + row * 116;
    const w = 250;
    const h = 100;
    const tile = g.rack[i];
    g.tiles.push({ x, y, w, h, affix: tile.affix, kind: tile.kind, tier: tile.tier, index: i });
    // Wooden tile with a gold rim for rare tier-3 tiles.
    ctx.fillStyle = '#b07a45';
    rr(ctx, x, y, w, h, 12);
    ctx.fill();
    ctx.fillStyle = '#c08d55';
    rr(ctx, x + 4, y + 4, w - 8, 26, 9);
    ctx.fill();
    ctx.lineWidth = tile.tier === 3 ? 5 : 3;
    ctx.strokeStyle = tile.tier === 3 ? '#d4a017' : '#8a5a2e';
    rr(ctx, x, y, w, h, 12);
    ctx.stroke();
    // Key number, small, top-left.
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = 'bold 20px Arial, sans-serif';
    ctx.fillText(String(i + 1), x + 12, y + 26);
    // Affix letters, white and big, fitted to the tile.
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    fitText(ctx, tile.affix, w - 24, 46, 38, 'bold');
    ctx.fillText(tile.affix, x + w / 2, y + 66);
    // Tier badge, top-right: x2 blue, x3 gold, x1 quiet grey.
    const badge = 'x' + tile.tier;
    const badgeColor = tile.tier === 3 ? '#d4a017' : tile.tier === 2 ? '#1565c0' : '#8a7a5f';
    ctx.fillStyle = badgeColor;
    rr(ctx, x + w - 56, y + 8, 46, 30, 8);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px Arial, sans-serif';
    ctx.fillText(badge, x + w - 33, y + 31);
  }
}

// LOCK and ROOT SHIFT buttons under the rack.
function drawButtons(ctx, g) {
  g.lockButton = { x: 380, y: 560, w: 240, h: 56 };
  g.shiftButton = { x: 660, y: 560, w: 240, h: 56 };
  const canLock = g.current !== g.currentRoot;
  ctx.textAlign = 'center';
  ctx.fillStyle = canLock ? '#2e7d32' : '#b0a58c';
  rr(ctx, g.lockButton.x, g.lockButton.y, g.lockButton.w, g.lockButton.h, 10);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px Arial, sans-serif';
  ctx.fillText('LOCK — ENTER', 500, 596);
  const canShift = g.round >= 2 && !g.shiftUsed;
  ctx.fillStyle = canShift ? '#1565c0' : '#b0a58c';
  rr(ctx, g.shiftButton.x, g.shiftButton.y, g.shiftButton.w, g.shiftButton.h, 10);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillText(canShift ? 'ROOT SHIFT +50' : (g.round < 2 ? 'SHIFT FROM R2' : 'SHIFT USED'), 780, 596);
}

// The permanent control strip under every play screen.
function drawControlStrip(ctx, g) {
  ctx.textAlign = 'center';
  ctx.fillStyle = '#6b543a';
  ctx.font = 'bold 32px Arial, sans-serif';
  ctx.fillText('CLICK TILE · 1–8 · ENTER = LOCK · R = RESTART', 640, 685);
}

// The score popup: big gold text, held still in shot mode.
function drawPopup(ctx, g) {
  if (!g.popup) return;
  const frac = g.popup.life / g.popup.maxLife;
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, frac * 1.6));
  ctx.textAlign = 'center';
  ctx.fillStyle = '#b8860b';
  ctx.font = 'bold 68px Arial, sans-serif';
  ctx.shadowColor = 'rgba(0,0,0,0.25)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 3;
  ctx.fillText(g.popup.text, 640, 302 - (1 - frac) * 14);
  ctx.restore();
}

// ---- pause ----
function drawPause(ctx, g) {
  ctx.fillStyle = 'rgba(43,33,24,0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fffdf5';
  ctx.font = 'bold 84px Arial, sans-serif';
  ctx.fillText('PAUSED', 640, 330);
  ctx.font = '32px Arial, sans-serif';
  ctx.fillText('P = RESUME · R = RESTART · M = MUTE', 640, 400);
}

// ---- round clear ----
function drawClear(ctx, g) {
  drawScoreboard(ctx, g);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#2e7d32';
  ctx.font = 'bold 84px Arial, sans-serif';
  ctx.fillText('ROUND CLEAR!', 640, 300);
  ctx.fillStyle = '#2b2118';
  ctx.font = '32px Arial, sans-serif';
  ctx.fillText(
    'ROUND ' + g.round + ' SCORE ' + g.roundScore + '  ·  TIME LEFT ' + Math.ceil(g.timeLeft) + 's  ·  STRIKES ' + g.strikes,
    640, 380,
  );
  if (Math.floor(performance.now() / 500) % 2 === 0) {
    ctx.font = 'bold 36px Arial, sans-serif';
    ctx.fillText(g.round >= 5 ? 'PRESS ENTER — SEE THE RESULT' : 'PRESS ENTER — ROUND ' + (g.round + 1), 640, 470);
  }
}

// ---- win ----
function drawWin(ctx, g) {
  ctx.textAlign = 'center';
  ctx.fillStyle = '#6b543a';
  ctx.font = 'bold 36px Arial, sans-serif';
  ctx.fillText('ROUND 5/5', 640, 84);
  ctx.fillStyle = '#b8860b';
  fitText(ctx, 'MASTER CRAFTER', 1100, 88, 64, 'bold');
  ctx.fillText('MASTER CRAFTER', 640, 180);
  ctx.font = '64px Arial, sans-serif';
  ctx.fillText('★'.repeat(g.stars) + '☆'.repeat(3 - g.stars), 640, 260);
  ctx.fillStyle = '#2b2118';
  ctx.font = 'bold 40px Arial, sans-serif';
  ctx.fillText('SKOR AKHIR', 640, 340);
  ctx.font = 'bold 150px Arial, sans-serif';
  ctx.fillText(String(g.totalScore), 640, 500);
  ctx.font = '30px Arial, sans-serif';
  ctx.fillStyle = '#6b543a';
  ctx.fillText(endStatsLine(g), 640, 560);
  if (g.isRecord) {
    ctx.fillStyle = '#b8860b';
    ctx.font = 'bold 30px Arial, sans-serif';
    ctx.fillText('NEW BEST!', 640, 604);
  }
  ctx.fillStyle = '#2b2118';
  ctx.font = 'bold 40px Arial, sans-serif';
  ctx.fillText('TEKAN R — MAIN LAGI', 640, 668);
}

// ---- game over ----
function drawOver(ctx, g) {
  ctx.textAlign = 'center';
  ctx.fillStyle = '#c62828';
  fitText(ctx, 'GAME OVER', 1100, 88, 64, 'bold');
  ctx.fillText('GAME OVER', 640, 180);
  ctx.fillStyle = '#2b2118';
  ctx.font = 'bold 36px Arial, sans-serif';
  ctx.fillText(g.endCause, 640, 250);
  ctx.font = 'bold 40px Arial, sans-serif';
  ctx.fillText('SKOR AKHIR', 640, 340);
  ctx.font = 'bold 150px Arial, sans-serif';
  ctx.fillText(String(g.totalScore), 640, 500);
  ctx.font = '30px Arial, sans-serif';
  ctx.fillStyle = '#6b543a';
  ctx.fillText(endStatsLine(g), 640, 560);
  if (g.isRecord) {
    ctx.fillStyle = '#b8860b';
    ctx.font = 'bold 30px Arial, sans-serif';
    ctx.fillText('NEW BEST!', 640, 604);
  }
  ctx.fillStyle = '#2b2118';
  ctx.font = 'bold 40px Arial, sans-serif';
  ctx.fillText('TEKAN R — MAIN LAGI', 640, 668);
}

// One stats line shared by the win and game-over screens.
function endStatsLine(g) {
  const acc = g.attachments > 0 ? Math.round((100 * g.correctAttachments) / g.attachments) : 0;
  return (
    'WORDS GROWN ' + g.wordsGrown +
    '  ·  ACCURACY ' + acc + '%' +
    '  ·  BEST COMBO x' + g.bestCombo +
    '  ·  BEST ' + bestScore()
  );
}
