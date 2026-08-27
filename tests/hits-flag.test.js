/**
 * Tests for the per-die hits flag (h<N>) across roll modes.
 * Hit counting is compared against the raw dice in each result so the
 * assertions stay deterministic despite random rolls.
 */

import { strict as assert } from 'assert';
import { evaluateExpression, countHits } from '../src/r2Evaluator.js';

let testsPassed = 0;
let testsFailed = 0;

function test(description, fn) {
  try {
    fn();
    testsPassed++;
    console.log(`\u2713 ${description}`);
  } catch (error) {
    testsFailed++;
    console.error(`\u2717 ${description}`);
    console.error(`  ${error.message}`);
  }
}

function describe(description, fn) {
  console.log(`\n${description}`);
  fn();
}

// Count every rolled face (including explosion chain) of a die >= target.
function countFaces(die, target) {
  let count = 0;
  let current = die;
  while (current) {
    const face = current.value !== undefined ? current.value : current.total;
    if (face >= target) count++;
    current = current.nextRoll || null;
  }
  return count;
}

// ============================================================================
// countHits unit behaviour
// ============================================================================

describe('countHits helper', () => {
  const dice = [{ total: 1 }, { total: 4 }, { total: 6 }];

  test('returns null when target is null/undefined', () => {
    assert.equal(countHits(dice, null, 6), null);
    assert.equal(countHits(dice, undefined, 6), null);
  });

  test('returns null when target < 2 (below valid range)', () => {
    assert.equal(countHits(dice, 1, 6), null);
  });

  test('returns null when target > dieValue (above valid range)', () => {
    assert.equal(countHits(dice, 7, 6), null);
  });

  test('counts dice >= target at the boundaries', () => {
    assert.deepEqual(countHits(dice, 2, 6), { target: 2, count: 2 });
    assert.deepEqual(countHits(dice, 6, 6), { target: 6, count: 1 });
  });

  test('counts each face of an exploding die chain independently', () => {
    // Simulate 8d10!h7 dice: (10,9), 3, 8, (10,10,10,3), 6, 9, 2, 8
    const mk = (faces) => {
      let node = null;
      for (let i = faces.length - 1; i >= 0; i--) {
        node = { value: faces[i], nextRoll: node, total: 0 };
      }
      node.total = faces.reduce((a, b) => a + b, 0);
      return node;
    };
    const dice10 = [
      mk([10, 9]), mk([3]), mk([8]), mk([10, 10, 10, 3]),
      mk([6]), mk([9]), mk([2]), mk([8])
    ];
    assert.deepEqual(countHits(dice10, 7, 10), { target: 7, count: 8 });
  });
});

// ============================================================================
// 6.1 Validation bounds via full evaluation (d6 -> valid 2..6)
// ============================================================================

describe('Validation bounds (h<N>) on generic d6', () => {
  test('h1 is inactive (below range) - no hits data', () => {
    const r = evaluateExpression('5d6h1');
    assert.equal(r.hits, undefined);
  });

  test('h7 is inactive (above range for d6) - no hits data', () => {
    const r = evaluateExpression('5d6h7');
    assert.equal(r.hits, undefined);
  });

  test('h2 (lower boundary) is active', () => {
    const r = evaluateExpression('5d6h2');
    assert(r.hits, 'h2 should be active on a d6');
    assert.equal(r.hits.target, 2);
    assert.equal(r.hits.count, r.dice.filter(d => d.total >= 2).length);
  });

  test('h6 (upper boundary) is active', () => {
    const r = evaluateExpression('5d6h6');
    assert(r.hits, 'h6 should be active on a d6');
    assert.equal(r.hits.target, 6);
    assert.equal(r.hits.count, r.dice.filter(d => d.total >= 6).length);
  });
});

// ============================================================================
// 6.2 Hit counting on single-type pools
// ============================================================================

describe('Hit counting on single-type pools', () => {
  test('5d6h4 counts raw dice >= 4', () => {
    const r = evaluateExpression('5d6h4');
    assert(r.hits, 'hits should be present');
    assert.equal(r.hits.target, 4);
    const expected = r.dice.filter(d => d.total >= 4).length;
    assert.equal(r.hits.count, expected);
    assert(r.hits.count >= 0 && r.hits.count <= 5);
  });

  test('3d8h5 validates against d8 and counts >= 5', () => {
    const r = evaluateExpression('3d8h5');
    assert(r.hits, 'hits should be present on d8 with h5');
    assert.equal(r.hits.target, 5);
    assert.equal(r.hits.count, r.dice.filter(d => d.total >= 5).length);
  });
});

