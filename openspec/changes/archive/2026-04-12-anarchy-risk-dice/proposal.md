## Why

The bot currently supports Savage Worlds dice mechanics but has no support for the **Anarchy** RPG system. Anarchy uses a d6-based pool system with a unique risk/reward mechanic (risk dice that grant double successes but can trigger fumbles). Adding this as a new `/an` slash command expands the bot to serve Anarchy players with a single, expressive command syntax.

## What Changes

- **New `/an` slash command** for Anarchy risk dice rolls with syntax: `/an [X]r [Y]d [+/- rrN] [a/d/n]`
- **Risk dice pool**: Roll d6s that score 2 successes per die meeting threshold, but "1" results trigger fumble complications (minor / critical / disaster)
- **Normal dice pool**: Roll d6s that score 1 success per die meeting threshold, with no fumble risk
- **Risk reduction (RR)**: Player assets that cancel risk dice "1" results (rr1, rr2, rr3)
- **Difficulty modes**: Advantage (4+), Normal (5+), Disadvantage (6+) affect the success threshold
- **Detailed output**: Shows individual die results, intermediate fumble level, RR compensation, and final outcome (fumble description OR success count)
- **Disaster auto-fail**: Three unmitigated "1"s on risk dice cause automatic failure regardless of successes

## Capabilities

### New Capabilities
- `anarchy-dice-engine`: Core dice rolling logic for Anarchy risk/normal pools, success counting by difficulty mode, fumble detection, and risk reduction application
- `anarchy-command`: Discord slash command `/an` with argument parsing, input validation, and embed-formatted result display

### Modified Capabilities

(none)

## Impact

- **New files**: Anarchy dice engine module, command handler function, embed formatting for Anarchy results
- **Modified files**: `src/index.js` (register `/an` command), `src/commands/diceCommands.js` (add handler + dispatch)
- **Dependencies**: None new -- uses existing discord.js and bot infrastructure
- **APIs**: New `/an` slash command registered with Discord
