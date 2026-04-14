## ADDED Requirements

### Requirement: Implement Anarchy grammar rules in ANTLR4
The system SHALL add new grammar rules to `R2.g4` for parsing Anarchy dice syntax. The rules MUST be placed before the generic roll rules to ensure they match first.

**Grammar rules to add:**
```antlr
anarchyRoll
    :   (multiplier=term)? ('x'|'X')? riskDice=anRiskDice normalDice=anNormalDice? riskReduction=anRiskReduction? difficulty=anDifficulty?
    |   (multiplier=term)? ('x'|'X')? riskDice=anRiskDice normalDice=anNormalDice? riskReduction=anRiskReduction? difficulty=anDifficulty?
    ;

anRiskDice: term;
anNormalDice: term;
anRiskReduction: term;
anDifficulty: 'a' | 'd' | 'n';
```

#### Scenario: Grammar accepts Anarchy syntax
- **WHEN** ANTLR4 parses `5r 3d + rr2 a`
- **THEN** the parser matches the `anarchyRoll` rule

#### Scenario: Grammar accepts Anarchy syntax with multiplier
- **WHEN** ANTLR4 parses `3x 5r 3d + rr2 a`
- **THEN** the parser matches the `anarchyRoll` rule with multiplier:3

#### Scenario: Grammar accepts spaceless Anarchy input
- **WHEN** ANTLR4 parses `3x5d3r+rr2a`
- **THEN** the parser matches the `anarchyRoll` rule

### Requirement: Implement Anarchy visitor in r2Evaluator
The system SHALL add a `visitAnarchyRoll` method to the `r2Evaluator.js` that:
1. Extracts multiplier, risk dice count, normal dice count, risk reduction, and difficulty from the parse context
2. Calls `rollAnarchyPool(config)` with the parsed values
3. Returns the result in the format expected by `createAnarchyEmbed`

#### Scenario: Visitor returns Anarchy result
- **WHEN** user rolls `5r 3d + rr2 a`
- **THEN** the visitor returns an Anarchy-formatted result object with riskDice, normalDice, successes, etc.

### Requirement: Route /an through ANTLR4 parser
The command handler in `cmd_an` SHALL call the ANTLR4-based `evaluateExpression` function instead of the custom `parseAnarchyInput` function. The parsed result flows through the existing evaluator pipeline.

#### Scenario: /an uses ANTLR4 parser
- **WHEN** user executes `/an dice:5r 3d + rr2`
- **THEN** the input is parsed via ANTLR4 and evaluated via the visitor

### Requirement: Parse multiplier prefix from Anarchy input
The parser SHALL recognize an optional `Nx` or `NX` pattern (where N is a positive integer) in the input string. When present, the parsed config SHALL include a `multiplier` field set to N. When absent, `multiplier` SHALL default to 1. The multiplier pattern is order-insensitive and whitespace between tokens is optional -- the letters and symbols serve as unambiguous separators.

#### Scenario: Multiplier with full syntax (spaced)
- **WHEN** user inputs `3x 5r 3d + rr2 a`
- **THEN** parser returns multiplier:3, riskCount:5, normalCount:3, riskReduction:2, difficulty:"advantage"

#### Scenario: Multiplier at end of input
- **WHEN** user inputs `5d 3r 2x`
- **THEN** parser returns multiplier:2, riskCount:3, normalCount:5, riskReduction:0, difficulty:"normal"

#### Scenario: No multiplier defaults to 1
- **WHEN** user inputs `5r 3d`
- **THEN** parser returns multiplier:1

#### Scenario: Multiplier of 1 is valid
- **WHEN** user inputs `1x 5r 3d`
- **THEN** parser returns multiplier:1, riskCount:5, normalCount:3

#### Scenario: Fully spaceless input with multiplier
- **WHEN** user inputs `3x5d3r`
- **THEN** parser returns multiplier:3, riskCount:3, normalCount:5, riskReduction:0, difficulty:"normal"

#### Scenario: Spaceless input with all tokens
- **WHEN** user inputs `2x4r3d+rr1a`
- **THEN** parser returns multiplier:2, riskCount:4, normalCount:3, riskReduction:1, difficulty:"advantage"

#### Scenario: Partially spaced input
- **WHEN** user inputs `3x 5d3r rr2`
- **THEN** parser returns multiplier:3, riskCount:3, normalCount:5, riskReduction:2, difficulty:"normal"

#### Scenario: Spaceless input without multiplier
- **WHEN** user inputs `5d3r`
- **THEN** parser returns multiplier:1, riskCount:3, normalCount:5

### Requirement: Validate multiplier range
The multiplier value SHALL be between 1 and 10 inclusive. Values outside this range SHALL produce a validation error.

#### Scenario: Multiplier at maximum
- **WHEN** user inputs `10x 3r 2d`
- **THEN** parser returns multiplier:10 and proceeds normally

#### Scenario: Multiplier exceeds maximum
- **WHEN** user inputs `11x 3r 2d`
- **THEN** parser SHALL return an error indicating maximum multiplier is 10

#### Scenario: Multiplier of zero
- **WHEN** user inputs `0x 3r 2d`
- **THEN** parser SHALL return an error indicating multiplier must be at least 1

#### Scenario: Duplicate multiplier token
- **WHEN** user inputs `3x 2x 5r`
- **THEN** parser SHALL return an error indicating duplicate multiplier token

### Requirement: Execute repeated Anarchy rolls via ANTLR4
When the ANTLR4 grammar matches a multiplier (e.g., `3x 5d 3r`), the existing `RollTimesStmt` rule SHALL be used to repeat the Anarchy roll N times, producing N independent result objects. Each roll SHALL be a fully independent random event.

#### Scenario: Three repetitions produce three independent results
- **WHEN** evaluator processes `3x 5r 3d` via ANTLR4
- **THEN** the evaluator produces exactly 3 result objects

#### Scenario: Single roll when multiplier is 1
- **WHEN** multiplier is 1
- **THEN** the evaluator produces exactly 1 result object (backward compatible)

### Requirement: Display multiple Anarchy results 
When multiplier > 1, combine all rolls into a single Discord message by default (multiple embeds in one reply). When the user adds `/split` or `/s` flag, split across separate messages.

#### Scenario: Multiple rolls combined in one message
- **WHEN** multiplier is 3 and no split flag
- **THEN** the interaction produces 1 message with 3 embeds (standard Anarchy rolls)

#### Scenario: Multiple rolls split on flag
- **WHEN** multiplier is 3 with `/split` flag (e.g., `3x 5d 3r /split`)
- **THEN** the interaction produces 3 separate messages (reply + 2 followUps)

#### Scenario: Single roll display unchanged
- **WHEN** multiplier is 1
- **THEN** a single embed is sent via `interaction.reply()` with the standard Anarchy roll format
