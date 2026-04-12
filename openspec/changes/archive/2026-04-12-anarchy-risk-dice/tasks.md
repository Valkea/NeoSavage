## 1. Anarchy Dice Engine

- [x] 1.1 Create `src/dice/anarchyDice.js` with the `parseAnarchyInput(input)` function that parses the command syntax (`Xr Yd +/- rrN a/d/n`) into a structured config object. Handle token order flexibility, defaults (normal difficulty, rr0), and validation (at least 1 die, max 30 total, valid tokens).
- [x] 1.2 Implement `rollAnarchyPool(config)` function in `anarchyDice.js` that rolls the risk and normal dice pools using `rollDie(6)` from `regularDice.js`, counts successes per difficulty threshold (4+/5+/6+) with risk dice contributing 2 successes each, detects fumble level from risk dice 1s, applies risk reduction, and returns the structured result object.
- [x] 1.3 Write tests for `parseAnarchyInput`: valid full syntax, partial inputs (only risk, only normal), all token orders, default values, error cases (no dice, invalid tokens, pool too large).
- [x] 1.4 Write tests for `rollAnarchyPool`: success counting per difficulty mode, fumble detection and severity levels, RR mitigation (full cancel, partial, excess), disaster auto-fail overriding successes, normal dice 1s not counting for fumble.

## 2. Discord Embed Formatting

- [x] 2.1 Add `createAnarchyEmbed(result)` function in `src/discordUI/embedBuilder.js` that formats the Anarchy roll result as a Discord embed: title with difficulty, risk dice field (bold successes, warning on 1s), normal dice field, fumble assessment field (only if 1s on risk dice), result field, and color coding (red=disaster, orange=fumble, green=clean success, blue=zero successes).
- [x] 2.2 Export `createAnarchyEmbed` from `embedBuilder.js`.

## 3. Command Handler

- [x] 3.1 Add `cmd_an(interaction)` async handler function in `src/commands/diceCommands.js` that extracts the `dice` string option, calls `parseAnarchyInput`, handles parse errors with `createErrorEmbed`, calls `rollAnarchyPool`, and replies with the formatted embed from `createAnarchyEmbed`.
- [x] 3.2 Export `cmd_an` from `diceCommands.js`.

## 4. Command Registration & Dispatch

- [x] 4.1 Add the `/an` slash command definition in `src/index.js` using `SlashCommandBuilder` with name `an`, description, and a required string option `dice`.
- [x] 4.2 Import `cmd_an` in `src/index.js` and add dispatch in the `InteractionCreate` handler for `commandName === 'an'`.

## 5. Help Command

- [x] 5.1 Add an Anarchy dice section to the `/help` embed in `cmd_roll_help()` in `src/commands/diceCommands.js`, with syntax explanation, difficulty modes, risk reduction, and usage examples.

## 6. Verification

- [x] 6.1 Run all existing tests to confirm no regressions.
- [x] 6.2 Run new Anarchy tests to confirm all pass.
