## Context

The Anarchy RPG risk dice system was initially implemented in French, including all Discord embed output strings (field names, labels, and result text). The rest of the NeoSavage bot uses English, creating inconsistency. The localization change is straightforward since:

- All strings are centralized in `src/discordUI/embedBuilder.js::createAnarchyEmbed()`
- The DIFFICULTY_LABELS and FUMBLE_LABELS constants contain all translatable text
- No dice engine or business logic needs to change
- Tests don't verify specific string output (they validate structure and numerical results)

## Goals / Non-Goals

**Goals:**
- Replace all French text with English equivalents in the Anarchy embed output
- Rename "Evaluation de Fumble" field to "Complications" for consistency with other systems
- Maintain all existing functionality and roll mechanics
- Ensure no breaking changes to the Discord command behavior

**Non-Goals:**
- Localization to other languages (English only)
- Changes to the dice engine or parsing logic
- Changes to other dice systems or commands
- Command name changes (keep `/an`)

## Decisions

**Decision 1: Centralize localization in constants**
- Keep string translations in the DIFFICULTY_LABELS and FUMBLE_LABELS objects at the top of `createAnarchyEmbed()`
- This makes future localization (if needed) easier and keeps English strings visible
- Alternative considered: Hardcode strings inline (rejected - less maintainable)

**Decision 2: Field label "Complications" instead of "Fumble Assessment"**
- "Complications" is more user-friendly and consistent with common RPG terminology
- Alternative considered: "Fumble Details", "Risk Assessment" (rejected - less clear to players)

**Decision 3: English terminology for consistency**
- "Risk Dice" for "Dés de Risque"
- "Normal Dice" for "Dés normaux"
- "Success/Successes" for "Succès"
- "Failure" for "Échec"
- "Risk Reduction" for "Réduction de Risque"
- "Risk Mastered" for "Risque maîtrisé"
- "Complication (minor)" for "Complication mineure"
- "Complication (critical)" for "Complication critique"
- "DISASTER" for "DESASTRE" (already English, just typo correction)

## Risks / Trade-offs

**Risk: User language expectations**
- Mitigation: Anarchy is an English-language RPG system; English strings match the source material

**Risk: Help command consistency**
- Mitigation: Review `/help` command to ensure Anarchy section uses English terminology consistently

**Trade-off: No gradual rollout**
- All users see English immediately when they roll; no transition period
- Acceptable: Anarchy is a new feature; users haven't built expectations around French strings yet
