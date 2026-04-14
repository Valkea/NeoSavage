## Why

The Anarchy RPG risk dice module was implemented in French, but the rest of the NeoSavage Discord bot is in English. This creates inconsistency in the user experience and makes the codebase harder to maintain. Localizing all strings to English will provide a cohesive experience across all dice systems and commands.

## What Changes

- Replace all French labels and output strings in the Anarchy embed with English equivalents
- Rename "Evaluation de Fumble" field to "Complications" for clarity
- Update all field names (e.g., "Dés de Risque" → "Risk Dice", "Dés normaux" → "Normal Dice")
- Update all output labels (e.g., "succès" → "success", "Échec" → "Failure")
- Ensure terminology is consistent with other dice systems in the bot

## Capabilities

### New Capabilities

None - this is a localization update, not a new feature.

### Modified Capabilities

- `anarchy-command`: Update Discord embed output strings and field labels to English

## Impact

- Affects the Discord embed output for all `/an` (Anarchy) roll commands
- Updates `src/discordUI/embedBuilder.js::createAnarchyEmbed()` function
- No changes to dice engine logic, parsing, or roll mechanics
- No impact on other dice systems or commands
