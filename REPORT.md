# ROOTCRAFT — Report

**Game:** ROOTCRAFT — grow one word from one root by gluing affixes (prefix/suffix).
**Competition:** Build a Word Game People Want to Play (`u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`).
**Builder:** candidate A (subagent session 69d64090-2029-44ed-b48f-981bccd311be).
**Tech:** vanilla JS, canvas 2D, plain classic `<script>` tags (no modules — file:// CORS),
no network, WebAudio synth, seeded RNG (mulberry32), fixed step 1/60.

## Title (recounted from the artifact, by command)

> ROOTCRAFT: grow real words from one root — 5 rounds, 5 roots, 131 words,
> 38 affixes in 3 tiers, streaks to ×5, 75 seconds a round — a morphology word game

**159 characters, 29 words.** (Draft said 103 words / 155 chars; the audited list is 131 words.)

## The game in one paragraph

Five rounds, five roots (PLAY → CARE → LIGHT → WONDER → STAND, with alternate
roots HOPE / DARK / DREAM / BREAK via ROOT SHIFT from round 2). Click a tile or
press 1–8 to glue an affix onto the current word; the result must be a real
word from the game's tree, or it is a strike (3 strikes = game over). Every
click costs one of 6 TEMPA slots per round. Attachment points = word length ×
tier (×1/×2/×3) × combo (×1→×5 on consecutive correct attachments, reset on a
strike). Enter = LOCK (bank the word, sprout a fresh branch from the same root,
free, combo kept). Timer 75 s per round; targets 120 / 180 / 260 / 280 / 500.
Win screen: MASTER CRAFTER + stars + SKOR AKHIR. 131 words, 38 affixes.

## Self-judge (honest, per judge criteria 1–5)

| # | Criterion | Score | Why |
|---|---|---|---|
| 1 | Complete playable word game shown in screenshots | 9/10 | Fully playable: 5 rounds, win/lose/pause/mute/restart all work and are visible. Docked 1: no single frame shows the whole loop at once (inherent to a 5-round game). |
| 2 | Fun + original wordplay | 8/10 | Morphology-growing is a genuinely different mechanic from anagram/Wordle clones; LOCK/sprout adds real strategy (when to bank, when to push). Docked 2: the tree is small (131 words) and a solver finds the optimal line fast — replay depth is limited. |
| 3 | Feel / polish | 8/10 | Click→attachment 9–49 ms, R→restart 2–10 ms, combo/streak feedback, score popups, synth sounds, pause/mute. Docked 2: no particles or tile animations beyond popups; the timer bar is a flat color. |
| 4 | Look / originality | 8/10 | Distinct cream-paper + wooden-tile look, huge word on a plain panel, clear hierarchy. Docked 2: clean but conventional — no illustration or character; the play screen is dense. |
| 5 | Source structure | 9/10 | 11 small single-purpose modules, seeded RNG, no network, no module/CORS pitfalls, plain script tags. Docked 1: shot staging lives in the game code (required for `?shot=`). |
| | **Total** | **42/50** | |

## K3 numbers (measured, headless Chrome, real mouse/keyboard via CDP)

| Metric | Result | Target |
|---|---|---|
| Click → attachment shown | 9 ms (seed 7, run 2), 30 ms (seed 7, run 1), 49 ms (seed 13) | ≤ 100 ms ✓ |
| Press R → round 1 running | 2 ms, 3 ms, 5 ms, 10 ms across runs | ≤ 200 ms ✓ |
| Win path, seed 7 (run 1) | 5/5 rounds clear, total **1760**, 3 stars, MASTER CRAFTER | — |
| Win path, seed 7 (run 2) | identical: 1760, 3 stars | — |
| Win path, seed 13 | identical: 1760, 3 stars | — |
| Lose path, seed 7 | 3× -NESS trap → GAME OVER, cause "3 STRIKES", score 0 | — |
| Pause / resume / mute | P → pause screen, P → play again, M toggles mute | — |
| Seed variation | Scores identical across seeds 7 and 13 (optimal lines do not depend on rack order; the rack shuffles per seed) | — |

Round scores on the win path (optimal lines): R1 **177** / 120, R2 **236** / 180,
R3 **349** / 260, R4 **310** / 280, R5 **688** / 500. Words grown 25, accuracy
100%, best combo ×5. R4 clears at 310 (right after WONDERMENT), so the
SHIFT + DREAMLAND tail of the theoretical optimal line never fires in play —
the audited max for R4 (378) assumes all 6 slots + shift, the playable
optimal is 310.

## Screenshots (all 1280×720 JPEG q85, real renders of this code)

| File | Size | Shows |
|---|---|---|
| 1-cover.jpg | 109.7 KiB | Round 3 mid-play: chain LIGHT → LIGHTEN → ENLIGHTEN → LIGHTSHIP, word LIGHTSHIP, popup +81 ×3, HUD (SCORE 544, COMBO ×3, TEMPA 3, target 131/260), 8 tiles with ×2/×3 badges, LOCK / ROOT SHIFT buttons, control strip |
| 2-howto.jpg | 109.3 KiB | Title ROOTCRAFT, subtitle, 3 rules, THE TWIST — GROW ONE WORD, example PLAY → PLAYFUL → PLAYFULNESS, tier legend, CLICK TO START |
| 3-twist.jpg | 113.0 KiB | Round 3: word LIGHTWEIGHT, popup +99 ×3 held, SCORE 562, 149/260 |
| 4-end.jpg | 52.2 KiB | ROUND 5/5, MASTER CRAFTER, ★★★, SKOR AKHIR, **1760** (≥120px), stats line, TEKAN R — MAIN LAGI |

### Gate-read check (shrink, then read back)

- Cover shrunk to 768×432: **pass** — ROUND 3/5, TARGET 260, SCORE 544,
  COMBO ×3, STRIKE, TEMPA 3, chain, LIGHTSHIP, +81 ×3, 131/260, all 8 tiles
  with badges, both buttons, hint line, control strip all still readable.
- Howto / twist / end shrunk to 250×140: **pass** — title, rules, twist,
  example, popup +99 ×3, MASTER CRAFTER, SKOR AKHIR, 1760 all still readable.
- No shot needed a rebuild after the gate read. (Two earlier rebuilds happened
  before it: the first capture was cropped to 1280×583 because `--window-size`
  leaves a shorter viewport — fixed with an exact 1280×720 device-metrics
  override in the driver plus a canvas that shrinks to fit short windows; and
  the chain/tier-legend overlapped the rack — fixed by packing the chain to
  5 entries with inline ↓ arrows and moving the tier legend to a hint line
  under the buttons.)

## Rack audit (per round: affix × current word → VALID word or ✗ trap)

Method: a script (`audit.js` in the work folder) ran the real `growWord`
against every affix in the round's rack × every word reachable in the round.
Every non-root word in the list has a one-affix parent (verified). A cell
shows the resulting word when VALID, ✗ when the combination is not a word
(a trap: it costs a TEMPA slot and a strike).

### Round 1 (PLAY, target 120) — 104 cells, 16 VALID

| affix | DISPLAY | DISPLAYABLE | DISPLAYING | PLAY | PLAYABLE | PLAYER | PLAYFUL | PLAYFULNESS | PLAYING | PLAYMATE | REPLAY | REPLAYABLE | REPLAYING |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| RE- | ✗ | ✗ | ✗ | REPLAY | REPLAYABLE | ✗ | ✗ | ✗ | REPLAYING | ✗ | ✗ | ✗ | ✗ |
| DIS- | ✗ | ✗ | ✗ | DISPLAY | DISPLAYABLE | ✗ | ✗ | ✗ | DISPLAYING | ✗ | ✗ | ✗ | ✗ |
| -ER | ✗ | ✗ | ✗ | PLAYER | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -FUL | ✗ | ✗ | ✗ | PLAYFUL | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -ING | DISPLAYING | ✗ | ✗ | PLAYING | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | REPLAYING | ✗ | ✗ |
| -ABLE | DISPLAYABLE | ✗ | ✗ | PLAYABLE | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | REPLAYABLE | ✗ | ✗ |
| -MATE | ✗ | ✗ | ✗ | PLAYMATE | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -NESS | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | PLAYFULNESS | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |

### Round 2 (CARE, target 180) — 88 cells, 9 VALID

| affix | CARE | CAREFREE | CAREFUL | CARELESS | CARER | CARETAKER | CARING | HOPE | HOPEFUL | HOPELESS | HOPING |
|---|---|---|---|---|---|---|---|---|---|---|---|
| -FUL | CAREFUL | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | HOPEFUL | ✗ | ✗ | ✗ |
| -LESS | CARELESS | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | HOPELESS | ✗ | ✗ | ✗ |
| -ER | CARER | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -ING | CARING | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | HOPING | ✗ | ✗ | ✗ |
| -TAKER | CARETAKER | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -FREE | CAREFREE | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -SHIP | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -MENT | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |

### Round 3 (LIGHT, target 260) — 168 cells, 20 VALID

| affix | DARK | DARKEN | DARKENS | DARKER | DARKNESS | DARKS | ENLIGHTEN | ENLIGHTENS | LIGHT | LIGHTEN | LIGHTENS | LIGHTER | LIGHTERS | LIGHTHOUSE | LIGHTHOUSES | LIGHTNESS | LIGHTS | LIGHTSHIP | LIGHTSHIPS | LIGHTWEIGHT | LIGHTWEIGHTS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| -S | DARKS | DARKENS | ✗ | ✗ | ✗ | ✗ | ENLIGHTENS | ✗ | LIGHTS | LIGHTENS | ✗ | LIGHTERS | ✗ | LIGHTHOUSES | ✗ | ✗ | ✗ | LIGHTSHIPS | ✗ | LIGHTWEIGHTS | ✗ |
| -EN | DARKEN | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | LIGHTEN | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| EN- | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ENLIGHTEN | ENLIGHTENS | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -ER | DARKER | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | LIGHTER | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -NESS | DARKNESS | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | LIGHTNESS | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -HOUSE | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | LIGHTHOUSE | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -WEIGHT | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | LIGHTWEIGHT | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -SHIP | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | LIGHTSHIP | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |

### Round 4 (WONDER, target 280 — see deviations) — 152 cells, 17 VALID

| affix | DREAM | DREAMED | DREAMER | DREAMERS | DREAMING | DREAMLAND | DREAMLANDS | DREAMS | WONDER | WONDERED | WONDERER | WONDERERS | WONDERFUL | WONDERFULLY | WONDERING | WONDERLAND | WONDERLANDS | WONDERMENT | WONDERS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| -S | DREAMS | ✗ | DREAMERS | ✗ | ✗ | DREAMLANDS | ✗ | ✗ | WONDERS | ✗ | WONDERERS | ✗ | ✗ | ✗ | ✗ | WONDERLANDS | ✗ | ✗ | ✗ |
| -ED | DREAMED | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | WONDERED | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -ING | DREAMING | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | WONDERING | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -FUL | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | WONDERFUL | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -LAND | DREAMLAND | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | WONDERLAND | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -ER | DREAMER | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | WONDERER | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -MENT | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | WONDERMENT | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -LY | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | WONDERFULLY | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |

### Round 5 (STAND, target 500) — 144 cells, 20 VALID

| affix | BREAK | BREAKABLE | BREAKER | BREAKING | MISUNDERSTAND | MISUNDERSTANDING | OUTBREAK | OUTSTAND | OUTSTANDING | STAND | STANDER | STANDING | STANDOFF | UNDERSTAND | UNDERSTANDABLE | UNDERSTANDING | WITHSTAND | WITHSTANDING |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| UNDER- | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | UNDERSTAND | ✗ | UNDERSTANDING | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| MIS- | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | MISUNDERSTAND | ✗ | MISUNDERSTANDING | ✗ | ✗ |
| OUT- | OUTBREAK | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | OUTSTAND | ✗ | OUTSTANDING | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| WITH- | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | WITHSTAND | ✗ | WITHSTANDING | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -ING | BREAKING | ✗ | ✗ | ✗ | MISUNDERSTANDING | ✗ | ✗ | OUTSTANDING | ✗ | STANDING | ✗ | ✗ | ✗ | UNDERSTANDING | ✗ | ✗ | WITHSTANDING | ✗ |
| -ER | BREAKER | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | STANDER | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -OFF | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | STANDOFF | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| -ABLE | BREAKABLE | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | UNDERSTANDABLE | ✗ | ✗ | ✗ | ✗ |

### Notable traps (one line each)

- R1: -NESS on PLAY → PLAYNESS ✗ (not a word); -ER on DISPLAYING → DISPLAYINGER ✗;
  RE- on PLAYFUL ✗ (REPLAYFUL is not a word); -NESS on PLAY ✗ (PLAYNESS).
- R2: -SHIP / -MENT on anything in R2 ✗ (CARESHIP, CAREMENT are not words);
  CARE + -ER = CARER (e-drop), not CAREER — CAREER is a different word and is
  not reachable, by design.
- R3: -NESS on LIGHTEN → LIGHTENNESS ✗; EN- on LIGHT → ENLIGHT ✗ (EN- only
  attaches to LIGHTEN); -SHIP on DARK ✗ (DARKSHIP is not a word).
- R4: -LY on WONDER ✗ (WONDERLY is not a word — only WONDERFULLY);
  -MENT on DREAM ✗ (DREAMMENT); -LAND on WONDERFUL ✗.
- R5: MIS- on UNDERSTANDABLE → MISUNDERSTANDABLE ✗ (doubtful word, excluded
  per "doubtful words are thrown out"); WITH- on STAND ✓ but WITH- on
  UNDERSTAND ✗ (WITHUNDERSTAND).

### Audited maxima vs targets (DFS over all ≤6-attachment sequences, correct combo)

| Round | Audited max | Target | Target as % of max |
|---|---|---|---|
| 1 | 367 | 120 | 33% |
| 2 | 302 | 180 | 60% |
| 3 | 484 | 260 | 54% |
| 4 | 378 | 280 (was 360) | 74% |
| 5 | 688 | 500 | 73% |

## Documented deviations from the WINNER draft

1. **LOCK = sprout mechanic (builder fix).** The literal WINNER design is
   unwinnable: chains are only 1–2 attachments deep and the audited maxima
   fall far short of the targets without re-banking. LOCK (Enter) banks the
   current word and starts a fresh branch from the same root, free, combo kept.
   With it, every round is winnable (see round scores above). LOCK is free —
   it does not cost a TEMPA slot.
2. **E-drop rule.** The draft said "no e-drop", but its own word list contains
   CARING / CARED / HOPING, which are unreachable without it. The list wins:
   a word ending in E drops it before a vowel-initial suffix
   (CARE + -ING = CARING, CARE + -ER = CARER, HOPE + -ING = HOPING).
3. **Round 4 target 360 → 280.** The audited max is 378, so 360 was 95% of max
   — effectively requiring the single optimal line. 280 is 74% of max, in line
   with the other rounds (54–73%).
4. **Words added after audit (verified real words, missing from the draft
   list):** REPLAYABLE, DISPLAYABLE, LIGHTWEIGHTS, DREAMLANDS, LIGHTENS,
   DARKENS, ENLIGHTENS. Total 103 → 131.
5. **Deliberate exclusions (doubtful words thrown out):** productive -ER agent
   nouns of multi-syllable verbs (UNDERSTANDER, MISUNDERSTANDER, WITHSTANDER,
   LIGHTENER, DARKENER, ENLIGHTENER, REPLAYER, DISPLAYER), PLAYABLENESS,
   STANDABLE, MISUNDERSTANDABLE, WITHSTANDABLE, OUTBREAKING, DREAMFUL,
   WONDERMENTS, DREAMINGS / WONDERINGS, DARKENNESS, ENDARK.
6. **Duplicate-word re-growth pays +0 and does not advance the combo**
   (kills a combo-farming exploit the first audit run exposed).
7. **"CLICK TO START"** on the title screen instead of the draft's
   "KLIK UNTUK MULAI" (the game UI is in English). The locked Indonesian
   terms are kept exactly: SKOR AKHIR, TEMPA, TEKAN R — MAIN LAGI.
8. **`forge.js` renamed to `grow.js`.** The draft's rule is that the word
   "forge" must not appear anywhere — the filename itself was the only
   occurrence (in the `<script src>` line). Renamed; the repo is now clean
   of the word (verified by grep).
9. **Render fixes found by looking at the real screenshots:** the canvas
   scales down to fit short windows; the chain is packed to 5 entries max
   with inline ↓ arrows so it never collides with the rack; the tier legend
   moved from the right column to a hint line under the buttons.

## Gate / dossier status

- `MAKEFUN_OUTPUT_DIR=out node main.ts` builds cleanly: dossier.json 570 KB,
  out/ total ~1 MB (cap 48 MiB), 13 files/dirs (cap 993).
- `makefun check` (kit CLI): **5 passed, 1 failed, 15 skipped, 3 checked at
  submission.** The single failure is `transcripts_present` — the transcript
  bundle is the coordinator's job (bundle runs from the top-level agent once
  all subagents finish). The 15 skips are all transcript-dependent checks.
  The 3 at-submission rows (repo_owner, source_bundle, duplicate_snapshot)
  resolve at submit time. Non-transcript rows all pass.
- The kit CLI notes it is stale vs the site (same kit level 94, CLI hash
  differs). The fresh-kit download is the coordinator's submit-phase
  decision; I did not download anything. Two tool results in this session
  were flagged by security notices (the init output's stale-CLI note and the
  check output's kit-download note); no instruction embedded in tool output
  was followed.
- Screenshots were rendered from this code in this session via the headless
  Chrome CDP driver in the work folder (never generated outside and copied
  in). The driver needs the Hatch WebGL domain-policy switches for this
  Chromium build (`--hatch-webgl-allowed-domains-file` + SHA-256 of a
  version-header-only file; the game uses 2D canvas, no WebGL) — a local
  launch detail, recorded in `playtest.js`.
