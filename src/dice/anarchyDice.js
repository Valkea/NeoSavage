/**
 * Anarchy RPG dice engine
 *
 * Supports risk dice (2 successes per hit, fumble on 1s),
 * normal dice (1 success per hit), risk reduction assets,
 * and three difficulty modes (advantage 4+, normal 5+, disadvantage 6+).
 */

import { rollDie } from './regularDice.js';

/**
 * Fumble level definitions based on mitigated 1-count
 */
const FUMBLE_LEVELS = {
  0: 'none',
  1: 'minor',
  2: 'critical'
  // 3+ = 'disaster'
};

/**
 * Roll an Anarchy dice pool and compute results.
 *
 * @param {Object} config - Parsed config: { riskCount, normalCount, riskReduction, difficulty, threshold }
 * @param {number} config.riskCount - Number of risk dice
 * @param {number} config.normalCount - Number of normal dice
 * @param {number} config.riskReduction - RR value (0-3)
 * @param {string} config.difficulty - Difficulty name
 * @param {number} config.threshold - Success threshold
 * @returns {Object} Structured roll result
 */
export function rollAnarchyPool(config) {
  const { riskCount, normalCount, riskReduction, difficulty, threshold } = config;

  // Roll all dice
  const riskDice = [];
  for (let i = 0; i < riskCount; i++) {
    riskDice.push(rollDie(6));
  }

  const normalDice = [];
  for (let i = 0; i < normalCount; i++) {
    normalDice.push(rollDie(6));
  }

  // Count 1s on risk dice only
  const rawFumbleCount = riskDice.filter(v => v === 1).length;

  // Apply risk reduction
  const mitigatedFumbleCount = Math.max(rawFumbleCount - riskReduction, 0);

  // Determine fumble level
  let fumbleLevel;
  if (mitigatedFumbleCount >= 3) {
    fumbleLevel = 'disaster';
  } else {
    fumbleLevel = FUMBLE_LEVELS[mitigatedFumbleCount];
  }

  const isDisaster = fumbleLevel === 'disaster';

  // Count successes
  const riskSuccessCount = riskDice.filter(v => v >= threshold).length;
  const normalSuccessCount = normalDice.filter(v => v >= threshold).length;

  // Risk dice contribute 2 successes each, normal dice 1 each
  // Disaster overrides to 0
  const successes = isDisaster
    ? 0
    : (riskSuccessCount * 2) + normalSuccessCount;

  return {
    riskDice,
    normalDice,
    difficulty,
    threshold,
    rawFumbleCount,
    riskReduction,
    mitigatedFumbleCount,
    fumbleLevel,
    isDisaster,
    successes,
    riskSuccessCount,
    normalSuccessCount
  };
}
