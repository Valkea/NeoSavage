/**
 * Result messages with a rendered result badge (Discord Components V2)
 *
 * Layout: one container (accent colour = outcome) holding one section per
 * roll: dice breakdown + outcome details, with that roll's result badge as
 * thumbnail. Repeated rolls (5x3d6+5, /an 3x ...) get one section each, under
 * a header with the expression.
 *
 * Badge convention:
 *   square = summed total, star = successes / hits
 *   green = target reached, red = missed, blue = no target
 *   yellow triangle = complication, skull = disaster
 *
 * Results without a badge (multi-group rolls, simple values, ...) fall back
 * to the classic embed so their display is unchanged.
 */

import {
  AttachmentBuilder,
  ContainerBuilder,
  MessageFlags,
  SectionBuilder,
  TextDisplayBuilder,
  ThumbnailBuilder
} from 'discord.js';
import { renderBadgePng } from './badgeRenderer.js';
import {
  createAnarchyEmbed,
  createEmbedForResult,
  createErrorEmbed,
  DIFFICULTY_LABELS,
  formatAnarchyDie,
  formatDieChain,
  formatDroppedDice,
  formatHitsLine,
  formatModifier,
  FUMBLE_LABELS
} from './embedBuilder.js';

// Discord allows 10 attachments per message: one badge per roll.
const MAX_BADGES = 10;
// Text budget for the rolls, leaving room for the header and footer.
const MAX_TEXT = 3800;
const BADGE_SHINE = 'core-aura';

const ACCENT = {
  blue: 0x3498DB,
  green: 0x2ECC71,
  red: 0xE74C3C
};

//**************************************************
// Badge selection
//**************************************************

function hitsBadge(hits) {
  return { kind: 'star', value: hits.count, tone: hits.count > 0 ? 'green' : 'red' };
}

function genericBadge(result) {
  if (result.hits) return hitsBadge(result.hits);
  return { kind: 'square', value: result.value, tone: 'blue' };
}

function savageBadge(result) {
  if (result.raises) {
    return result.raises.success
      ? { kind: 'star', value: 1 + result.raises.raises, tone: 'green' }
      : { kind: 'star', value: 0, tone: 'red' };
  }
  if (result.hits) return hitsBadge(result.hits);
  return { kind: 'square', value: result.value, tone: 'blue' };
}

function anarchyBadge(result) {
  if (result.isDisaster) return { kind: 'star', value: 0, tone: 'red', mark: 'skull' };
  const mark = result.fumbleLevel === 'critical' ? 'warn2' : result.fumbleLevel === 'minor' ? 'warn' : 'none';
  return { kind: 'star', value: result.successes, tone: result.successes > 0 ? 'green' : 'red', mark };
}

//**************************************************
// Text builders: each returns the section text for one roll
//**************************************************

const code = expression => `\`${expression}\``;

function genericText(heading, result) {
  const kept = result.dice
    .filter(die => die.kept !== false)
    .map(die => formatDieChain(die))
    .join(', ');
  const dropped = formatDroppedDice(result.droppedDice);

  // The badge carries the total (or the hit count), so only the dice remain,
  // plus the hit target when counting hits.
  if (result.hits) {
    return `${heading}\n**[** ${kept} **]**${dropped}\n🎯 ${result.hits.target}`;
  }
  return `${heading}\n**[** ${kept} **]**${formatModifier(result.modifier)}${dropped}`;
}

function savageDieLine(label, die, used) {
  const chain = formatDieChain(die).trimEnd();
  const exploded = die.nextRoll ? ` ${die.total}` : '';
  const name = used ? `**${label}**` : label;
  return `${name}  ${chain}${exploded}`;
}

function savageText(heading, result, badge) {
  const traitUsed = result.usedDie === 'trait';
  const base = traitUsed ? result.traitDie.total : result.wildDie.total;
  // When the badge already shows the total, don't repeat it in the text.
  const total = badge.kind === 'square' ? '' : ` → **${result.value}**`;

  const lines = [
    heading,
    savageDieLine('Trait', result.traitDie, traitUsed),
    savageDieLine('Wild', result.wildDie, !traitUsed),
    `**[** ${base} **]**${formatModifier(result.modifier)}${total} · ${result.usedDie} die`
  ];

  if (result.raises) {
    const tn = result.targetNumber ?? 4;
    const ri = result.raiseInterval ?? 4;
    lines.push(result.raises.success
      ? `🎯 ${tn} | 🪜 ${ri}`
      : `💀 Failure by ${Math.abs(result.raises.margin)} (🎯 ${tn} | 🪜 ${ri})`);
  }
  if (result.hits) lines.push(formatHitsLine(result.hits, false));

  return lines.join('\n');
}

