## Context

The generic roll (`XdY`) supports an explode/acing flag `!` parsed in the ANTLR grammar
(`R2.g4`, `genericRoll` rule: `(excl='!')?`). During evaluation, `visitGenericRollExpr`
in `src/r2Evaluator.js` sets `acing = rollCtx.excl !== null` and calls
`rollAcingDie(sides)` (`src/dice/regularDice.js`). `rollAcingDie` explodes only when a
rolled face equals `sides` (the maximum), recursing to build a nested die structure with
a running `total`.

Users want `!` to accept a threshold so dice explode on a value at or below the maximum
(e.g. `d6!5` → explode on 5 or 6). The grammar, evaluator, and dice engine must thread a
threshold through, defaulting to the max face when absent. A precedent already exists in
this codebase: the `h<N>` hits flag (see `openspec/specs/hits-flag/spec.md`) validates
`2 <= N <= dieValue` and silently ignores invalid targets — this change reuses that
validation convention.

## Goals / Non-Goals

**Goals:**
- Allow `XdY!N` to explode on every face `>= N`, chaining while faces keep meeting `N`.
- Preserve bare `!` behavior (explode only on max face) with zero output changes.
- Validate `N` and silently fall back to default max-face explosion when invalid.
- Keep the change isolated to the generic roll path.

**Non-Goals:**
- Changing Savage Worlds / wild-die / extras acing behavior (they always ace on max).
- Adding "explode on a set" or "explode below/less-than" semantics.
- Compounding/penetrating explosion variants — only the existing add-and-chain model.
- Changing the `h<N>` hits flag or the `t<N>` target flag.

## Decisions

**1. Grammar: add an optional threshold term after `!`.**
Change `genericRoll` from `(excl='!')?` to `(excl='!' (et=term)?)?`, reusing the existing
`term` rule so integers/vars/parenthesized expressions are accepted, consistent with other
suffixes. Regenerate `src/parser/` via `npm run generate-parser` (ANTLR); generated files
are not hand-edited.
- *Alternative considered*: a dedicated lexer token like `!5`. Rejected — reusing `term`
  matches existing suffix patterns (`k`, `h`, `t`) and keeps whitespace-optional parsing.

**2. Dice engine: add an `explodeOn` parameter to `rollAcingDie`.**
Signature becomes `rollAcingDie(sides, maxAces = 100, explodeOn = sides)`. A face explodes
when `currentRoll >= explodeOn && acesLeft > 0`. Default `explodeOn = sides` reproduces the
current max-face behavior exactly. The nested structure (`value`, `exploded`, `nextRoll`,
`total`) is unchanged.
- *Alternative considered*: a separate `rollThresholdAcingDie` function. Rejected — a
  defaulted parameter avoids duplication and keeps all callers working unchanged.

**3. Evaluator: parse and validate the threshold in `visitGenericRollExpr`.**
When `excl` is present, read the optional `et` term. Validate `2 <= N <= sides`; if valid,
pass `explodeOn = N` to `rollAcingDie`, otherwise ignore it and use the default max face.
This mirrors the `h<N>` validation convention (`2 <= N <= dieValue`, silently ignored).
- *Rationale*: `N < 2` would make every face explode (runaway/degenerate) and `N > sides`
  is unreachable; silently falling back matches established UX and avoids errors.

**4. Only the generic roll path is affected.**
The `!` token only appears in `genericRoll` in the grammar, so other `rollAcingDie`
callers (Savage Worlds trait/wild, extras) keep the default `explodeOn = sides`. No change
to their behavior or display.

## Risks / Trade-offs

- [Grammar regeneration drift] → Regenerate `src/parser/` via `npm run generate-parser`
  and run parser tests to confirm no unrelated rule changes.
- [`!N` adjacency vs. following `+N` modifier] → `d6!5+2` must parse `5` as the threshold
  and `+2` as the additive modifier; add integration tests covering `!N` immediately
  followed by suffixes/modifiers.
- [Runaway explosions with low `N`] → The existing `maxAces = 100` cap bounds recursion;
  validation also rejects `N < 2`.
- [Display expectations] → Existing explosion rendering (`embedBuilder.js`,
  `docs/roll-structures.md`) already renders the nested chain regardless of trigger value,
  so no display logic change is required; verify with a threshold roll.

## Migration Plan

Pure additive feature, no data or state migration. Deploy grammar + code together after
regenerating the parser. Rollback = revert the change; existing expressions are unaffected.

## Open Questions

- Should the boundary `N == 2` be allowed for large dice (e.g. `d20!2`)? Following the
  `h<N>` precedent, yes — it is valid but noisy; no special-casing planned.
