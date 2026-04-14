/**
 * Tests for Anarchy dice engine - rolling only
 * (Parsing tested via ANTLR4 integration tests)
 */

import { strict as assert } from 'assert';
import { rollAnarchyPool } from '../src/dice/anarchyDice.js';

// Test counter for reporting
let testsPassed = 0;
let testsFailed = 0;

function test(description, fn) {
  try {
    fn();
    testsPassed++;
    console.log(`  ✓ ${description}`);
  } catch (error) {
    testsFailed++;
    console.log(`  ✗ ${description}`);
    console.log(`    Error: ${error.message}`);
  }
}

function describe(name, fn) {
  console.log(`\n${name}`);
  fn();
}

// ============================================================
// rollAnarchyPool tests
// ============================================================

describe('rollAnarchyPool - success counting by difficulty', () => {
  test('returns correct structure fields', () => {
    const config = { riskCount: 2, normalCount: 1, riskReduction: 0, difficulty: 'normal', threshold: 5 };
    const result = rollAnarchyPool(config);
    assert.ok(Array.isArray(result.riskDice));
    assert.ok(Array.isArray(result.normalDice));
    assert.equal(result.riskDice.length, 2);
    assert.equal(result.normalDice.length, 1);
    assert.equal(result.difficulty, 'normal');
    assert.equal(result.threshold, 5);
    assert.equal(typeof result.rawFumbleCount, 'number');
    assert.equal(result.riskReduction, 0);
    assert.equal(typeof result.mitigatedFumbleCount, 'number');
    assert.ok(['none', 'minor', 'critical', 'disaster'].includes(result.fumbleLevel));
    assert.equal(typeof result.isDisaster, 'boolean');
    assert.equal(typeof result.successes, 'number');
    assert.equal(typeof result.riskSuccessCount, 'number');
    assert.equal(typeof result.normalSuccessCount, 'number');
  });

  test('all dice values are between 1 and 6', () => {
    const config = { riskCount: 10, normalCount: 10, riskReduction: 0, difficulty: 'normal', threshold: 5 };
    const result = rollAnarchyPool(config);
    for (const v of [...result.riskDice, ...result.normalDice]) {
      assert.ok(v >= 1 && v <= 6, `Die value ${v} out of range`);
    }
  });

  test('risk dice contribute 2 successes each', () => {
    const config = { riskCount: 5, normalCount: 3, riskReduction: 3, difficulty: 'normal', threshold: 5 };
    const result = rollAnarchyPool(config);

    const expectedRiskHits = result.riskDice.filter(v => v >= 5).length;
    const expectedNormalHits = result.normalDice.filter(v => v >= 5).length;
    assert.equal(result.riskSuccessCount, expectedRiskHits);
    assert.equal(result.normalSuccessCount, expectedNormalHits);

    if (!result.isDisaster) {
      assert.equal(result.successes, expectedRiskHits * 2 + expectedNormalHits);
    }
  });

  test('advantage threshold is 4', () => {
    const config = { riskCount: 5, normalCount: 5, riskReduction: 3, difficulty: 'advantage', threshold: 4 };
    const result = rollAnarchyPool(config);
    const expectedRiskHits = result.riskDice.filter(v => v >= 4).length;
    const expectedNormalHits = result.normalDice.filter(v => v >= 4).length;
    assert.equal(result.riskSuccessCount, expectedRiskHits);
    assert.equal(result.normalSuccessCount, expectedNormalHits);
  });

  test('disadvantage threshold is 6', () => {
    const config = { riskCount: 5, normalCount: 5, riskReduction: 3, difficulty: 'disadvantage', threshold: 6 };
    const result = rollAnarchyPool(config);
    const expectedRiskHits = result.riskDice.filter(v => v >= 6).length;
    const expectedNormalHits = result.normalDice.filter(v => v >= 6).length;
    assert.equal(result.riskSuccessCount, expectedRiskHits);
    assert.equal(result.normalSuccessCount, expectedNormalHits);
  });
});