// ============================================================================
// 6.3 Modifier applies to total only, hits count raw dice
// ============================================================================

describe('Numeric modifier applies to total only', () => {
  test('5d6+5h4 counts raw dice and adds +5 to the total', () => {
    // Normalized order is base h mod: 5d6h4+5
    const r = evaluateExpression('5d6h4+5');
    assert(r.hits, 'hits should survive the modifier');
    assert.equal(r.hits.target, 4);

    const rawSum = r.dice.reduce((sum, d) => sum + d.total, 0);
    assert.equal(r.value, rawSum + 5, 'total should be raw sum plus modifier');

    // Hit count is based on raw dice, unaffected by the +5
    assert.equal(r.hits.count, r.dice.filter(d => d.total >= 4).length);
  });
});

// ============================================================================
// 6.4 Mixed die-type rolls (evaluated per group, incl. one invalid group)
// ============================================================================

describe('Mixed die-type groups validate independently', () => {
  test('2d6h4 group is valid and counts >= 4', () => {
    const r = evaluateExpression('2d6h4');
    assert(r.hits, 'd6 group with h4 should be active');
    assert.equal(r.hits.count, r.dice.filter(d => d.total >= 4).length);
  });

  test('3d8h5 group validates against its own die (d8)', () => {
    const r = evaluateExpression('3d8h5');
    assert(r.hits, 'd8 group with h5 should be active');
    assert.equal(r.hits.count, r.dice.filter(d => d.total >= 5).length);
  });

  test('invalid group 3d6h7 is ignored (h7 > d6 max)', () => {
    const r = evaluateExpression('3d6h7');
    assert.equal(r.hits, undefined);
  });
});

// ============================================================================
// 6.5 Regression - existing t / SW behaviour unchanged (no hits emitted)
// ============================================================================

describe('Regression: t/SW output unaffected', () => {
  test('2d6t4 produces no hits data', () => {
    const r = evaluateExpression('2d6t4');
    assert.equal(r.hits, undefined);
  });

  test('s8t4r4 keeps raises and emits no hits data', () => {
    const r = evaluateExpression('s8t4r4');
    assert.equal(r.hits, undefined);
    assert(r.raises, 'Savage Worlds raises should still be computed');
  });
});

// ============================================================================
// Savage Worlds hits (per die)
// ============================================================================

describe('Savage Worlds hits flag', () => {
  test('s8h5 counts trait/wild dice >= 5', () => {
    const r = evaluateExpression('s8h5');
    assert(r.hits, 's8h5 should produce hits');
    assert.equal(r.hits.target, 5);
    // Count every rolled face (including explosion chains) >= 5
    const expected = [r.traitDie, r.wildDie]
      .reduce((sum, die) => sum + countFaces(die, 5), 0);
    assert.equal(r.hits.count, expected);
  });

  test('s8h5+2 keeps hits after total-only modifier', () => {
    const r = evaluateExpression('s8h5+2');
    assert(r.hits, 'hits should survive the SW modifier');
    assert.equal(r.hits.target, 5);
  });
});

// ============================================================================
// Fudge always inactive
// ============================================================================

describe('Fudge hits flag always inactive', () => {
  test('4dFh2 never emits hits (dieValue 1 fails validation)', () => {
    const r = evaluateExpression('4dFh2');
    assert.equal(r.hits, undefined);
  });
});

// ============================================================================
// Report
// ============================================================================

console.log('\n' + '='.repeat(80));
console.log('TEST SUMMARY');
console.log('='.repeat(80));
console.log(`Total Tests: ${testsPassed + testsFailed}`);
console.log(`Passed: ${testsPassed}`);
console.log(`Failed: ${testsFailed}`);
console.log('='.repeat(80));

if (testsFailed > 0) {
  process.exit(1);
} else {
  console.log('\n\u2728 All tests passed!');
  process.exit(0);
}
