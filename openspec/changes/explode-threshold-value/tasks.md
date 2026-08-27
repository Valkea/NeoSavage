## 1. Grammar & parser

- [x] 1.1 Update `genericRoll` in `src/R2.g4` from `(excl='!')?` to `(excl='!' (et=term)?)?` so the explode flag accepts an optional threshold term
- [x] 1.2 Regenerate ANTLR artifacts under `src/parser/` via `npm run generate-parser`
- [x] 1.3 Run parser tests to confirm no unrelated rule changes and that `!N` is cleanly parsed (including `d6!5+2` and `4d6!5k3`)

## 2. Dice engine

- [x] 2.1 Add an `explodeOn = sides` parameter to `rollAcingDie` in `src/dice/regularDice.js` and change the explosion condition to `currentRoll >= explodeOn && acesLeft > 0`
- [x] 2.2 Verify existing callers (default `explodeOn`) reproduce current max-face behavior exactly

## 3. Evaluator

- [x] 3.1 In `visitGenericRollExpr` (`src/r2Evaluator.js`), read the optional `et` threshold term when `excl` is present
- [x] 3.2 Validate the threshold `2 <= N <= sides`; when valid pass `explodeOn = N` to `rollAcingDie`, otherwise fall back to the default max-face explosion (silently ignore)
- [x] 3.3 Confirm suffix (`k`/`s`/`t`/`h`) and additive modifier handling is unaffected by the threshold

## 4. Docs & help

- [x] 4.1 Update the `/roll` help text in `src/commands/diceCommands.js` to document `XdY!N`
- [x] 4.2 Update `docs/roll-structures.md` if the explode section needs the threshold example

## 5. Tests

- [x] 5.1 Add parser-integration tests for `!N` parsing, including boundaries (`!2`, `!6`), invalid values (`!1`, `!7`), and adjacency with `+N` and suffixes
- [x] 5.2 Add dice-engine tests asserting `rollAcingDie` explodes on faces `>= explodeOn` and chains correctly, and that the default matches max-face behavior
- [x] 5.3 Add an evaluator test verifying invalid thresholds silently fall back to default explosion
- [x] 5.4 Run the full test suite (`npm test` / `node tests/run-all-tests.js`) and confirm all pass
