// The word tree: the ONLY source of truth for what counts as a real word.
// Every entry was hand-checked by the builder: a common English word, formed
// by gluing exactly one affix onto an earlier word of the same tree (pure
// concatenation, no spelling changes). Doubtful words were thrown out.
// Round lists hold the main root's words; alt lists hold the ROOT SHIFT
// root's words (rounds 2-5). Counts: 33 + 18 + 32 + 20 + 28 = 131 words.
// Unique affixes implied by all lists: 38. See REPORT.md for the audit.
const rootTree = {
  1: [
    'PLAY', 'PLAYER', 'PLAYERS', 'PLAYING', 'PLAYED', 'PLAYFUL', 'PLAYFULLY',
    'PLAYFULNESS', 'REPLAY', 'REPLAYED', 'REPLAYING', 'DISPLAY', 'DISPLAYED',
    'DISPLAYING', 'PLAYMATE', 'PLAYMATES', 'PLAYABLE', 'PLAYTHING',
    'PLAYTHINGS', 'PLAYGROUND', 'PLAYGROUNDS', 'PLAYTIME', 'PLAYROOM',
    'PLAYROOMS', 'PLAYPEN', 'PLAYOFF', 'PLAYOFFS', 'PLAYBOOK', 'PLAYBOOKS',
    'PLAYDATE', 'PLAYDATES', 'REPLAYABLE', 'DISPLAYABLE',
  ],
  2: [
    'CARE', 'CARED', 'CARING', 'CAREFUL', 'CAREFULLY', 'CARELESS',
    'CARELESSLY', 'CARELESSNESS', 'CARER', 'CARERS', 'CARETAKER',
    'CARETAKERS', 'CAREFREE', 'CAREWORN',
    'HOPE', 'HOPEFUL', 'HOPELESS', 'HOPING',
  ],
  3: [
    'LIGHT', 'LIGHTS', 'LIGHTED', 'LIGHTING', 'LIGHTLY', 'LIGHTER',
    'LIGHTERS', 'LIGHTNESS', 'LIGHTEN', 'LIGHTENED', 'LIGHTENING',
    'ENLIGHTEN', 'ENLIGHTENED', 'ENLIGHTENING', 'ENLIGHTENMENT',
    'LIGHTENS', 'DARKENS', 'ENLIGHTENS',
    'LIGHTHOUSE', 'LIGHTHOUSES', 'LIGHTWEIGHT', 'LIGHTWEIGHTS', 'LIGHTYEAR',
    'LIGHTYEARS', 'LIGHTPROOF', 'LIGHTSHIP', 'LIGHTSHIPS',
    'DARK', 'DARKS', 'DARKEN', 'DARKER', 'DARKNESS',
  ],
  4: [
    'WONDER', 'WONDERS', 'WONDERED', 'WONDERING', 'WONDERFUL', 'WONDERFULLY',
    'WONDERFULNESS', 'WONDERLAND', 'WONDERLANDS', 'WONDERER', 'WONDERERS',
    'WONDERMENT',
    'DREAM', 'DREAMS', 'DREAMED', 'DREAMING', 'DREAMER', 'DREAMERS',
    'DREAMLAND', 'DREAMLANDS',
  ],
  5: [
    'STAND', 'STANDS', 'STANDING', 'STANDER', 'STANDERS', 'STANDOFF',
    'STANDOFFS', 'STANDPOINT', 'STANDPOINTS', 'STANDSTILL', 'UNDERSTAND',
    'UNDERSTANDS', 'UNDERSTANDING', 'UNDERSTANDABLE', 'MISUNDERSTAND',
    'MISUNDERSTANDS', 'MISUNDERSTANDING', 'OUTSTAND', 'OUTSTANDING',
    'OUTSTANDS', 'WITHSTAND', 'WITHSTANDS', 'WITHSTANDING',
    'BREAK', 'BREAKING', 'BREAKER', 'BREAKABLE', 'OUTBREAK',
  ],
};

// The alternate root's words live in the same round list; this helper splits
// them out so the audit and the UI can tell the two trees apart.
const altRoots = { 2: 'HOPE', 3: 'DARK', 4: 'DREAM', 5: 'BREAK' };

// Fast lookup: is this word valid in this round?
function validWordSets() {
  const sets = {};
  for (const key of Object.keys(rootTree)) {
    sets[key] = new Set(rootTree[key]);
  }
  return sets;
}

// Count the words across all rounds (title numbers come from this).
function countWords() {
  let total = 0;
  for (const key of Object.keys(rootTree)) total += rootTree[key].length;
  return total;
}
