## ADDED Requirements

### Requirement: Parse Anarchy dice command syntax
The system SHALL parse the `/an` command's string input following the syntax: `[X]r [Y]d [+/- rrN] [a/d/n]`. All parts are optional except that at least one of `Xr` or `Yd` MUST be present. Parsing rules:
- `Xr`: X risk dice (integer >= 0)
- `Yd`: Y normal dice (integer >= 0)
- `+ rrN` or `- rrN`: risk reduction level (N = 1, 2, or 3). The `+` prefix is standard; `-` is also accepted. If absent, RR is 0.
- `a`, `d`, or `n`: difficulty mode (advantage, disadvantage, normal). If absent, defaults to `n` (normal).
- Tokens are whitespace-separated and order-insensitive (e.g., `a 5r 3d + rr2` is valid).

#### Scenario: Full syntax with all parts
- **WHEN** user inputs `5r 3d + rr2 a`
- **THEN** parser returns riskCount:5, normalCount:3, riskReduction:2, difficulty:"advantage"

#### Scenario: Minimal syntax with only risk dice
- **WHEN** user inputs `3r`
- **THEN** parser returns riskCount:3, normalCount:0, riskReduction:0, difficulty:"normal"

#### Scenario: Only normal dice
- **WHEN** user inputs `4d`
- **THEN** parser returns riskCount:0, normalCount:4, riskReduction:0, difficulty:"normal"

#### Scenario: Default difficulty when omitted
- **WHEN** user inputs `5r 3d`
- **THEN** difficulty defaults to "normal"

#### Scenario: RR without sign prefix
- **WHEN** user inputs `5r rr2`
- **THEN** parser returns riskReduction:2 (the `+` sign is optional)

#### Scenario: Tokens in any order
- **WHEN** user inputs `a rr1 3d 2r`
- **THEN** parser returns riskCount:2, normalCount:3, riskReduction:1, difficulty:"advantage"

#### Scenario: Invalid input with no dice
- **WHEN** user inputs `a rr2` (no dice specified)
- **THEN** parser SHALL return an error indicating at least one dice pool is required

#### Scenario: Invalid token
- **WHEN** user inputs `5r 3d xyz`
- **THEN** parser SHALL return an error indicating unrecognized token "xyz"

### Requirement: Register /an slash command
The system SHALL register a new `/an` slash command with Discord, with a single required string option named `dice` and description "Anarchy dice expression (e.g., 5r 3d + rr2 a)". The command SHALL be registered alongside existing commands in `src/index.js`.

#### Scenario: Command is available in Discord
- **WHEN** the bot starts and registers commands for a guild
- **THEN** the `/an` command SHALL appear in the guild's slash command list

### Requirement: Handle /an command execution
The command handler SHALL parse the input string, invoke the Anarchy dice engine, and reply with a Discord embed showing the results. On parse error, it SHALL reply with an ephemeral error embed using the existing `createErrorEmbed` pattern.

#### Scenario: Successful roll
- **WHEN** user executes `/an dice:5r 3d + rr2`
- **THEN** the bot replies with a formatted embed showing the roll results

#### Scenario: Parse error
- **WHEN** user executes `/an dice:hello world`
- **THEN** the bot replies with an ephemeral error embed explaining the syntax

### Requirement: Format Anarchy roll result as Discord embed
The system SHALL create a Discord embed displaying the Anarchy roll result with the following structure:

1. **Title**: "Anarchy Roll" with the difficulty mode indicated
2. **Input echo**: The original command input
3. **Risk Dice field**: Each risk die value displayed, with successes highlighted (bold) and 1s marked with a warning indicator. Show contribution: "X hits -> Y successes"
4. **Normal Dice field** (if any normal dice): Each normal die value displayed, with successes highlighted. Show contribution: "X hits -> Y successes"
5. **Fumble Assessment field** (only shown if risk dice produced any 1s): Raw 1-count, RR applied, final fumble level with label (minor complication / critical complication / disaster)
6. **Result field**: 
   - If disaster: "DISASTER -- Automatic Failure" in prominent formatting
   - If fumble (minor/critical) with successes: fumble label + success count
   - If no fumble: total success count with difficulty label
7. **Color**: Red for disaster, orange for fumble (minor/critical), green for clean success, blue for zero successes with no fumble

#### Scenario: Clean success display
- **WHEN** result has no fumble and 5 successes at normal difficulty
- **THEN** embed shows green color, result field shows "5 successes (Normal 5+)"

#### Scenario: Disaster display
- **WHEN** result is a disaster
- **THEN** embed shows red color, result field prominently shows "DISASTER -- Automatic Failure"

#### Scenario: Fumble with successes display
- **WHEN** result has minor complication and 3 successes
- **THEN** embed shows orange color, fumble assessment field shows the complication, result field shows both the complication label and the 3 successes

#### Scenario: No risk dice means no fumble section
- **WHEN** rolling only normal dice (0 risk dice)
- **THEN** the fumble assessment field is not shown in the embed

### Requirement: Validate dice pool size
The system SHALL enforce a maximum total pool size of 30 dice (risk + normal combined) and a minimum of 1 die total. Individual pool sizes (risk or normal) SHALL be non-negative integers.

#### Scenario: Pool within limits
- **WHEN** user inputs `15r 15d`
- **THEN** the roll proceeds normally (30 total, within limit)

#### Scenario: Pool exceeds maximum
- **WHEN** user inputs `20r 15d`
- **THEN** parser returns an error indicating maximum pool size of 30 exceeded

#### Scenario: Zero total dice
- **WHEN** user inputs `0r 0d`
- **THEN** parser returns an error indicating at least 1 die is required

### Requirement: Update /help command with Anarchy section
The `/help` command embed in `cmd_roll_help()` SHALL include a new field documenting the `/an` command syntax and usage examples. The section SHALL appear alongside the existing dice system sections and cover:
- Basic syntax explanation: `/an dice:[X]r [Y]d [+/- rrN] [a/d/n]`
- Risk dice vs normal dice distinction
- Difficulty modes (advantage 4+, normal 5+, disadvantage 6+)
- Risk reduction (rr1, rr2, rr3)
- Concrete usage examples

#### Scenario: Help shows Anarchy section
- **WHEN** user executes `/help`
- **THEN** the embed includes a field for Anarchy dice rolling with syntax and examples

#### Scenario: Anarchy examples cover key use cases
- **WHEN** user reads the Anarchy help section
- **THEN** they see examples for: risk + normal dice, risk reduction, difficulty modes, and risk-only rolls

### Requirement: Export command handler from diceCommands
The `cmd_an` handler function SHALL be exported from `src/commands/diceCommands.js` and imported in `src/index.js` for dispatch, following the same pattern as existing commands (`cmd_roll`, `cmd_wild`, etc.).

#### Scenario: Handler integration
- **WHEN** the `/an` command is received by the interaction handler
- **THEN** `src/index.js` dispatches to `cmd_an(interaction)` from `diceCommands.js`
