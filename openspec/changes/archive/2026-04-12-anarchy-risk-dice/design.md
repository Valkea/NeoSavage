## Context

NeoSavage is a Discord bot (discord.js v14, ES Modules, Node.js 20) primarily serving Savage Worlds RPG mechanics. It uses slash commands registered per-guild, with all handlers in `src/commands/diceCommands.js` and dice logic split across modules in `src/dice/`. The bot has no support for the Anarchy RPG system. We need to add a `/an` command that handles Anarchy's risk dice pool mechanics without disturbing existing Savage Worlds functionality.

The existing architecture follows a clear pattern: dice logic modules in `src/dice/`, command handlers in `src/commands/diceCommands.js`, embed formatting in `src/discordUI/embedBuilder.js`, and command registration in `src/index.js`.

## Goals / Non-Goals

**Goals:**
- Implement the `/an` slash command with a single string input following the syntax: `[X]r [Y]d [+/- rrN] [a/d/n]`
- Support risk dice (2 successes per hit, fumble on 1s), normal dice (1 success per hit, no fumble), and risk reduction assets
- Produce a detailed, readable Discord embed showing: individual die results, intermediate fumble severity, RR mitigation, and final outcome
- Follow existing architectural patterns (separate engine module, embed formatting, command handler)

**Non-Goals:**
- Integrating Anarchy into the ANTLR4 R2 grammar (this is a standalone command with its own parser)
- Persistent character sheets or RR asset tracking between rolls
- Supporting other Anarchy mechanics beyond risk dice pools
- Modifying any existing Savage Worlds commands or dice logic

## Decisions

### 1. Standalone string parser instead of ANTLR4 grammar extension

The `/an` command will use a dedicated regex-based parser for its input string, not an extension of the R2.g4 grammar.

**Rationale:** The Anarchy syntax (`5r 3d + rr2 a`) is fundamentally different from the R2 grammar's dice notation. Extending R2.g4 would require regenerating the ANTLR4 parser, modifying the visitor, and risking regressions in existing Savage Worlds expressions. A focused regex parser is simpler, easier to test, and keeps Anarchy concerns isolated.

**Alternative considered:** Adding `an` as a new rule in R2.g4. Rejected due to coupling risk and complexity for a syntactically distinct command.

### 2. Single string option for the slash command

The `/an` command will take a single `dice` string option (like `/roll`) rather than separate integer/boolean options (like `/wild`).

**Rationale:** The user's desired syntax (`5r 3d + rr2 a`) is a compact expression best parsed as a single string. Splitting into separate Discord options (`risk_dice`, `normal_dice`, `risk_reduction`, `difficulty`) would work but loses the expressive single-line feel the user specified. The string approach also makes it easy to extend syntax later.

**Alternative considered:** Separate typed options for each parameter. Rejected because it diverges from the user's specified UX.

### 3. New `src/dice/anarchyDice.js` module for engine logic

All Anarchy dice mechanics (rolling, success counting, fumble detection, RR application) will live in a dedicated module, following the pattern of `savageWorldsDice.js` and `regularDice.js`.

**Rationale:** Separation of concerns. The engine module is pure logic (no Discord dependency), making it independently testable. The command handler and embed builder handle Discord-specific concerns.

### 4. Fumble evaluation order: roll -> count 1s on risk dice -> apply RR -> determine fumble level -> if disaster then auto-fail, else count successes

The processing pipeline is sequential:
1. Roll all dice (risk + normal)
2. Count "1" results on risk dice only (normal dice 1s are ignored for fumble purposes)
3. Subtract RR value from fumble 1-count (minimum 0)
4. Determine final fumble level from remaining 1-count (0 = none, 1 = minor complication, 2 = critical complication, 3+ = disaster + auto-fail)
5. If no disaster: count successes (risk dice = 2 per hit, normal dice = 1 per hit)
6. If disaster: successes are 0, automatic failure

### 5. Embed output structure

The result embed will use fields for clarity:
- **Roll details**: Show each die with its value, colored/marked by type (risk vs normal) and whether it hit the threshold
- **Fumble assessment** (only if risk dice rolled 1s): show raw 1-count, RR mitigation, final fumble level
- **Result**: Either the fumble consequence description OR the total success count with the difficulty label

## Risks / Trade-offs

- **Single string parsing fragility** -> Mitigated by thorough input validation with clear error messages for malformed syntax. Partial inputs are valid (e.g., just `5r` with no normal dice, or `3d` with no risk dice).
- **No ANTLR4 integration means `/roll` won't understand Anarchy syntax** -> Acceptable trade-off; Anarchy has its own command. Users won't expect `/roll 5r 3d`.
- **Discord slash command string option has no built-in validation** -> Parser provides validation and returns user-friendly error embeds for bad input.
