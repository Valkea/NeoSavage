## Why

The generic roll `!` (explode/acing) flag only ever explodes on a die's maximum face.
Many systems want dice to explode on a lower threshold (e.g. "explode on 5 or 6"), which
is impossible today. Letting `!` take an optional value unlocks this common request while
keeping the existing bare `!` behavior unchanged.

## What Changes

- Extend the generic roll `!` flag to accept an optional numeric threshold: `XdY!N`.
- Bare `!` (no value) keeps exploding only on the die's maximum face (unchanged).
- `!N` explodes on every rolled face that is **greater than or equal to** `N`, re-rolling
  and adding, and chaining while the new face also meets the threshold.
- The threshold applies only to the generic roll (`XdY!`); Savage Worlds and other
  always-acing dice are unaffected.
- Invalid thresholds (outside `2 <= N <= Y`) are silently ignored and fall back to the
  default max-face explosion, consistent with how the `h<N>` hits flag handles bad targets.
- No breaking changes: all existing expressions behave exactly as before.

## Capabilities

### New Capabilities
- `explode-flag`: Defines the generic roll `!` explode flag, including the new optional
  threshold value, its validation rules, explosion/chaining behavior, and display.

### Modified Capabilities
<!-- None: no existing spec currently documents the generic explode flag. -->

## Impact

- **Grammar**: `src/R2.g4` — `genericRoll` rule gains an optional threshold term after `!`;
  regenerate ANTLR artifacts under `src/parser/`.
- **Dice engine**: `src/dice/regularDice.js` — `rollAcingDie` gains an explode-threshold
  parameter (default: max face).
- **Evaluator**: `src/r2Evaluator.js` — `visitGenericRollExpr` parses/validates the
  threshold and passes it to `rollAcingDie`.
- **Docs/Help**: `src/commands/diceCommands.js` help text; `docs/roll-structures.md`.
- **Tests**: parser-integration and dice tests for `!N` parsing and explosion behavior.
