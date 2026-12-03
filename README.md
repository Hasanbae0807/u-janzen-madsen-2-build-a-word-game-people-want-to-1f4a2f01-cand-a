# ROOTCRAFT: grow real words from one root

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Hasanbae0807/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-cand-a/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Hasanbae0807/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-cand-a/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A morphology word game for the make.fun **"Build a Word Game People Want to
Play"** bounty. Grow one real word from one root: glue affixes onto the word —
every attachment must make a real English word. **5 rounds, 5 roots, 131
words, 38 affixes in 3 rarity tiers, streaks to ×5, 75 seconds a round.**

All names, words, art and sound are original — drawn from code, no outside
assets, no network.

## Play

```sh
node serve.ts
# open http://localhost:8080
# or open game/index.html directly in desktop Chrome
```

## Controls

- **Mouse** click an affix tile (or press **1–8**) = glue it onto the current word
- **Enter** = LOCK — bank the word and sprout a fresh branch from the same root
- **R** restart instantly · **P** pause · **M** mute

## Rules

- **One rule:** glue an affix; the result must be a real word. Wrong glue = a
  strike (3 strikes end the game).
- **6 TEMPA slots per round** — every click, right or wrong, spends one. Choose
  the rare tile over the safe one.
- **Rarity pays:** common affixes ×1, rare ×2, epic ×3; consecutive correct
  glues build a combo up to ×5.
- **Targets:** 120 → 180 → 260 → 280 → 500 across 5 rounds (PLAY, CARE,
  LIGHT, WONDER, STAND). Clear round 5 to become MASTER CRAFTER.
- **ROOT SHIFT** (from round 2): once per round, swap to a new root for +50 —
  but your combo resets.

## Source structure

`game/src/` — one file, one job: `roundTable.js`, `random.js` (seeded RNG),
`audio.js` (WebAudio synth), `rootTree.js` (the audited word trees),
`grow.js` (`growWord`, `validateGrowth`), `scoring.js` (`rarityMultiplier`,
`streakChain`), `scoreboard.js`, `input.js`, `render.js`, `shotStaging.js`
(`?shot=` staging), `main.js`.

## License

MIT — see `LICENSE`.
