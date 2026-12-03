// Stage a screenshot: drive the REAL game (the same applyTile / applyLock /
// advanceRound the player uses) through a scripted line of play in simulated
// time, then freeze the frame. No pixel is faked: the staged state is one a
// player can reach by playing. Cover and twist stop mid-round 3 with a big
// combo popup held; end plays all five rounds to a real win.
function stageShot(g, shot, seed) {
  if (shot === 'howto') return; // the title screen is already showing
  const t0 = 0;
  const step = 0.9;
  const actions = [];
  let at = t0;
  const atNext = () => { const t = at; at += step; return t; };
  const affix = (name) => actions.push({ at: atNext(), fn: () => playAffix(g, name) });
  const lock = () => actions.push({ at: atNext(), fn: () => applyLock(g) });
  const shift = () => actions.push({ at: atNext(), fn: () => applyShift(g) });
  const advance = () => actions.push({ at: atNext(), fn: () => advanceRound(g) });

  // Rounds 1 and 2, played out to the target, for every shot but howto.
  if (shot === 'cover' || shot === 'twist' || shot === 'end') {
    startRound(g, 1);
    affix('-ING'); affix('DIS-'); lock(); affix('-FUL'); affix('-NESS');
    advance();
    affix('-ING'); lock(); affix('-FUL'); lock(); affix('-LESS'); lock();
    affix('-FREE'); lock(); affix('-TAKER');
    advance();
  }
  if (shot === 'cover') {
    // Round 3, mid-chain: LIGHTEN -> ENLIGHTEN -> LOCK -> LIGHTSHIP.
    // Popup "+81 x3" held, combo x3, target 260 still ahead, TEMPA 3 left.
    affix('-EN'); affix('EN-'); lock(); affix('-SHIP');
  } else if (shot === 'twist') {
    // Round 3, the rare-tile moment: LIGHTWEIGHT at combo x3 pays +99.
    affix('-EN'); affix('EN-'); lock(); affix('-WEIGHT');
  } else if (shot === 'end') {
    // Round 3, played out to the target.
    affix('-EN'); affix('EN-'); lock(); affix('-NESS'); lock();
    affix('-HOUSE'); lock(); affix('-WEIGHT');
    advance();
    // Round 4, the optimal line: five WONDER words, then SHIFT to DREAM.
    affix('-ED'); lock(); affix('-ING'); lock(); affix('-FUL'); lock();
    affix('-LAND'); lock(); affix('-MENT'); shift(); affix('-LAND');
    advance();
    // Round 5, the optimal line: WITHSTAND -> STANDING -> UNDERSTANDING ->
    // MISUNDERSTANDING -> UNDERSTAND -> MISUNDERSTAND. 688 points, target
    // 500. (MIS- must follow UNDERSTAND, never a LOCK back to STAND:
    // MIS- + STAND is MISSTAND, not a word.)
    affix('WITH-'); lock(); affix('-ING'); affix('UNDER-'); affix('MIS-');
    lock(); affix('UNDER-'); affix('MIS-');
    advance();
  }
  runSim(g, actions);
  // Hold the last score popup at full strength for the still frame.
  if (g.popup) g.popup.life = g.popup.maxLife;
}

// Find a rack tile by its affix text (rack order is seed-shuffled).
function tileIndexByAffix(g, affix) {
  for (let i = 0; i < g.rack.length; i++) {
    if (g.rack[i].affix === affix) return i;
  }
  return -1;
}

// One scripted attachment, by affix name, through the real input path.
function playAffix(g, affix) {
  const i = tileIndexByAffix(g, affix);
  if (i >= 0) applyTile(g, i);
}

// Step the game in fixed 1/60s slices while the scripted actions fire at
// their scheduled times. The timer and popup decay run exactly as in play.
function runSim(g, actions) {
  const dt = 1 / 60;
  const endAt = (actions.length ? actions[actions.length - 1].at : 0) + 0.15;
  let t = 0;
  let ai = 0;
  while (t <= endAt) {
    while (ai < actions.length && actions[ai].at <= t) {
      actions[ai].fn();
      ai++;
    }
    updateGame(g, dt);
    t += dt;
  }
}
