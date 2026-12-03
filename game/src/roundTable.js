// The round table: one row per round. A rack tile is one affix with its tier
// (1 = common, 2 = uncommon, 3 = rare) and its side: "pre" glues in front of
// the growing word, "suf" glues behind it. Tier sets the score multiplier.
// Round 1 has no alternate root, so ROOT SHIFT unlocks from round 2.
const roundTable = [
  {
    round: 1, root: 'PLAY', altRoot: null, target: 120, timeLimit: 75, slots: 6,
    rack: [
      { affix: 'RE-', kind: 'pre', tier: 1 },
      { affix: 'DIS-', kind: 'pre', tier: 2 },
      { affix: '-ER', kind: 'suf', tier: 1 },
      { affix: '-FUL', kind: 'suf', tier: 2 },
      { affix: '-ING', kind: 'suf', tier: 1 },
      { affix: '-ABLE', kind: 'suf', tier: 2 },
      { affix: '-MATE', kind: 'suf', tier: 2 },
      { affix: '-NESS', kind: 'suf', tier: 2 },
    ],
  },
  {
    round: 2, root: 'CARE', altRoot: 'HOPE', target: 180, timeLimit: 75, slots: 6,
    rack: [
      { affix: '-FUL', kind: 'suf', tier: 2 },
      { affix: '-LESS', kind: 'suf', tier: 2 },
      { affix: '-ER', kind: 'suf', tier: 1 },
      { affix: '-ING', kind: 'suf', tier: 1 },
      { affix: '-TAKER', kind: 'suf', tier: 2 },
      { affix: '-FREE', kind: 'suf', tier: 2 },
      { affix: '-SHIP', kind: 'suf', tier: 3 },
      { affix: '-MENT', kind: 'suf', tier: 3 },
    ],
  },
  {
    round: 3, root: 'LIGHT', altRoot: 'DARK', target: 260, timeLimit: 75, slots: 6,
    rack: [
      { affix: '-S', kind: 'suf', tier: 1 },
      { affix: '-EN', kind: 'suf', tier: 2 },
      { affix: 'EN-', kind: 'pre', tier: 2 },
      { affix: '-ER', kind: 'suf', tier: 1 },
      { affix: '-NESS', kind: 'suf', tier: 2 },
      { affix: '-HOUSE', kind: 'suf', tier: 2 },
      { affix: '-WEIGHT', kind: 'suf', tier: 3 },
      { affix: '-SHIP', kind: 'suf', tier: 3 },
    ],
  },
  {
    round: 4, root: 'WONDER', altRoot: 'DREAM', target: 280, timeLimit: 75, slots: 6,
    rack: [
      { affix: '-S', kind: 'suf', tier: 1 },
      { affix: '-ED', kind: 'suf', tier: 1 },
      { affix: '-ING', kind: 'suf', tier: 1 },
      { affix: '-FUL', kind: 'suf', tier: 2 },
      { affix: '-LAND', kind: 'suf', tier: 2 },
      { affix: '-ER', kind: 'suf', tier: 1 },
      { affix: '-MENT', kind: 'suf', tier: 3 },
      { affix: '-LY', kind: 'suf', tier: 1 },
    ],
  },
  {
    round: 5, root: 'STAND', altRoot: 'BREAK', target: 500, timeLimit: 75, slots: 6,
    rack: [
      { affix: 'UNDER-', kind: 'pre', tier: 3 },
      { affix: 'MIS-', kind: 'pre', tier: 3 },
      { affix: 'OUT-', kind: 'pre', tier: 2 },
      { affix: 'WITH-', kind: 'pre', tier: 2 },
      { affix: '-ING', kind: 'suf', tier: 1 },
      { affix: '-ER', kind: 'suf', tier: 1 },
      { affix: '-OFF', kind: 'suf', tier: 2 },
      { affix: '-ABLE', kind: 'suf', tier: 2 },
    ],
  },
];

// Look up one round's row by its 1-based number.
function roundRow(roundNumber) {
  return roundTable[roundNumber - 1];
}

// The rack for a round, shuffled by the run seed so tile order varies.
function shuffledRack(roundNumber, seed) {
  const rng = mulberry32(seed * 7919 + roundNumber * 104729);
  return shuffleSeeded(roundRow(roundNumber).rack, rng);
}
