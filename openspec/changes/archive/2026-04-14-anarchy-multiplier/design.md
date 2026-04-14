## Context

The `/an` command currently processes a single Anarchy dice pool per invocation using a custom parser (`parseAnarchyInput` in `anarchyDice.js`). The command handler (`cmd_an`) calls this parser, rolls the pool, and sends a Discord embed via `createAnarchyEmbed`.

All dice modules should use ANTLR4 for consistency. The normal dice system (`/roll`) uses the ANTLR4 grammar (`R2.g4`) and evaluator (`r2Evaluator.js`). This change will migrate Anarchy to use ANTLR4 as well.

The multiplier feature (`Nx`) is also being added: GMs running encounters with multiple mobs can type `3x 5d 3r` once instead of issuing the `/an` command three times.

The normal dice system accepts input with or without whitespace (e.g., `3xs8r3t5+2` works the same as `3x s8 r3 t5 +2`). The Anarchy parser should follow the same convention.

## Goals / Non-Goals

**Goals:**
- Migrate Anarchy to use ANTLR4 grammar and evaluator (consistent with other modules)
- Allow an optional `Nx` repeat prefix (e.g., `3x 5d 3r a`) to roll N times
- Each repetition is a fully independent roll of the same pool configuration
- Display all N results via the split-mode reply/followUp pattern
- Keep single-roll behavior unchanged when no multiplier (backward compatible)
- Cap the multiplier at 10

**Non-Goals:**
- Aggregating results across repetitions (no grand total)
- Supporting multiplier for other commands (`/wild`, etc.)

## Decisions

### 0. Migrate Anarchy to ANTLR4

**Decision**: Replace the custom parser with ANTLR4-based parsing. Add new grammar rules for Anarchy syntax, a corresponding visitor method in `r2Evaluator.js`, and route `cmd_an` through the parser.

**Implementation approach:**

1. **Add grammar rules to `R2.g4`** (before existing rules to ensure priority):
   ```
   anarchyRoll
       :   (multiplier=term)? ('x'|'X')? riskDice=anRiskDice normalDice=anNormalDice? riskReduction=anRiskReduction? difficulty=anDifficulty?
       |   multiplier=term ('x'|'X') riskDice=anRiskDice normalDice=anNormalDice?
       ;
   
   anRiskDice: term 'r';
   anNormalDice: term 'd';
   anRiskReduction: ('+'|'-')? 'rr' term;
   anDifficulty: 'a' | 'd' | 'n';
   ```

2. **Add visitor method in `r2Evaluator.js`**:
   - `visitAnarchyRoll(ctx)` - parses the ctx, constructs a config object, calls `rollAnarchyPool`, returns result

3. **Modify `cmd_an`** to use the existing `evaluateExpression` from the normal flow instead of `parseAnarchyInput`. The result object from the visitor has the same shape as what `rollAnarchyPool` returns.

4. **Keep the custom parser as fallback** if ANTLR4 proves unworkable during implementation. Document this in tasks.

**Rationale**: Using ANTLR4 consistently across all dice modules:
- Single parsing pipeline to maintain
- Existing infrastructure (tokenizer, error handling, visitor pattern)
- Multiplier already works via `RollTimesStmt` (`Nx expression`)

### 1. Whitespace optional

**Decision**: The grammar rules use whitespace-optional tokens via ANTLR4's `term` rule, which already handles optional whitespace between tokens.

**Rationale**: The ANTLR4 lexer handles whitespace between tokens automatically (via lexer rules). No special handling needed.

### 2. Visitor method structure

**Decision**: The visitor method returns the same result object shape as the custom `rollAnarchyPool` function.

**Rationale**: The embed builder (`createAnarchyEmbed`) expects a specific result shape. Either ensure the visitor returns that shape, or adapt the embed call.

### 3. Multiplier repeats via ANTLR4's `RollTimesStmt`

**Decision**: When the user provides `Nx` (e.g., `3x 5d 3r`), use ANTLR4's existing `RollTimesStmt` rule.

**Rationale**: The grammar already has this rule (line 13: `n=term ('x'|'X') e=expression`). When the expression is an Anarchy roll, it will loop N times automatically.

### 4. Multiplier display: combined by default, split on flag

**Decision**: When multiplier > 1, combine all rolls into a single Discord message by default (multiple embeds in one reply). When the user adds `/split` or `/s` flag, split across separate messages.

This matches the existing pattern for `/roll` with `/` separator:
- `3x 5d 3r` → single message with 3 embeds, no grand total (just N independent results)
- `3x 5d 3r /split` → 3 separate messages

**Rationale**: Consistent with existing modules. The GM sees all results together by default, can split if needed.

**Implementation**:
- Parse `/split` or `/s` flag from the input (same parsing as `cmd_roll`)
- When split flag present: use followUp pattern with delays between messages
- When no split flag: send single `interaction.reply({ embeds: [embed1, embed2, ...] })`

## Risks / Trade-offs

- **[Grammar conflicts]**: The new rules must not break existing lexer tokenization. → Test thoroughly after adding rules, keep custom parser as fallback.
- **[Result shape mismatch]**: The ANTLR4 visitor returns evaluator-specific result; `createAnarchyEmbed` expects Anarchy result. → Either adapt the visitor to return Anarchy-shaped result, or wrap before calling embed.

- **[Fallback complexity]**: Keeping both parsers requires extra code. → If ANTLR4 works, remove custom parser. Document the fallback clearly.
