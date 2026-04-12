## 1. Update Difficulty Labels

- [x] 1.1 Update DIFFICULTY_LABELS constant in `src/discordUI/embedBuilder.js` to use English labels: "Advantage 4+", "Normal 5+", "Disadvantage 6+"

## 2. Update Fumble Level Labels

- [x] 2.1 Update FUMBLE_LABELS constant in `src/discordUI/embedBuilder.js` with English labels:
  - "Complication (minor)" for minor fumble
  - "Complication (critical)" for critical fumble
  - "DISASTER" for disaster (keep as is, already English)
  - Empty string for none

## 3. Update Risk Dice Field

- [x] 3.1 Update Risk Dice field name from "Dés de Risque" to "Risk Dice" in `createAnarchyEmbed()`
- [x] 3.2 Update success label from "succès" to "success/successes" (with proper pluralization)
- [x] 3.3 Update hit label from "hit/hits" (already in English, verify consistent formatting)

## 4. Update Normal Dice Field

- [x] 4.1 Update Normal Dice field name from "Dés normaux" to "Normal Dice" in `createAnarchyEmbed()`
- [x] 4.2 Update success label from "succès" to "success/successes" (with proper pluralization)

## 5. Update Complications Field

- [x] 5.1 Rename field label from "__Evaluation de Fumble__" to "__Complications__"
- [x] 5.2 Update "sur des de risque" text to "on risk dice"
- [x] 5.3 Update "Réduction de Risque" to "Risk Reduction"
- [x] 5.4 Update "Fumbles restants" to "Remaining Fumbles"
- [x] 5.5 Update "Risque maîtrisé" to "Risk Mastered"

## 6. Update Result Field

- [x] 6.1 Update "Échec automatique" to "Automatic Failure" in result field
- [x] 6.2 Update "succes" to "success/successes" with proper pluralization in all result text

## 7. Help Command Update

- [x] 7.1 Review `/help` command in `src/commands/diceCommands.js` to ensure Anarchy section uses English terminology consistently
- [x] 7.2 Update any French text in the Anarchy help examples or descriptions

## 8. Verification

- [x] 8.1 Run all tests to confirm no regressions
- [x] 8.2 Manually test `/an` command with various inputs to verify English output
- [x] 8.3 Verify embed formatting is correct and readable
- [x] 8.4 Test edge cases: disaster, minor/critical complications, clean success, zero successes
