## Why

GMs running encounters with multiple mobs need to roll the same Anarchy dice pool many times. Currently they must issue the `/an` command repeatedly for each mob, which is slow and clutters the chat. The normal dice system already supports a `Nx` multiplier prefix (e.g., `3x2d6`), but the Anarchy module has no equivalent. Adding a multiplier to `/an` lets a GM type `3x 5d 3r` once and get three separate roll results in a single reply.

## What Changes

- Add support for an optional `Nx` (or `N x`) prefix in the `/an` command parser, where N is a positive integer (1-10).
- When a multiplier is present, the Anarchy dice engine rolls the same pool N times, producing N independent results.
- The Discord embed formatter displays each roll result as a numbered iteration within a single embed (or multiple embeds if space requires), with an optional summary line.
- The existing single-roll behavior remains unchanged when no multiplier is specified.

## Capabilities

### New Capabilities
- `anarchy-multiplier`: Support for the `Nx` repeat prefix in Anarchy dice commands, covering parsing, engine execution of repeated rolls, and multi-roll embed formatting.

### Modified Capabilities
- `anarchy-command`: The parsing requirement expands to recognize the `Nx` prefix token. The embed formatting requirement expands to handle multiple roll results in a single response.
- `anarchy-dice-engine`: The engine gains a wrapper that invokes the existing `rollAnarchyPool` function N times and returns an array of results.

## Impact

- **Code**: `src/dice/anarchyDice.js` (parser + new repeat wrapper), `src/discordUI/embedBuilder.js` (multi-roll Anarchy embed), `src/commands/diceCommands.js` (pass multiplier through the command handler).
- **Tests**: `tests/anarchy-dice.test.js` gains new test cases for multiplier parsing and multi-roll output.
- **APIs**: No external API changes. The Discord slash command option string simply accepts the new prefix -- no new slash command options needed.
- **Dependencies**: None. Uses existing `rollAnarchyPool` and `rollDie` functions.
