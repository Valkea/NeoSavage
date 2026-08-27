## Context

The `t<N>` flag (grammar rule `targetNumberAndRaiseStep`) is wired into the Savage Worlds
family and, partially, into generic rolls. In every case it compares the **final roll total**
(after the numeric modifier) against a target and computes raises — it is not a per-die
success counter. Reusing `t` for per-die counting would be ambiguous and would silently
change existing behavior (e.g. `5d6+5t10` already means "total+5 vs 10").

Users want a per-die "how many dice hit the target" mechanic in every mode, with the
modifier applying to the total only. To avoid overloading `t`, we introduce a distinct
`h<N>` (hits) flag. `t<N>` is left exactly as-is.

## Goals / Non-Goals

**Goals:**
- Add `h<N>` accepted on all roll modes; unchanged behavior for those modes when `h` is absent.
- `h<N>` counts individual dice whose raw result is `>= N`.
- Validate: activate only when `2 <= N <= dieValue` (max face of the die). Out of range →
  silently ignore, mode behaves exactly as today.
- Numeric modifier applies once to the total only; it never shifts per-die hit comparison.
- Display the per-roll hit count; handle mixed/multiple die types per group.
- Leave `t<N>` and Savage Worlds target/raise behavior untouched.

**Non-Goals:**
- Changing `t<N>` semantics or the Savage Worlds raise system.
- Changing Anarchy's independent threshold/success system.
- Implementing the currently unimplemented Carcosa / Sword World evaluators.
- Combining `h` and `t` into a single mechanic (they are independent and may co-exist).

## Decisions

**1. New flag `h<N>` rather than overloading `t<N>`.**
`t` already means "total vs target + raises" (Savage semantics) and is documented/tested.
A separate `h` (hits) flag keeps both mechanics unambiguous and backward compatible.
_Alternatives considered:_ (a) redefine `t` as per-die — rejected, breaks existing behavior
and the `s8t4` contract; (b) `>=N` comparison syntax — rejected for this feature because it
reads as a total comparison, not a per-die count, and collides with arithmetic tokens.

**2. Hits = per-die count on raw results, modifier-independent.**
`h<N>` counts dice with `dieResult >= N`. The numeric modifier (`+N`/`-N`) keeps its current
meaning: added once to the roll total, never to individual dice. This matches user intent
("number of successes per roll") and current arithmetic behavior.

**3. Validation against the die's own face value.**
`dieValue` is the max face of the die being evaluated (e.g. `d6` → 6). Activation requires
`2 <= N <= dieValue`. For mixed die types, each group validates against its own faces, so a
group whose die can't reach `N` simply shows no hits. Lower bound `2` excludes the degenerate
"every die hits" case. Fudge dice (faces -1/0/+1) therefore never activate `h` — acceptable
and documented.

**4. Centralize hit logic into shared helpers.**
Add `countHits(dice, target, dieValue)` returning `null` when invalid (caller no-ops) or the
hit count, plus a single "hits line" formatter in the embed layer. Mode visitors attach the
hit result to their `*RollResult`; the embed layer renders it. This avoids the duplication
seen with the existing `t` parsing.

**5. Grammar: add an `h` hits sub-rule; attach to roll rules; regenerate parser.**
Add a dedicated hits step (e.g. `('h'|'H') term`) and attach it (optionally) to the roll
rules, then regenerate `src/parser/` ANTLR artifacts. Generated files are not hand-edited.
Ensure it composes with existing `!`, keep, `t`/`r`, and modifier suffixes.

**6. Normalization must preserve `h<N>`.**
Extend `normalizeExpression` (and `parseRollModifiers`) so `h<N>` is extracted and re-emitted
in canonical order alongside `t`/`r`/modifiers, for every supported mode.

**7. Rendering per roll group.**
Add hit-count rendering to `formatGenericRoll` and the other per-mode formatters, and to the
combined multi-group embed (`createCombinedRollEmbed`) so each field shows its own count.

## Risks / Trade-offs

- [Fudge/small-face dice never activate `h`] → Documented as expected; validation lower
  bound is intentional. No error surfaced to the user.
- [Grammar regeneration drift] → Regenerate `src/parser/` via the project's ANTLR step and
  run parser tests to confirm no unrelated rule changes.
- [`h`/`t` token adjacency] → Ensure the lexer/parser cleanly distinguishes `h` from `t`/`r`
  and that normalization ordering is deterministic; cover with tests like `5d6t4h5+2`.
- [Normalization regressions for existing modes] → Add tests asserting current `t`/SW/generic
  strings normalize unchanged before/after.
- [Mixed-die correctness] → Each die group evaluated against its own faces; covered by tests
  for expressions like `2d6h4 / 3d8h5`.
