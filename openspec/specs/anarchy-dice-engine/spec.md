## ADDED Requirements

### Requirement: Roll d6 dice pools
The system SHALL roll pools of d6 dice, separated into risk dice and normal dice. Each die produces a value from 1 to 6 using uniform random distribution. The `rollDie(6)` function from `regularDice.js` SHALL be reused for individual die rolls.

#### Scenario: Roll a mixed pool of risk and normal dice
- **WHEN** the engine receives a request for 5 risk dice and 3 normal dice
- **THEN** it SHALL roll 8 d6 dice total, tagging each result with its type (risk or normal)

#### Scenario: Roll only risk dice
- **WHEN** the engine receives a request for 4 risk dice and 0 normal dice
- **THEN** it SHALL roll 4 d6 dice, all tagged as risk

#### Scenario: Roll only normal dice
- **WHEN** the engine receives a request for 0 risk dice and 3 normal dice
- **THEN** it SHALL roll 3 d6 dice, all tagged as normal

### Requirement: Count successes by difficulty mode
The system SHALL count successes based on the difficulty mode, applying different thresholds:
- **Advantage (a)**: threshold 4+ (values 4, 5, 6 are successes)
- **Normal (n)**: threshold 5+ (values 5, 6 are successes) -- this is the default
- **Disadvantage (d)**: threshold 6+ (only value 6 is a success)

Risk dice that meet the threshold contribute **2 successes** each. Normal dice that meet the threshold contribute **1 success** each.

#### Scenario: Normal difficulty with mixed pool
- **WHEN** 5 dice are rolled with results risk:[3, 3, 4, 5, 6] and normal:[2, 5] at normal difficulty
- **THEN** risk dice 5 and 6 each contribute 2 successes (4 total from risk), normal die 5 contributes 1 success, for a total of 5 successes

#### Scenario: Advantage difficulty lowers threshold
- **WHEN** 5 dice are rolled with results risk:[3, 3, 4, 5, 6] at advantage difficulty
- **THEN** risk dice 4, 5, and 6 each contribute 2 successes, for a total of 6 successes

#### Scenario: Disadvantage difficulty raises threshold
- **WHEN** 5 dice are rolled with results risk:[3, 3, 4, 5, 6] at disadvantage difficulty
- **THEN** only risk die 6 contributes 2 successes, for a total of 2 successes

### Requirement: Detect fumble level from risk dice
The system SHALL count "1" results on risk dice only (normal dice "1" results are ignored for fumble purposes) and determine the fumble severity:
- **0 ones**: no fumble
- **1 one**: minor complication
- **2 ones**: critical complication
- **3+ ones**: disaster (automatic failure)

#### Scenario: No ones on risk dice
- **WHEN** risk dice results are [3, 4, 5, 6]
- **THEN** the raw fumble count is 0 and fumble level is "none"

#### Scenario: One risk die shows 1
- **WHEN** risk dice results are [1, 4, 5, 6]
- **THEN** the raw fumble count is 1 and fumble level is "minor complication"

#### Scenario: Two risk dice show 1
- **WHEN** risk dice results are [1, 1, 5, 6]
- **THEN** the raw fumble count is 2 and fumble level is "critical complication"

#### Scenario: Three or more risk dice show 1
- **WHEN** risk dice results are [1, 1, 1, 6]
- **THEN** the raw fumble count is 3 and fumble level is "disaster"

#### Scenario: Normal dice ones are ignored
- **WHEN** risk dice results are [4, 5] and normal dice results are [1, 1, 1]
- **THEN** the raw fumble count is 0 (the three 1s on normal dice do not count)

### Requirement: Apply risk reduction to mitigate fumbles
The system SHALL subtract the risk reduction (RR) value from the raw fumble count (number of 1s on risk dice), with a floor of 0. The resulting mitigated count determines the final fumble level.

#### Scenario: RR fully cancels fumble
- **WHEN** risk dice show 2 ones and the player has rr2
- **THEN** mitigated fumble count is 0 (2 - 2 = 0), fumble level is "none"

#### Scenario: RR partially mitigates fumble
- **WHEN** risk dice show 3 ones and the player has rr1
- **THEN** mitigated fumble count is 2 (3 - 1 = 2), fumble level is "critical complication"

#### Scenario: RR exceeds fumble count (floor at 0)
- **WHEN** risk dice show 1 one and the player has rr3
- **THEN** mitigated fumble count is 0 (max(1 - 3, 0) = 0), fumble level is "none"

#### Scenario: No RR asset
- **WHEN** risk dice show 2 ones and the player has no RR (rr0 or unspecified)
- **THEN** mitigated fumble count is 2, fumble level is "critical complication"

### Requirement: Disaster causes automatic failure
When the final (post-RR) fumble level is "disaster" (3+ mitigated ones), the roll SHALL be an automatic failure regardless of how many dice met the success threshold. The success count SHALL be reported as 0.

#### Scenario: Disaster overrides successes
- **WHEN** risk dice results are [1, 1, 1, 6, 6] with no RR at normal difficulty
- **THEN** even though dice 6 and 6 would contribute 4 successes, the result is disaster with 0 successes (automatic failure)

#### Scenario: Non-disaster fumble does not cancel successes
- **WHEN** risk dice results are [1, 5, 6] with no RR at normal difficulty
- **THEN** fumble level is "minor complication" AND successes are still counted (5 and 6 contribute 2 each = 4 successes)

### Requirement: Return structured roll result
The engine function SHALL return a structured result object containing:
- `riskDice`: array of individual risk die values
- `normalDice`: array of individual normal die values
- `difficulty`: the difficulty mode used ("advantage", "normal", "disadvantage")
- `threshold`: the numeric threshold (4, 5, or 6)
- `rawFumbleCount`: number of 1s on risk dice before RR
- `riskReduction`: the RR value applied
- `mitigatedFumbleCount`: fumble count after RR (floor 0)
- `fumbleLevel`: "none" | "minor" | "critical" | "disaster"
- `isDisaster`: boolean
- `successes`: total success count (0 if disaster)
- `riskSuccessCount`: number of risk dice that met threshold
- `normalSuccessCount`: number of normal dice that met threshold

#### Scenario: Complete result for a mixed roll
- **WHEN** rolling 3r 2d + rr1 n with risk results [1, 5, 6] and normal results [4, 6]
- **THEN** the result object SHALL contain riskDice:[1,5,6], normalDice:[4,6], difficulty:"normal", threshold:5, rawFumbleCount:1, riskReduction:1, mitigatedFumbleCount:0, fumbleLevel:"none", isDisaster:false, successes:5 (risk:2*2 + normal:1*1 = 5), riskSuccessCount:2, normalSuccessCount:1
