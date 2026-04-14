## 1. Grammar: Add Anarchy rules to R2.g4

- [x] 1.1 Add `anarchyRoll` rule to `src/R2.g4` BEFORE the genericRoll rule to ensure priority. The rule SHALL match: `[Nx] [X]r [Y]d [+/-rrN] [a/d/n]`.
- [x] 1.2 Add sub-rules for each component: `anRiskDice`, `anNormalDice`, `anRiskReduction`, `anDifficulty`.
- [x] 1.3 Regenerate the ANTLR4 parser files (`mvn generate-sources` or ANTLR4 tool).
- [x] 1.4 Test that grammar accepts: `5r 3d`, `3x 5r 3d + rr2 a`, `3x5d3r+rr2a`, `rr1`, `a`, `d`, `n`.

## 2. Evaluator: Add Anarchy visitor to r2Evaluator.js

- [x] 2.1 Add `visitAnarchyRoll(ctx)` method to `src/r2Evaluator.js`.
- [x] 2.2 Extract: multiplier (default 1), riskCount, normalCount, riskReduction (default 0), difficulty (default "normal").
- [x] 2.3 Call `rollAnarchyPool(config)` with the parsed values.
- [x] 2.4 Return the result in the format expected by `createAnarchyEmbed`.
- [x] 2.5 Ensure error handling (invalid syntax, out-of-range values) throws descriptive errors.

## 3. Command handler: Route /an through ANTLR4

- [x] 3.1 Modify `cmd_an` in `src/commands/diceCommands.js` to use `evaluateExpression` instead of `parseAnarchyInput`.
- [x] 3.2 Test that `/an dice:5r 3d + rr2` still works (backward compatible).
- [x] 3.3 Verify the result flows through `createAnarchyEmbed` correctly.
- [x] 3.4 If ANTLR4 approach doesn't work, document fallback to custom parser (keep existing `parseAnarchyInput` as fallback).

## 4. Multiplier via ANTLR4 RollTimesStmt

- [x] 4.1 Verify that `3x 5r 3d` is handled by ANTLR4's existing `RollTimesStmt` rule automatically.
- [x] 4.2 If not, add logic in `cmd_an` to extract and handle multiplier before calling evaluator.
- [x] 4.3 Validate multiplier range: 1-10.

## 5. Display: Combined by default, split on flag

- [x] 5.1 Parse `/split` or `/s` flag from the input (same parsing as `cmd_roll`).
- [x] 5.2 When no split flag: send single `interaction.reply({ embeds: [embed1, embed2, ...] })` with all rolls.
- [x] 5.3 When split flag: use followUp pattern with delays between messages.
- [x] 5.4 Test both modes work correctly.

## 6. Help text update

- [x] 6.1 Update the Anarchy section in `cmd_roll_help()` to show the updated syntax and multiplier example.

## 7. Tests

- [x] 7.1 Add grammar tests: verify `anarchyRoll` rule accepts the expected inputs.
- [x] 7.2 Add parser/visitor tests: verify parsed values are correct.
- [x] 7.3 Add integration test: verify multiplier produces multiple independent results.
- [x] 7.4 Verify existing Anarchy tests still pass.
- [x] 7.5 Run full test suite (`node tests/run-all-tests.js`).