## Why

Users want a way to ask "how many of these dice succeeded against a target" in every roll
mode. The existing `t<N>` flag already means something specific in the Savage Worlds family
— it compares the **final roll total** against a target and computes raises — so reusing `t`
for per-die counting would be ambiguous and change established behavior. Introducing a
dedicated `h<N>` (hits) flag gives a clear, consistent per-die success-counting mechanic
across all modes without touching `t`.

## What Changes

- Add a new `h<N>` (hits) flag, accepted and honored on **all** roll modes (generic `XdY`,
  Fudge, WEG D6, bounded, range, and the Savage Worlds family). Modes keep their current
  behavior when no `h` is supplied.
- When `h<N>` is supplied, `N` is the **per-die hit target**: each individual die whose
  result is `>= N` counts as a hit.
- Add validation: the flag is only "activated" when `2 <= N <= dieValue` (the max face of
  the die). If `N` is out of range, the flag is ignored and the roll behaves exactly as it
  does today (no error, no hits annotation).
- When activated, augment the result message to display the **number of hits for each roll**.
- Handle mixed / multiple dice types correctly: hits are evaluated per die against the die's
  own face range, and hit counts are reported per roll group (e.g. `2d6h4 / 3d8h5`).
- The numeric modifier (`+N`/`-N`) continues to apply once to the roll total only; it does
  NOT affect per-die hit counting.
- The existing `t<N>` target flag and Savage Worlds target/raise behavior are unchanged.

## Capabilities

### New Capabilities
- `hits-flag`: Defines the `h<N>` per-die hits flag — how it is parsed across all roll
  modes, its validation rules (`2 <= N <= dieValue`), how hits are counted per die
  (independent of numeric modifiers), and how hit counts are rendered in the result message
  (including mixed / multi-die-type rolls). Also documents that `t<N>` remains a separate,
  unchanged total-target flag.

### Modified Capabilities
<!-- No existing specs in openspec/specs/; behavior captured as a new capability. -->

## Impact

- **Grammar** (`src/R2.g4`): add an `h<N>` hits sub-rule and attach it (optionally) to the
  roll modes; regenerate ANTLR parser artifacts under `src/parser/`.
- **Normalization** (`src/commands/diceCommands.js`): ensure `normalizeExpression` extracts
  and preserves `h<N>` (alongside `t`/`r`/modifiers) for all supported modes.
- **Evaluator** (`src/r2Evaluator.js`): add shared hit-counting; apply it across mode
  visitors and attach hit data to result objects, without altering `t`/raise logic.
- **Formatting** (`src/discordUI/embedBuilder.js`): render per-roll hit counts for all
  modes, including combined/multi-group embeds.
- **Tests** (`tests/`): add coverage for validation bounds, per-die hit counting,
  modifier independence, and mixed-dice hit counting; assert `t` behavior is unchanged.
