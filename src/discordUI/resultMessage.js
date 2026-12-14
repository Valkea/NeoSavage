/**
 * Result messages with a rendered result badge (Discord Components V2)
 *
 * Layout: one container (accent colour = outcome) with two sections:
 *   1. expression + dice breakdown, with the random dice icon as thumbnail
 *   2. outcome details, with the result badge as thumbnail
 *
 * Badge convention:
 *   square = summed total, star = successes / hits
 *   green = target reached, red = missed, blue = no target
 *   yellow triangle = complication, skull = disaster
 *
 * Results without a badge (multi rolls, simple values, ...) fall back to the
 * classic embed so their display is unchanged.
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
  FUMBLE_LABELS,
  getRandomDiceIcon
} from './embedBuilder.js';

const BADGE_FILE = 'result.png';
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
// Text builders (one string per section)
//**************************************************

function genericTexts(expression, result) {
  const kept = result.dice
    .filter(die => die.kept !== false)
    .map(die => formatDieChain(die))
    .join(', ');
  const dropped = formatDroppedDice(result.droppedDice);

  if (result.hits) {
    const { count, target } = result.hits;
    const details = count > 0 ? `**Hits** ( 🎯 ${target} )` : `❌ No hit ( 🎯 ${target} )`;
    return [`\`${expression}\`\n**[** ${kept} **]**${dropped}`, details];
  }

  return [`\`${expression}\`\n**[** ${kept} **]**${formatModifier(result.modifier)}${dropped}`, 'Total'];
}

function savageDieLine(label, die, used) {
  const chain = formatDieChain(die).trimEnd();
  const exploded = die.nextRoll ? ` ${die.total}` : '';
  const name = used ? `**${label}**` : label;
  return `${name}  ${chain}${exploded}`;
}

function savageTexts(expression, result, badge) {
  const traitUsed = result.usedDie === 'trait';
  const diceBlock = [
    `\`${expression}\``,
    savageDieLine('Trait', result.traitDie, traitUsed),
    savageDieLine('Wild', result.wildDie, !traitUsed)
  ].join('\n');

  const base = traitUsed ? result.traitDie.total : result.wildDie.total;
  // When the badge already shows the total, don't repeat it in the text.
  const total = badge.kind === 'square' ? '' : ` → **${result.value}**`;
  const lines = [`**[** ${base} **]**${formatModifier(result.modifier)}${total} · ${result.usedDie} die`];

  if (result.raises) {
    const tn = result.targetNumber ?? 4;
    const ri = result.raiseInterval ?? 4;
    lines.push(result.raises.success
      ? `🎯 ${tn} | 🪜 ${ri}`
      : `💀 Failure by ${Math.abs(result.raises.margin)} (🎯 ${tn} | 🪜 ${ri})`);
  }
  if (result.hits) lines.push(formatHitsLine(result.hits, false));

  return [diceBlock, lines.join('\n')];
}

function anarchyDiceLine(label, dice, threshold, isRisk, successes) {
  const faces = dice.map(v => formatAnarchyDie(v, threshold, isRisk)).join('  ');
  return `${label}  ${faces}  → ${successes}`;
}

function anarchyTexts(expression, result) {
  const difficulty = DIFFICULTY_LABELS[result.difficulty] || `${result.difficulty} ${result.threshold}+`;
  const diceLines = [`**Anarchy Roll** (${difficulty})`, `\`${expression}\``];
  if (result.riskDice.length > 0) {
    diceLines.push(anarchyDiceLine('Risk', result.riskDice, result.threshold, true, result.riskSuccessCount * 2));
  }
  if (result.normalDice.length > 0) {
    diceLines.push(anarchyDiceLine('Normal', result.normalDice, result.threshold, false, result.normalSuccessCount));
  }

  const details = [];
  if (result.isDisaster) {
    details.push(`💀 **${FUMBLE_LABELS.disaster}, automatic failure**`);
  } else if (result.fumbleLevel === 'minor' || result.fumbleLevel === 'critical') {
    details.push(`⚠️ **${FUMBLE_LABELS[result.fumbleLevel]}**`);
  } else if (result.rawFumbleCount > 0) {
    details.push('Risk Mastered');
  } else {
    details.push(result.successes > 0 ? 'Successes' : 'No success');
  }

  if (result.rawFumbleCount > 0) {
    let fumbles = `-# ${result.rawFumbleCount}× ~~1~~ on risk dice`;
    if (result.riskReduction > 0) {
      fumbles += `, RR${result.riskReduction} → ${result.mitigatedFumbleCount} left`;
    }
    details.push(fumbles);
  }

  return [diceLines.join('\n'), details.join('\n')];
}

//**************************************************
// Message assembly
//**************************************************

/**
 * Build a Components V2 payload from section texts and a badge.
 * @returns {Object} Payload for interaction.reply / followUp
 */
function buildBadgeMessage([diceText, detailsText], badge) {
  const png = renderBadgePng({ ...badge, shine: BADGE_SHINE });

  const diceSection = new SectionBuilder()
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(diceText))
    .setThumbnailAccessory(new ThumbnailBuilder().setURL(getRandomDiceIcon().url));

  const resultSection = new SectionBuilder()
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(detailsText))
    .setThumbnailAccessory(
      new ThumbnailBuilder().setURL(`attachment://${BADGE_FILE}`).setDescription(`Result: ${badge.value}`)
    );

  const container = new ContainerBuilder()
    .setAccentColor(ACCENT[badge.tone] ?? ACCENT.blue)
    .addSectionComponents(diceSection, resultSection);

  return {
    components: [container],
    files: [new AttachmentBuilder(png, { name: BADGE_FILE })],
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
 * Reply payload for one /roll result (single roll or one split group).
 * @param {Object} rollResult - { expression, result, error, isWildDie }
 * @returns {Object} Payload for interaction.reply / followUp
 */
export function buildRollReply(rollResult) {
  if (rollResult.error) return { embeds: [createErrorEmbed(rollResult.error)] };

  const result = rollResult.result;
  const embed = () => createEmbedForResult(rollResult);

  if (!rollResult.isWildDie && result.rollType === 'generic') {
    const badge = genericBadge(result);
    return withFallback(() => buildBadgeMessage(genericTexts(rollResult.expression, result), badge), embed);
  }
  if (!rollResult.isWildDie && result.rollType === 'savageWild') {
    return buildSavageReply(rollResult.expression, result, embed);
  }

  // Multi rolls, simple values, other systems: keep the classic embed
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
  return withFallback(() => buildBadgeMessage(savageTexts(expression, result, badge), badge), fallbackEmbed);
}

/**
 * Reply payload for a single Anarchy roll.
 * @param {Object} result - AnarchyRollResult
 * @param {string} expression - Expression shown to the user
 */
export function buildAnarchyReply(result, expression) {
  return withFallback(
    () => buildBadgeMessage(anarchyTexts(expression, result), anarchyBadge(result)),
    () => createAnarchyEmbed(result, expression)
  );
}
