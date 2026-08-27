/**
 * Tests for the explode threshold value on the generic roll (`XdY!N`).
 *
 * Dice-engine assertions mock `Math.random` so the explosion chain is fully
 * deterministic. Evaluator assertions verify that invalid thresholds silently
 * fall back to the default max-face explosion.
 */

import { strict as assert } from 'assert';
import { rollAcingDie } from '../src/dice/regularDice.js';
import { evaluateExpression } from '../src/r2Evaluator.js';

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

// Drive rollDie() deterministically. rollDie = floor(random*sides)+1, so to get
// face F on a die we feed random = (F-1)/sides.
function withRolls(sides, faces, fn) {
  const original = Math.random;
  let i = 0;
  Math.random = () => {
    const face = faces[Math.min(i, faces.length - 1)];
    i += 1;
    return (face - 1) / sides;
  };
  try {
    return fn();
  } finally {
    Math.random = original;
  }
}

// Flatten an acing-die nested structure into its list of faces.
function chainFaces(die) {
  const faces = [];
  let current = die;
  while (current) {
    faces.push(current.value);
    current = current.nextRoll || null;
  }
  return faces;
}

// ============================================================================
// rollAcingDie: default behaviour (explodeOn = sides)
// ============================================================================

describe('rollAcingDie default max-face explosion', () => {
  test('does not explode on a non-max face', () => {
    const die = withRolls(6, [5], () => rollAcingDie(6));
    assert.equal(die.exploded, false, 'face 5 should not explode on a d6');
    assert.equal(die.total, 5);
    assert.deepEqual(chainFaces(die), [5]);
  });

  test('explodes only on the max face and chains', () => {
    const die = withRolls(6, [6, 6, 3], () => rollAcingDie(6));
    assert.equal(die.exploded, true, 'face 6 should explode');
    assert.deepEqual(chainFaces(die), [6, 6, 3]);
    assert.equal(die.total, 15, '6 + 6 + 3');
  });
});

// ============================================================================
// rollAcingDie: threshold behaviour (explodeOn = N)
// ============================================================================

describe('rollAcingDie threshold explosion', () => {
  test('explodes on a face >= threshold', () => {
    const die = withRolls(6, [5, 3], () => rollAcingDie(6, 100, 5));
    assert.equal(die.exploded, true, 'face 5 should explode with threshold 5');
    assert.deepEqual(chainFaces(die), [5, 3]);
    assert.equal(die.total, 8, '5 + 3');
  });

  test('does not explode on a face below threshold', () => {
    const die = withRolls(6, [4], () => rollAcingDie(6, 100, 5));
    assert.equal(die.exploded, false, 'face 4 should not explode with threshold 5');
    assert.equal(die.total, 4);
  });

  test('chains while faces keep meeting the threshold', () => {
    const die = withRolls(6, [5, 6, 3], () => rollAcingDie(6, 100, 5));
    assert.deepEqual(chainFaces(die), [5, 6, 3], 'chain stops at first face < 5');
    assert.equal(die.total, 14, '5 + 6 + 3');
  });

  test('threshold equal to max face matches bare explode', () => {
    const die = withRolls(6, [6, 2], () => rollAcingDie(6, 100, 6));
    assert.deepEqual(chainFaces(die), [6, 2]);
    assert.equal(die.total, 8);
  });
});

// ============================================================================
// Evaluator: invalid thresholds silently fall back to default explosion
// ============================================================================

describe('Evaluator threshold validation fallback', () => {
  // With threshold 1 (invalid, < 2) every face would explode forever if applied;
  // fallback to max-face means a non-max face must stop the chain.
  test('invalid low threshold (!1) falls back to max-face', () => {
    const result = withRolls(6, [3], () => evaluateExpression('d6!1'));
    assert.equal(result.dice[0].exploded, false, 'face 3 must not explode under fallback');
    assert.equal(result.value, 3);
  });

  test('invalid high threshold (!7) falls back to max-face', () => {
    // Face 6 is the max on a d6, so it still explodes under fallback.
    const result = withRolls(6, [6, 2], () => evaluateExpression('d6!7'));
    assert.equal(result.dice[0].exploded, true, 'max face still explodes under fallback');
    assert.equal(result.value, 8, '6 + 2');
  });

  test('valid threshold (!5) is applied by the evaluator', () => {
    const result = withRolls(6, [5, 1], () => evaluateExpression('d6!5'));
    assert.equal(result.dice[0].exploded, true, 'face 5 explodes with valid threshold 5');
    assert.equal(result.value, 6, '5 + 1');
  });

  test('threshold does not affect the additive modifier', () => {
    const result = withRolls(6, [4], () => evaluateExpression('d6!5+2'));
    assert.equal(result.dice[0].exploded, false, 'face 4 does not explode');
    assert.equal(result.modifier, 2, 'modifier preserved');
    assert.equal(result.value, 6, '4 + 2');
  });
});

// ============================================================================
// Summary
// ============================================================================

console.log('\n' + '='.repeat(80));
console.log('TEST SUMMARY - Explode Threshold Tests');
console.log('='.repeat(80));
console.log(`Total Tests: ${testsPassed + testsFailed}`);
console.log(`Passed: ${testsPassed}`);
console.log(`Failed: ${testsFailed}`);
console.log('='.repeat(80));

if (testsFailed > 0) {
  process.exit(1);
} else {
  console.log('\n\u2728 All explode threshold tests passed!');
  process.exit(0);
}
