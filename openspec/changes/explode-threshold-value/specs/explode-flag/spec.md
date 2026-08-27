## ADDED Requirements

### Requirement: Explode flag with default max-face behavior

The system SHALL support an explode flag `!` on the generic roll (`XdY!`). When no
threshold value is supplied, a rolled die SHALL explode (re-roll and add) only when its
face equals the die's maximum value `Y`, and SHALL continue chaining while each new face
equals `Y`. This preserves the existing acing behavior exactly.

#### Scenario: Bare explode flag explodes on max face only

- **WHEN** a user rolls `4d6!`
- **THEN** each die that shows 6 re-rolls and adds the new value
- **AND** a die that shows 1-5 does not explode
- **AND** the chain continues while each subsequent roll shows 6

#### Scenario: Roll without explode flag is unchanged

- **WHEN** a user rolls `4d6`
- **THEN** no die explodes and the result is displayed exactly as before

### Requirement: Explode flag accepts an optional threshold value

The system SHALL allow the explode flag to accept an optional numeric threshold, written
`XdY!N`. When a valid `N` is supplied, a rolled die SHALL explode when its face is greater
than or equal to `N`, re-rolling and adding, and SHALL continue chaining while each new
face is greater than or equal to `N`. The threshold applies only to the generic roll and
SHALL NOT affect Savage Worlds or other always-acing dice.

#### Scenario: Explode on threshold or higher

- **WHEN** a user rolls `4d6!5` and a die shows 5 or 6
- **THEN** that die explodes, re-rolling and adding the new value
- **AND** a die showing 1-4 does not explode

#### Scenario: Chaining continues while faces meet the threshold

- **WHEN** a user rolls `d6!5` and the initial face is 5, then the next face is 6, then 3
- **THEN** the first two faces (5 and 6) each explode and the chain stops at 3
- **AND** the die total is the sum of all faces in the chain (5 + 6 + 3)

#### Scenario: Threshold equal to the max face matches bare explode

- **WHEN** a user rolls `4d6!6`
- **THEN** the behavior is identical to `4d6!` (explode on 6 only)

#### Scenario: Threshold does not affect Savage Worlds acing

- **WHEN** a user rolls a Savage Worlds die (e.g. `s8`)
- **THEN** the trait and wild dice ace on their maximum face exactly as before,
  independent of any generic-roll threshold

### Requirement: Explode threshold validation

The system SHALL treat the explode threshold as active only when `2 <= N <= Y`, where `Y`
is the die's maximum face. When `N` is outside this range, the system SHALL silently ignore
the threshold and fall back to the default max-face explosion, without raising an error.

#### Scenario: Threshold below the minimum falls back to default

- **WHEN** a user rolls `4d6!1`
- **THEN** the threshold is ignored and the roll explodes on the max face (6) only

#### Scenario: Threshold above the die value falls back to default

- **WHEN** a user rolls `4d6!7`
- **THEN** the threshold is ignored and the roll explodes on the max face (6) only

#### Scenario: Threshold at the boundaries is valid

- **WHEN** a user rolls `4d6!2` or `4d6!6`
- **THEN** the threshold is active and dice explode on faces greater than or equal to it

### Requirement: Explode threshold coexists with modifiers and suffixes

The system SHALL parse the explode threshold correctly when the generic roll also includes
an additive modifier or a roll suffix (keep, success/fail, target, hits). The threshold
value SHALL be attributed to the explode flag and SHALL NOT be consumed by a following
modifier or suffix.

#### Scenario: Threshold followed by an additive modifier

- **WHEN** a user rolls `d6!5+2`
- **THEN** `5` is used as the explode threshold and `+2` is added once to the roll total

#### Scenario: Threshold combined with a keep suffix

- **WHEN** a user rolls `4d6!5k3`
- **THEN** dice explode on faces greater than or equal to 5, then the highest 3 die totals
  are kept

### Requirement: Explosion chain display

When a die explodes (whether via the default max face or a threshold), the system SHALL
display the full explosion chain and its summed total in the result message, consistent
with the existing acing display.

#### Scenario: Threshold explosion shown in the breakdown

- **WHEN** a user rolls `4d6!5` and a die chain is 5 then 3
- **THEN** the result message shows the exploded chain and the summed die total
