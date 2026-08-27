## ADDED Requirements

### Requirement: Universal hits flag acceptance

The system SHALL accept an `h<N>` (hits) flag on all roll modes (generic `XdY`, Fudge,
WEG D6, bounded, range, and the Savage Worlds family). The `h` flag counts individual dice
that meet or exceed the target `N`. When no `h` flag is supplied, each mode SHALL behave
exactly as it does today. The `h` flag is independent of the existing `t<N>` target flag,
which continues to compare the final roll total (Savage Worlds semantics) and is unchanged.

#### Scenario: Mode unchanged without hits flag

- **WHEN** a user rolls any mode without an `h` flag (e.g. `2d6`)
- **THEN** the result is produced and displayed exactly as before, with no hits annotation

#### Scenario: Hits flag accepted on a previously unsupported mode

- **WHEN** a user rolls a generalized mode with a valid hits flag (e.g. `4d6h4`)
- **THEN** the roll is parsed successfully and the hit-counting behavior is applied

#### Scenario: Hits and target flags are distinct

- **WHEN** a user rolls `s8t4` (Savage total target) versus `5d6h4` (per-die hits)
- **THEN** `s8t4` still computes total success/raises as today
- **AND** `5d6h4` counts the individual dice showing 4 or more as hits

### Requirement: Hits flag validation

The system SHALL treat the hits flag as active only when `2 <= N <= dieValue`, where
`dieValue` is the maximum face of the die being evaluated. When `N` is outside this range,
the system SHALL silently ignore the flag and produce the mode's normal result without any
hits annotation and without raising an error.

#### Scenario: Hits target below the minimum

- **WHEN** a user rolls `4d6h1`
- **THEN** the flag is ignored and `4d6` is displayed normally with no hits annotation

#### Scenario: Hits target exceeds the die value

- **WHEN** a user rolls `4d6h7`
- **THEN** the flag is ignored and `4d6` is displayed normally with no hits annotation

#### Scenario: Hits target at the boundaries is valid

- **WHEN** a user rolls `4d6h2` or `4d6h6`
- **THEN** the flag is active and hits are counted and displayed

#### Scenario: Die cannot reach the minimum target

- **WHEN** a user rolls a die whose faces cannot satisfy `2 <= N <= dieValue` (e.g. Fudge `4dFh2`)
- **THEN** the flag is ignored and the roll is displayed in its normal form

### Requirement: Hit counting

When the hits flag is active, the system SHALL count each die whose result is greater than
or equal to `N` as a hit, and SHALL report the total number of hits for the roll. The
per-die comparison SHALL use the individual die result and SHALL NOT include any numeric
modifier (e.g. `+5`), which continues to apply once to the roll total only.

#### Scenario: Counting hits in a single-type pool

- **WHEN** a user rolls `5d6h4` and the individual dice show 2, 4, 6, 3, 5
- **THEN** the result reports 3 hits (the dice showing 4, 6, and 5)

#### Scenario: Zero hits

- **WHEN** a user rolls `3d6h5` and the dice show 1, 2, 3
- **THEN** the result reports 0 hits

#### Scenario: Modifier does not affect per-die hit counting

- **WHEN** a user rolls `5d6+5h4`
- **THEN** hits are counted from the raw d6 results (each compared against 4)
- **AND** the `+5` is added once to the displayed roll total, not to each die

### Requirement: Hits display in the result message

When the hits flag is active, the system SHALL augment the result message to show the
number of hits for the roll, in addition to the mode's normal output.

#### Scenario: Hit count shown alongside normal output

- **WHEN** a user rolls a generalized mode with an active hits flag
- **THEN** the message includes the normal roll breakdown AND a line stating the number of hits

### Requirement: Correct handling of mixed and multiple die types

The system SHALL evaluate hits per die group against that group's own die value and MUST
report the hit count for each roll group independently, so a command mixing several die
types shows the correct per-group hit count.

#### Scenario: Mixed die-type groups each report their own hits

- **WHEN** a user rolls `2d6h4 / 3d8h5`
- **THEN** the `2d6h4` group reports hits counted against target 4 using d6 faces
- **AND** the `3d8h5` group reports hits counted against target 5 using d8 faces
- **AND** each group's hit count is displayed in its own section of the message

#### Scenario: One group's die cannot reach its target

- **WHEN** a user rolls `2d6h7 / 3d8h5`
- **THEN** the `2d6h7` group ignores its invalid flag and shows normal output
- **AND** the `3d8h5` group still counts and displays its hits

### Requirement: Existing target and Savage Worlds behavior preserved

The system SHALL preserve the existing `t<N>` target flag and Savage Worlds target/raise
behavior unchanged. The new `h<N>` hits mechanic SHALL NOT alter the single-total success
and raise computation used by `t<N>` or by the Savage Worlds family.

#### Scenario: Savage Worlds roll still shows raises

- **WHEN** a user rolls `s8t4r4`
- **THEN** the result shows the Savage Worlds success/raise output exactly as before

#### Scenario: Target flag on generic roll still uses total

- **WHEN** a user rolls `2d6t4`
- **THEN** the target comparison uses the roll total, exactly as before, with no hits line
