/**
 * Anarchy RPG dice engine
 *
 * Supports risk dice (2 successes per hit, fumble on 1s),
 * normal dice (1 success per hit), risk reduction assets,
 * and three difficulty modes (advantage 4+, normal 5+, disadvantage 6+).
 */

import { rollDie } from './regularDice.js';

/**
 * Difficulty mode definitions
 */
const DIFFICULTY_MODES = {
  a: { name: 'advantage', threshold: 4 },
  n: { name: 'normal', threshold: 5 },
  d: { name: 'disadvantage', threshold: 6 }
};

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
 * Parse Anarchy dice command input string.
 *
 * Syntax: [X]r [Y]d [+/- rrN] [a/d/n]
 * Tokens are whitespace-separated and order-insensitive.
 *
 * @param {string} input - Raw command input string
 * @returns {Object} Parsed config: { riskCount, normalCount, riskReduction, difficulty, difficultyName, threshold }
 * @throws {Error} On invalid input
 */
export function parseAnarchyInput(input) {
  if (!input || typeof input !== 'string' || input.trim().length === 0) {
    throw new Error('No input provided. Syntax: `[X]r [Y]d [+/- rrN] [a/d/n]`');
  }

  const raw = input.trim().toLowerCase();

  // Tokenize: split on whitespace, but merge '+' or '-' with following token if separate
  const rawTokens = raw.split(/\s+/);
  const tokens = [];
  for (let i = 0; i < rawTokens.length; i++) {
    const t = rawTokens[i];
    if ((t === '+' || t === '-') && i + 1 < rawTokens.length) {
      // Merge sign with next token (e.g., '+' 'rr2' -> '+rr2')
      tokens.push(t + rawTokens[i + 1]);
      i++;
    } else {
      tokens.push(t);
    }
  }

  let riskCount = 0;
  let normalCount = 0;
  let riskReduction = 0;
  let difficulty = 'n';
  let hasRisk = false;
  let hasNormal = false;

  for (const token of tokens) {
    // Risk dice: Xr (e.g., '5r', '0r')
    const riskMatch = token.match(/^(\d+)r$/);
    if (riskMatch) {
      if (hasRisk) throw new Error('Duplicate risk dice token.');
      riskCount = parseInt(riskMatch[1], 10);
      hasRisk = true;
      continue;
    }

    // Normal dice: Yd (e.g., '3d', '0d')
    const normalMatch = token.match(/^(\d+)d$/);
    if (normalMatch) {
      if (hasNormal) throw new Error('Duplicate normal dice token.');
      normalCount = parseInt(normalMatch[1], 10);
      hasNormal = true;
      continue;
    }

    // Risk reduction: [+/-]rrN (e.g., '+rr2', '-rr1', 'rr3')
    const rrMatch = token.match(/^[+-]?rr([1-3])$/);
    if (rrMatch) {
      riskReduction = parseInt(rrMatch[1], 10);
      continue;
    }

    // Difficulty mode: a, d, n
    if (token === 'a' || token === 'd' || token === 'n') {
      difficulty = token;
      continue;
    }

    // Unrecognized token
    throw new Error(`Unrecognized token "${token}". Syntax: \`[X]r [Y]d [+/- rrN] [a/d/n]\``);
  }

  // Validation: at least 1 die total
  const totalDice = riskCount + normalCount;
  if (totalDice === 0) {
    throw new Error('At least 1 die is required. Specify risk dice (`Xr`) and/or normal dice (`Yd`).');
  }

  // Validation: max 20 dice total
  if (totalDice > 20) {
    throw new Error(`Maximum pool size is 20 dice (got ${totalDice}).`);
  }

  const mode = DIFFICULTY_MODES[difficulty];

  return {
    riskCount,
    normalCount,
    riskReduction,
    difficulty: mode.name,
    threshold: mode.threshold
  };
}

/**
 * Roll an Anarchy dice pool and compute results.
 *
 * @param {Object} config - Parsed config from parseAnarchyInput()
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
