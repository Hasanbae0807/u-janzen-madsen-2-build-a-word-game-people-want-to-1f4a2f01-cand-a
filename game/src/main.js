// Boot ROOTCRAFT: build the game state, bind input, run the fixed-step loop.
// The game is plain canvas + plain scripts (no modules, no network): the page
// loads the src files in order and this file starts the loop last.
function createGame(canvas) {
  const params = new URLSearchParams(window.location.search);
  const seed = Math.max(1, parseInt(params.get('seed') || '1', 10) || 1);
  const shot = params.get('shot') || '';
  const g = {
    screen: 'title',
    seed,
    shot,
    round: 1,
    target: 120,
    timeLimit: 75,
    timeLeft: 75,
    slotsLeft: 6,
    strikes: 0,
    totalStrikes: 0,
    streak: 0,
    combo: 1,
    bestCombo: 1,
    roundScore: 0,
    totalScore: 0,
    currentRoot: 'PLAY',
    current: 'PLAY',
    shiftUsed: false,
    validSet: validWordSets()['1'],
    rack: shuffledRack(1, seed),
    grownWords: new Set(['PLAY']),
    chain: ['PLAY'],
    wrongWord: '',
    popup: null,
    endCause: '',
    attachments: 0,
    correctAttachments: 0,
    wordsGrown: 0,
    stars: 0,
    isRecord: false,
    overAt: 0,
    clearAt: 0,
    frozen: false,
    tiles: [],
    lockButton: null,
    shiftButton: null,
  };
  // Prime round 1 behind the title screen so the HUD and rack exist.
  startRound(g, 1);
  g.screen = 'title';
  bindInput(canvas, g);
  // Debug handle for the playtest driver (read-only state + tile geometry).
  window.ROOTCRAFT = {
    game: g,
    version: 'rootcraft-1',
    state() {
      return {
        screen: g.screen, round: g.round, seed: g.seed, score: g.totalScore,
        roundScore: g.roundScore, target: g.target, timeLeft: g.timeLeft,
        slotsLeft: g.slotsLeft, strikes: g.strikes, combo: g.combo,
        current: g.current, chain: g.chain.slice(), rack: g.rack.map((t) => t.affix),
        tiles: g.tiles.map((t) => ({ x: t.x, y: t.y, w: t.w, h: t.h, affix: t.affix })),
        lockButton: g.lockButton, shiftButton: g.shiftButton,
        endCause: g.endCause, stars: g.stars,
      };
    },
  };
  if (shot) {
    stageShot(g, shot, seed);
    g.frozen = true;
  }
  const ctx = canvas.getContext('2d');
  let last = performance.now();
  let acc = 0;
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (!g.frozen) {
      acc += dt;
      while (acc >= 1 / 60) {
        updateGame(g, 1 / 60);
        acc -= 1 / 60;
      }
    }
    drawGame(ctx, g);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return g;
}

// One fixed step (1/60s): the round timer and the score popup. Only the play
// screen consumes time; title, pause, clear, win and over all stand still.
function updateGame(g, dt) {
  if (g.screen === 'play') {
    g.timeLeft -= dt;
    if (g.timeLeft <= 0) {
      g.timeLeft = 0;
      timeUp(g);
    }
  }
  if (g.popup) {
    g.popup.life -= dt;
    if (g.popup.life <= 0) g.popup = null;
  }
}
