## MODIFIED Requirements

### Requirement: Parse Anarchy dice command syntax via ANTLR4
The system SHALL parse the `/an` command's string input via ANTLR4 grammar rules in `R2.g4`. The ANTLR4 parser handles whitespace automatically. Parsing rules:
- `Nx` or `NX`: repeat multiplier (integer 1-10). If absent, defaults to 1.
- `Xr`: X risk dice (integer >= 0)
- `Yd`: Y normal dice (integer >= 0)
- `+rrN` or `-rrN` or `rrN`: risk reduction level (N = 1, 2, or 3). The `+` prefix is standard; `-` is also accepted; both are optional. If absent, RR is 0.
- `a`, `d`, or `n`: difficulty mode (advantage, disadvantage, normal). If absent, defaults to `n` (normal).
- Whitespace between tokens is optional.

#### Scenario: Full syntax with multiplier (spaced)
- **WHEN** user inputs `3x 5r 3d + rr2 a`
- **THEN** ANTLR4 parses via `anarchyRoll` rule, visitor produces multiplier:3, riskCount:5, normalCount:3, riskReduction:2, difficulty:"advantage"

#### Scenario: Full syntax without multiplier (backward compatible)
- **WHEN** user inputs `5r 3d + rr2 a`
- **THEN** ANTLR4 parses via `anarchyRoll` rule, visitor produces multiplier:1, riskCount:5, normalCount:3, riskReduction:2, difficulty:"advantage"

#### Scenario: Fully spaceless input
- **WHEN** user inputs `3x5d3r+rr2a`
- **THEN** ANTLR4 parses via `anarchyRoll` rule

#### Scenario: Spaceless input without multiplier
- **WHEN** user inputs `5r3d`
- **THEN** ANTLR4 parses via `anarchyRoll` rule

#### Scenario: Minimal syntax with only risk dice
- **WHEN** user inputs `3r`
- **THEN** ANTLR4 parses via `anarchyRoll` rule

#### Scenario: Only normal dice
- **WHEN** user inputs `4d`
- **THEN** ANTLR4 parses via `anarchyRoll` rule

#### Scenario: Default difficulty when omitted
- **WHEN** user inputs `3x5r3d`
- **THEN** difficulty defaults to "normal", multiplier is 3

#### Scenario: Invalid input (unparseable)
- **WHEN** user inputs `hello world`
- **THEN** ANTLR4 returns a parse error

### Requirement: Validate dice pool size
The system SHALL enforce a maximum total pool size of 20 dice (risk + normal combined) and a minimum of 1 die total. Validation SHALL happen in the visitor after parsing, returning an error if invalid.

#### Scenario: Pool within limits
- **WHEN** user inputs `10r 10d`
- **THEN** the roll proceeds normally (20 total, within limit)

#### Scenario: Pool exceeds maximum
- **WHEN** user inputs `10r 15d`
- **THEN** visitor returns an error indicating maximum pool size of 30 exceeded

#### Scenario: Zero total dice
- **WHEN** user inputs `0r 0d`
- **THEN** visitor returns an error indicating at least 1 die is required

#### Scenario: Large multiplier with valid pool
- **WHEN** user inputs `10x 5r 5d`
- **THEN** the roll proceeds (10 repetitions of 10 dice each, pool size is 10 which is within limits)

### Requirement: Handle /an command execution via ANTLR4
The command handler SHALL pass the input string to the existing `evaluateExpression` function (same pipeline as `/roll`), which uses ANTLR4 for parsing and the evaluator for result computation. The result flows through the existing embed pipeline. On parse error, it SHALL reply with an ephemeral error embed.

When multiplier > 1, combine all rolls into a single message by default. Add `/split` or `/s` flag support for separate messages (consistent with `/roll` pattern).

#### Scenario: Successful single roll
- **WHEN** user executes `/an dice:5r 3d + rr2`
- **THEN** the bot replies with a single formatted embed showing the roll results

#### Scenario: Successful multiplied roll (combined)
- **WHEN** user executes `/an dice:3x 5r 3d + rr2`
- **THEN** the bot replies with 1 message containing 3 Anarchy roll embeds

#### Scenario: Successful multiplied roll (split on flag)
- **WHEN** user executes `/an dice:3x 5r 3d + rr2 /split`
- **THEN** the bot sends 3 separate messages (reply + 2 followUps)

#### Scenario: Parse error
- **WHEN** user executes `/an dice:hello world`
- **THEN** the bot replies with an ephemeral error embed explaining the syntax

### Requirement: Format Anarchy roll result as Discord embed
The system SHALL create a Discord embed displaying the Anarchy roll result using the existing `createAnarchyEmbed` function unchanged. No modifications to the embed format are needed for the multiplier feature -- each roll produces a standard Anarchy embed.

1. **Title**: "Anarchy Roll" with the difficulty mode indicated (e.g., "Anarchy Roll (Normal 5+)")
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

#### Scenario: Multiplied roll uses same format
- **WHEN** displaying any roll from a multiplied command (e.g., `3x5d3r`)
- **THEN** each embed uses the standard Anarchy roll format with no iteration numbering

### Requirement: Update /help command with Anarchy section
The `/help` command embed in `cmd_roll_help()` SHALL include documentation for the `/an` command syntax covering the multiplier prefix. The help text SHALL show the updated syntax: `/an dice:[Nx] [X]r [Y]d [+/- rrN] [a/d/n]` and include an example of multiplied rolls.

#### Scenario: Help shows multiplier in Anarchy syntax
- **WHEN** user executes `/help`
- **THEN** the Anarchy help section shows the `Nx` prefix in the syntax and includes an example like `3x 5d 3r` for rolling a pool 3 times
