## MODIFIED Requirements

### Requirement: Format Anarchy roll result as Discord embed
The system SHALL create a Discord embed displaying the Anarchy roll result with the following structure:

1. **Title**: "Anarchy Roll" with the difficulty mode indicated (e.g., "Advantage 4+", "Normal 5+", "Disadvantage 6+")
2. **Input echo**: The original command input in code formatting
3. **Risk Dice field**: Displays as "Risk Dice (Xd6)" with each risk die value displayed (bold for successes, strikethrough for 1s). Shows: "X hits → Y successes"
4. **Normal Dice field** (if any normal dice): Displays as "Normal Dice (Yd6)" with each normal die value displayed (bold for successes). Shows: "X hits → Y successes"
5. **Complications field** (only shown if risk dice produced any 1s): Shows raw 1-count, Risk Reduction applied (if any), final fumble level with label (minor complication / critical complication / DISASTER)
6. **Result field**: Displays as "Result" with:
   - If disaster: "DISASTER — Automatic Failure" in prominent formatting
   - If complication (minor/critical) with successes: complication label + success count
   - If no complication: total success count with difficulty label
7. **Color**: Red for disaster, orange for complication (minor/critical), green for clean success, blue for zero successes with no complication

All text SHALL be in English. Specific string mappings:
- "Risk Dice" for risk dice label
- "Normal Dice" for normal dice label
- "Complications" for the fumble assessment field
- "successes" / "success" for singular/plural success counts
- "Failure" for failure messages
- "Risk Reduction" for RR labels
- "Risk Mastered" when no complications remain after RR mitigation
- "Complication (minor)" for minor fumble level
- "Complication (critical)" for critical fumble level
- "DISASTER" for disaster auto-fail

#### Scenario: Clean success display
- **WHEN** result has no complication and 5 successes at normal difficulty
- **THEN** embed shows green color, result field shows "5 successes (Normal 5+)", all labels are in English

#### Scenario: Disaster display
- **WHEN** result is a disaster
- **THEN** embed shows red color, result field prominently shows "DISASTER — Automatic Failure", all labels are in English

#### Scenario: Complication with successes display
- **WHEN** result has minor complication and 3 successes
- **THEN** embed shows orange color, Complications field shows the complication details, result field shows both the complication label and the 3 successes, all labels are in English

#### Scenario: No risk dice means no complications section
- **WHEN** rolling only normal dice (0 risk dice)
- **THEN** the Complications field is not shown in the embed

#### Scenario: Risk Reduction display
- **WHEN** risk dice produced 2 ones and RR2 is applied
- **THEN** Complications field shows "2x ~~1~~ on risk dice" and "Risk Reduction: -2 (RR2)" with "Complications remaining: 0"

#### Scenario: Risk Mastered
- **WHEN** risk dice produced 1 one and RR1 is applied (fumble completely mitigated)
- **THEN** Complications field shows the mitigation details and "→ Risk Mastered"
