## MODIFIED Requirements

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

The `parseAnarchyInput` function SHALL additionally return a `multiplier` field (integer, default 1) in the parsed config object. The `rollAnarchyPool` function itself does NOT use the multiplier -- it remains a single-pool-roll function. The multiplier is consumed by the command handler.

#### Scenario: Complete result for a mixed roll
- **WHEN** rolling 3r 2d + rr1 n with risk results [1, 5, 6] and normal results [4, 6]
- **THEN** the result object SHALL contain riskDice:[1,5,6], normalDice:[4,6], difficulty:"normal", threshold:5, rawFumbleCount:1, riskReduction:1, mitigatedFumbleCount:0, fumbleLevel:"none", isDisaster:false, successes:5 (risk:2*2 + normal:1*1 = 5), riskSuccessCount:2, normalSuccessCount:1

#### Scenario: Parsed config includes multiplier
- **WHEN** parsing `3x 4r 2d a`
- **THEN** the config object SHALL contain multiplier:3, riskCount:4, normalCount:2, difficulty:"advantage", threshold:4
