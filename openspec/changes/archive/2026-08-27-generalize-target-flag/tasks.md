## 1. Shared hit helpers

- [x] 1.1 Add `countHits(dice, target, dieValue)` in `src/r2Evaluator.js` returning `null` when `target` is invalid (`target < 2` or `target > dieValue`) and otherwise the count of dice with raw result `>= target`
- [x] 1.2 Add a shared "hits line" formatter helper in `src/discordUI/embedBuilder.js` used by all mode formatters

## 2. Grammar & parser

- [x] 2.1 Add a hits sub-rule (e.g. `('h'|'H') term`) in `src/R2.g4`
- [x] 2.2 Attach the hits step (optional) to the roll rules that should support it (generic, Fudge, WEG D6, savage worlds family) and ensure it composes with `!`, keep, `t`/`r`, and modifiers
- [x] 2.3 Regenerate ANTLR artifacts under `src/parser/` using the project's generation step (`npm run generate-parser`)
- [x] 2.4 Run parser tests to confirm no unrelated rule changes and that `t`/`h` are cleanly distinguished

## 3. Normalization

- [x] 3.1 Extend `normalizeExpression` in `src/commands/diceCommands.js` to extract `h<N>` and re-emit it in canonical order alongside `t`/`r`/modifiers, for every supported mode
- [x] 3.2 Update `parseRollModifiers` to surface `h<N>` metadata
- [x] 3.3 Add tests asserting existing `t`/SW/generic strings normalize unchanged and that `h` orders deterministically (e.g. `5d6t4h5+2`)

## 4. Evaluator wiring per mode

- [x] 4.1 Apply `countHits` in `visitGenericRollExpr` (and `applyGenericSuffix`) and attach hit data to `GenericRollResult`; count from raw die results, not the modified total
- [x] 4.2 Apply to `visitFudgeRollExpr` (activation naturally fails validation for Fudge faces)
- [x] 4.3 Apply to `visitWegD6RollExpr`
- [x] 4.4 Apply to the Savage Worlds visitors (per die) without disturbing the existing `t`/raise logic
- [x] 4.5 Ensure the numeric modifier still applies once to the total only (no change to `visitInfixExpr2` total math)
- [x] 4.6 Validate each die group against its own `dieValue` for mixed/multiple die-type rolls

## 5. Rendering

- [x] 5.1 Render the hit count in `formatGenericRoll` when hit data is present
- [x] 5.2 Render hit counts in the other affected per-mode formatters (incl. Savage Wild embed)
- [x] 5.3 Render per-group hit counts in `createCombinedRollEmbed` for multi-group commands
- [x] 5.4 Confirm no hits line is shown when the flag is inactive/invalid, and `t` output is unchanged

## 6. Tests & verification

- [x] 6.1 Add tests for validation bounds (`h1`, `h<max+1>`, boundary `h2`/`h<max>`)
- [x] 6.2 Add tests for hit counting on single-type pools (e.g. `5d6h4`)
- [x] 6.3 Add a test that `5d6+5h4` counts raw dice and applies `+5` to the total only
- [x] 6.4 Add tests for mixed die-type rolls (e.g. `2d6h4 / 3d8h5`, including one invalid group)
- [x] 6.5 Add regression tests confirming `2d6t4` and Savage Worlds `s8t4r4` output are unchanged
- [x] 6.6 Run the full test suite and manually verify a representative Discord embed