function anarchyTitle(result, expression) {
  const difficulty = DIFFICULTY_LABELS[result.difficulty] || `${result.difficulty} ${result.threshold}+`;
  return `**Anarchy Roll** (${difficulty})\n${code(expression)}`;
}

function anarchyDiceLine(label, dice, threshold, isRisk, successes) {
  const faces = dice.map(v => formatAnarchyDie(v, threshold, isRisk)).join('  ');
  return `${label}  ${faces}  → ${successes}`;
}

function anarchyText(heading, result) {
  const lines = [heading];
  if (result.riskDice.length > 0) {
    lines.push(anarchyDiceLine('Risk', result.riskDice, result.threshold, true, result.riskSuccessCount * 2));
  }
  if (result.normalDice.length > 0) {
    lines.push(anarchyDiceLine('Normal', result.normalDice, result.threshold, false, result.normalSuccessCount));
  }

  if (result.isDisaster) {
    lines.push(`💀 **${FUMBLE_LABELS.disaster}, automatic failure**`);
  } else if (result.fumbleLevel === 'minor' || result.fumbleLevel === 'critical') {
    lines.push(`⚠️ **${FUMBLE_LABELS[result.fumbleLevel]}**`);
  } else if (result.rawFumbleCount > 0) {
    lines.push('Risk Mastered');
  }

  if (result.rawFumbleCount > 0) {
    let fumbles = `-# ${result.rawFumbleCount}× ~~1~~ on risk dice`;
    if (result.riskReduction > 0) {
      fumbles += `, RR${result.riskReduction} → ${result.mitigatedFumbleCount} left`;
    }
    lines.push(fumbles);
  }

  return lines.join('\n');
}

/**
 * Badge + text for one /roll result (generic or Savage Worlds).
 * @returns {{text: string, badge: Object}|null} null when the roll type has no badge
 */
function rollEntry(heading, result) {
  if (result.rollType === 'generic') {
    return { text: genericText(heading, result), badge: genericBadge(result) };
  }
  if (result.rollType === 'savageWild') {
    const badge = savageBadge(result);
    return { text: savageText(heading, result, badge), badge };
  }
  return null;
}

//**************************************************
// Message assembly
//**************************************************

/**
 * Container accent: the shared outcome colour, or blue when rolls disagree.
 */
function accentFor(entries) {
  const tones = new Set(entries.map(entry => entry.badge.tone));
  return tones.size === 1 ? ACCENT[[...tones][0]] ?? ACCENT.blue : ACCENT.blue;
}

/**
 * Build a Components V2 payload: optional header, one section per roll with
 * its badge as thumbnail, optional footer.
 * @param {Object} message
 * @param {string|null} message.header - Text above the rolls
 * @param {Array<{text: string, badge: Object}>} message.entries - One per roll
 * @param {string|null} message.footer - Text below the rolls
 * @returns {Object} Payload for interaction.reply / followUp
 */
function buildBadgeMessage({ header = null, entries, footer = null }) {
  const container = new ContainerBuilder().setAccentColor(accentFor(entries));
  const files = [];

  if (header) container.addTextDisplayComponents(new TextDisplayBuilder().setContent(header));

  entries.forEach(({ text, badge }, index) => {
    const name = `result-${index + 1}.png`;
    files.push(new AttachmentBuilder(renderBadgePng({ ...badge, shine: BADGE_SHINE }), { name }));
    container.addSectionComponents(
      new SectionBuilder()
        .addTextDisplayComponents(new TextDisplayBuilder().setContent(text))
        .setThumbnailAccessory(
          new ThumbnailBuilder().setURL(`attachment://${name}`).setDescription(`Result: ${badge.value}`)
        )
    );
  });

  if (footer) container.addTextDisplayComponents(new TextDisplayBuilder().setContent(footer));

  return {
    components: [container],
    files,
    flags: [MessageFlags.IsComponentsV2]
  };
}