describe('rollAnarchyPool - fumble detection', () => {
  test('rawFumbleCount equals number of 1s in risk dice', () => {
    const config = { riskCount: 10, normalCount: 5, riskReduction: 0, difficulty: 'normal', threshold: 5 };
    const result = rollAnarchyPool(config);
    const expectedOnes = result.riskDice.filter(v => v === 1).length;
    assert.equal(result.rawFumbleCount, expectedOnes);
  });

  test('normal dice 1s do not affect fumble count', () => {
    for (let i = 0; i < 20; i++) {
      const config = { riskCount: 0, normalCount: 10, riskReduction: 0, difficulty: 'normal', threshold: 5 };
      const result = rollAnarchyPool(config);
      assert.equal(result.rawFumbleCount, 0, 'Normal dice should never contribute to fumble');
      assert.equal(result.fumbleLevel, 'none');
    }
  });

  test('fumble levels match mitigated count', () => {
    const config = { riskCount: 10, normalCount: 0, riskReduction: 0, difficulty: 'normal', threshold: 5 };
    const result = rollAnarchyPool(config);

    if (result.mitigatedFumbleCount === 0) assert.equal(result.fumbleLevel, 'none');
    else if (result.mitigatedFumbleCount === 1) assert.equal(result.fumbleLevel, 'minor');
    else if (result.mitigatedFumbleCount === 2) assert.equal(result.fumbleLevel, 'critical');
    else assert.equal(result.fumbleLevel, 'disaster');
  });
});

describe('rollAnarchyPool - risk reduction', () => {
  test('RR reduces fumble count with floor 0', () => {
    const config = { riskCount: 5, normalCount: 0, riskReduction: 2, difficulty: 'normal', threshold: 5 };
    const result = rollAnarchyPool(config);
    const expectedMitigated = Math.max(result.rawFumbleCount - 2, 0);
    assert.equal(result.mitigatedFumbleCount, expectedMitigated);
  });

  test('RR of 3 mitigates up to 3 ones', () => {
    const config = { riskCount: 10, normalCount: 0, riskReduction: 3, difficulty: 'normal', threshold: 5 };
    const result = rollAnarchyPool(config);
    const expectedMitigated = Math.max(result.rawFumbleCount - 3, 0);
    assert.equal(result.mitigatedFumbleCount, expectedMitigated);
  });

  test('RR 0 means no mitigation', () => {
    const config = { riskCount: 5, normalCount: 0, riskReduction: 0, difficulty: 'normal', threshold: 5 };
    const result = rollAnarchyPool(config);
    assert.equal(result.mitigatedFumbleCount, result.rawFumbleCount);
  });
});

describe('rollAnarchyPool - disaster auto-fail', () => {
  test('disaster sets successes to 0 and isDisaster true', () => {
    for (let i = 0; i < 50; i++) {
      const config = { riskCount: 10, normalCount: 5, riskReduction: 0, difficulty: 'advantage', threshold: 4 };
      const result = rollAnarchyPool(config);
      if (result.isDisaster) {
        assert.equal(result.successes, 0, 'Disaster should set successes to 0');
        assert.equal(result.fumbleLevel, 'disaster');
        assert.ok(result.mitigatedFumbleCount >= 3);
      }
    }
  });

  test('non-disaster still counts successes', () => {
    for (let i = 0; i < 50; i++) {
      const config = { riskCount: 2, normalCount: 5, riskReduction: 3, difficulty: 'advantage', threshold: 4 };
      const result = rollAnarchyPool(config);
      if (!result.isDisaster) {
        const expectedSuccesses = result.riskSuccessCount * 2 + result.normalSuccessCount;
        assert.equal(result.successes, expectedSuccesses);
      }
    }
  });
});

describe('rollAnarchyPool - only normal dice (no fumble possible)', () => {
  test('no fumble when rolling only normal dice', () => {
    for (let i = 0; i < 20; i++) {
      const config = { riskCount: 0, normalCount: 8, riskReduction: 0, difficulty: 'normal', threshold: 5 };
      const result = rollAnarchyPool(config);
      assert.equal(result.rawFumbleCount, 0);
      assert.equal(result.fumbleLevel, 'none');
      assert.equal(result.isDisaster, false);
      assert.equal(result.riskDice.length, 0);
      assert.equal(result.normalDice.length, 8);
    }
  });
});

describe('rollAnarchyPool - only risk dice', () => {
  test('rolls correct number of risk dice with no normal dice', () => {
    const config = { riskCount: 5, normalCount: 0, riskReduction: 0, difficulty: 'normal', threshold: 5 };
    const result = rollAnarchyPool(config);
    assert.equal(result.riskDice.length, 5);
    assert.equal(result.normalDice.length, 0);
    assert.equal(result.normalSuccessCount, 0);
  });
});

// ============================================================
// Summary
// ============================================================

console.log('\n' + '='.repeat(60));
console.log(`Results: ${testsPassed} passed, ${testsFailed} failed, ${testsPassed + testsFailed} total`);
console.log('='.repeat(60));

if (testsFailed > 0) {
  process.exit(1);
} else {
  console.log('All Anarchy dice tests passed!');
  process.exit(0);
}