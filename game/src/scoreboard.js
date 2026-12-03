// The top HUD: score in the middle, round + target on the left, strikes and
// the TEMPA slot counter on the right, timer bar across the very top.
function drawScoreboard(ctx, g) {
  const W = 1280;
  // Timer bar: full width, shrinks with the time left, red under 10 seconds.
  const timeFrac = Math.max(0, g.timeLeft / g.timeLimit);
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(0, 0, W, 12);
  ctx.fillStyle = g.timeLeft <= 10 ? '#c62828' : '#2e7d32';
  ctx.fillRect(0, 0, Math.round(W * timeFrac), 12);

  // Left: ROUND n/5 and TARGET, both labelled in words.
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#2b2118';
  ctx.font = 'bold 30px Arial, sans-serif';
  ctx.fillText('ROUND ' + g.round + '/5', 24, 52);
  ctx.font = 'bold 26px Arial, sans-serif';
  ctx.fillStyle = '#6b543a';
  ctx.fillText('TARGET ' + g.target, 24, 86);

  // Middle: SCORE big, combo meter labelled directly beneath it. The score
  // text is fitted so a four-figure total never runs into the side HUD.
  ctx.textAlign = 'center';
  ctx.fillStyle = '#2b2118';
  fitText(ctx, 'SCORE ' + g.totalScore, 430, 46, 36, 'bold');
  ctx.fillText('SCORE ' + g.totalScore, W / 2, 56);
  drawStreak(ctx, g);

  // Right: strikes (hammers) + the word STRIKE, then the TEMPA counter.
  drawStrikes(ctx, g);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#2b2118';
  ctx.font = 'bold 28px Arial, sans-serif';
  ctx.fillText('TEMPA ' + g.slotsLeft, W - 24, 86);
}

// The combo meter: a labelled bar under SCORE, x2 gold once a streak runs.
function drawStreak(ctx, g) {
  const cx = 1280 / 2;
  ctx.textAlign = 'center';
  ctx.font = 'bold 26px Arial, sans-serif';
  if (g.combo > 1) {
    ctx.fillStyle = '#b8860b';
    ctx.fillText('COMBO x' + g.combo + '  STREAK ' + g.streak, cx, 92);
  } else {
    ctx.fillStyle = '#8a7a5f';
    ctx.fillText('COMBO x1', cx, 92);
  }
}

// Three hammer icons for the three strikes, with the word STRIKE beside them.
// A spent strike shows its hammer greyed out with a red X over it.
function drawStrikes(ctx, g) {
  const labelX = 1280 - 24;
  ctx.textAlign = 'right';
  ctx.fillStyle = '#2b2118';
  ctx.font = 'bold 24px Arial, sans-serif';
  ctx.fillText('STRIKE', labelX, 30);
  for (let i = 0; i < 3; i++) {
    const x = labelX - 110 - i * 48;
    const y = 40;
    drawHammer(ctx, x, y, i < g.strikes);
  }
}

// One small hammer: head + handle, drawn as vectors (no emoji font needed).
function drawHammer(ctx, x, y, spent) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.6);
  ctx.fillStyle = spent ? '#b0a58c' : '#8a5a2e';
  ctx.fillRect(-4, -6, 8, 26);
  ctx.fillStyle = spent ? '#b0a58c' : '#5d4037';
  ctx.fillRect(-13, -14, 26, 12);
  ctx.restore();
  if (spent) {
    ctx.strokeStyle = '#c62828';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x - 12, y - 12);
    ctx.lineTo(x + 12, y + 12);
    ctx.moveTo(x + 12, y - 12);
    ctx.lineTo(x - 12, y + 12);
    ctx.stroke();
  }
}

// The round label used on the clear / win screens: "ROUND 3 - TARGET 260".
function drawRound(ctx, g) {
  ctx.textAlign = 'center';
  ctx.fillStyle = '#2b2118';
  ctx.font = 'bold 30px Arial, sans-serif';
  ctx.fillText('ROUND ' + g.round + ' / 5  -  TARGET ' + g.target, 640, 52);
}

// The target progress bar in the right column: score so far against target.
function drawTargetBar(ctx, g) {
  const x = 1032;
  const y = 150;
  const w = 224;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#6b543a';
  ctx.font = 'bold 24px Arial, sans-serif';
  ctx.fillText('TARGET', x, y);
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(x, y + 12, w, 26);
  const frac = Math.min(1, g.roundScore / g.target);
  ctx.fillStyle = frac >= 1 ? '#2e7d32' : '#d4a017';
  ctx.fillRect(x, y + 12, Math.round(w * frac), 26);
  ctx.strokeStyle = '#8a7a5f';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y + 12, w, 26);
  ctx.fillStyle = '#2b2118';
  ctx.font = 'bold 26px Arial, sans-serif';
  ctx.fillText(g.roundScore + ' / ' + g.target, x, y + 78);
  ctx.fillStyle = '#6b543a';
  ctx.font = '24px Arial, sans-serif';
  ctx.fillText('ROUND SCORE', x, y + 108);
}