/**
 * Render the badge message, falling back to the classic embed if rendering fails.
 */
function withFallback(build, fallback) {
  try {
    return build();
  } catch (error) {
    console.error('Badge message failed, using embed:', error);
    return { embeds: [fallback()] };
  }
}

/**
 * Badge message for repeated rolls (5x3d6+5, 3xs8t4): one section per roll.
 * @returns {Object|null} null when a roll has no badge or there are too many
 */
function buildRepeatedRollsMessage(expression, result) {
  const { rolls } = result;
  if (rolls.length > MAX_BADGES) return null;

  const entries = rolls.map((roll, index) => rollEntry(`**#${index + 1}**`, roll));
  if (entries.some(entry => entry === null)) return null;
  // Components V2 messages cap the text of all their components at 4000 characters.
  if (entries.reduce((sum, entry) => sum + entry.text.length, 0) > MAX_TEXT) return null;

  // Summing makes sense for totals only, not for success / hit counts.
  const allTotals = entries.every(entry => entry.badge.kind === 'square');
  const footer = allTotals ? `-# Total of all rolls: **${result.value}**` : null;

  return buildBadgeMessage({ header: code(expression), entries, footer });
}

/**
 * Reply payload for one /roll result (single roll or one split group).
 * @param {Object} rollResult - { expression, result, error, isWildDie }
 * @returns {Object} Payload for interaction.reply / followUp
 */
export function buildRollReply(rollResult) {
  if (rollResult.error) return { embeds: [createErrorEmbed(rollResult.error)] };

  const result = rollResult.result;
  const embed = () => createEmbedForResult(rollResult);
  if (rollResult.isWildDie) return { embeds: [embed()] };

  if (result.rollType === 'multiple' && Array.isArray(result.rolls)) {
    // null (no badge possible) keeps the classic embed
    return withFallback(() => buildRepeatedRollsMessage(rollResult.expression, result), embed) ?? { embeds: [embed()] };
  }

  const entry = rollEntry(code(rollResult.expression), result);
  if (entry) return withFallback(() => buildBadgeMessage({ entries: [entry] }), embed);

  // Simple values, other systems: keep the classic embed
  return { embeds: [embed()] };
}

/**
 * Reply payload for a Savage Worlds result shaped like SavageWildRollResult.
 * @param {string} expression - Expression shown to the user
 * @param {Object} result - { value, traitDie, wildDie, usedDie, modifier, targetNumber, raiseInterval, raises, hits }
 * @param {Function} fallbackEmbed - Builds the classic embed if rendering fails
 */
export function buildSavageReply(expression, result, fallbackEmbed) {
  const badge = savageBadge(result);
  return withFallback(
    () => buildBadgeMessage({ entries: [{ text: savageText(code(expression), result, badge), badge }] }),
    fallbackEmbed
  );
}

/**
 * Reply payload for a single Anarchy roll.
 * @param {Object} result - AnarchyRollResult
 * @param {string} expression - Expression shown to the user
 */
export function buildAnarchyReply(result, expression) {
  return withFallback(
    () => buildBadgeMessage({ entries: [{ text: anarchyText(anarchyTitle(result, expression), result), badge: anarchyBadge(result) }] }),
    () => createAnarchyEmbed(result, expression)
  );
}

/**
 * Reply payload for repeated Anarchy rolls (/an 3x ...): one section per roll.
 * @param {Array<Object>} results - AnarchyRollResult per roll (at most 10)
 * @param {string} expression - Expression shown to the user
 * @returns {Object} Payload; falls back to one embed per roll if rendering fails
 */
export function buildAnarchyRepeatedReply(results, expression) {
  try {
    const entries = results.map((result, index) => ({
      text: anarchyText(`**#${index + 1}**`, result),
      badge: anarchyBadge(result)
    }));
    return buildBadgeMessage({ header: anarchyTitle(results[0], expression), entries });
  } catch (error) {
    console.error('Badge message failed, using embeds:', error);
    return {
      embeds: results.map((result, index) =>
        createAnarchyEmbed(result, `${expression} (#${index + 1}/${results.length})`))
    };
  }
}
