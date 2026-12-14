/**
 * Result badge renderer
 *
 * Draws the big result icon shown under the dice thumbnail:
 * - square: a summed total (blue = no target, green = target reached, red = missed)
 * - star:   a success / hit count (same colours)
 * Marks: 'warn' / 'warn2' add a yellow complication triangle (! / !!),
 *        'skull' replaces the number (Anarchy disaster).
 *
 * SVG is rasterised to PNG with resvg, using the bundled Russo One font (OFL).
 */

import { Resvg } from '@resvg/resvg-js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const FONT_FILE = join(__dirname, 'fonts', 'RussoOne-Regular.ttf');

const BADGE_PX = 256;

// [fill, ring, ink, inkStroke]
const TONES = {
  blue: ['#2A6FA8', '#6CB4EE', '#FFFFFF', '#123553'],
  green: ['#1F8A4C', '#6FDC9C', '#FFFFFF', '#0B3D20'],
  red: ['#B83234', '#F28B82', '#FFFFFF', '#4F1011']
};

const STAR = 'M64 6L84 40.5L123 48.8L96.3 78.5L100.4 118.2L64 102L27.6 118.2L31.7 78.5L5 48.8L44 40.5Z';

const SHAPES = {
  square: 'M26 8H102A18 18 0 0 1 120 26V102A18 18 0 0 1 102 120H26A18 18 0 0 1 8 102V26A18 18 0 0 1 26 8Z',
  star: STAR
};

// Font sizes by number of characters (1, 2, 3, 4+)
const FONT_SIZES = {
  square: [64, 56, 42, 34],
  star: [50, 44, 34, 28]
};

const scaled = (scale, cx = 64, cy = 68) =>
  `translate(${cx} ${cy}) scale(${scale}) translate(${-cx} ${-cy})`;

function escapeXml(text) {
  return String(text).replace(/[<>&"']/g, ch => `&#${ch.charCodeAt(0)};`);
}

/**
 * Build the badge SVG markup.
 * @param {Object} badge
 * @param {'square'|'star'} badge.kind
 * @param {string|number} badge.value - Number shown in the badge
 * @param {'blue'|'green'|'red'} badge.tone
 * @param {'none'|'warn'|'warn2'|'skull'} [badge.mark]
 * @param {'none'|'core'|'rim'|'aura'|'core-aura'|'rim-aura'} [badge.shine] - Yellow shine on green/red stars
 * @returns {string} SVG document
 */
export function buildBadgeSvg({ kind = 'square', value = '', tone = 'blue', mark = 'none', shine = 'core-aura' }) {
  const shape = SHAPES[kind] || SHAPES.square;
  let [fill, ring, ink, inkStroke] = TONES[tone] || TONES.blue;
  const text = String(value);

  const shiny = kind === 'star' && (tone === 'green' || tone === 'red');
  const core = shiny && (shine === 'core' || shine === 'core-aura');
  const aura = shiny && tone === 'green' && (shine === 'aura' || shine === 'core-aura' || shine === 'rim-aura');
  if (shiny && (shine === 'rim' || shine === 'rim-aura')) ring = '#F5C542';

  const sizes = FONT_SIZES[kind] || FONT_SIZES.square;
  const fontSize = sizes[Math.max(1, Math.min(text.length, 4)) - 1];
  const textY = kind === 'star' ? 72 : 64;
  const skull = mark === 'skull';
  const warn = mark === 'warn' || mark === 'warn2';

  const parts = [];

  if (aura) {
    parts.push(
      `<path d="${STAR}" fill="#FFD54A" opacity="0.22" transform="${scaled(1.2)}"/>`,
      `<path d="${STAR}" fill="#FFD54A" opacity="0.35" transform="${scaled(1.11)}"/>`
    );
  }

  parts.push(`<path d="${shape}" fill="${fill}" stroke="${ring}" stroke-width="6" stroke-linejoin="round"/>`);

  if (core) {
    parts.push(
      `<path d="${STAR}" fill="#FFD54A" opacity="0.5" transform="${scaled(0.62)}"/>`,
      `<path d="${STAR}" fill="#FFF0A8" opacity="0.75" transform="${scaled(0.38)}"/>`
    );
  }

  // Inner bevel line
  parts.push(`<path d="${shape}" fill="none" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="2" stroke-linejoin="round" transform="${scaled(0.8, 64, 66)}"/>`);

  if (skull) {
    const skullY = kind === 'star' ? 70 : 64;
    parts.push(
      `<g transform="translate(64 ${skullY}) scale(0.8) translate(-64 -63)">`,
      '<path d="M64 38C47 38 38 50 38 63C38 71 42 77 48 79V88H80V79C86 77 90 71 90 63C90 50 81 38 64 38Z" fill="#FFFFFF" stroke="#4F1011" stroke-width="3" stroke-linejoin="round"/>',
      '<circle cx="53" cy="63" r="7" fill="#4F1011"/>',
      '<circle cx="75" cy="63" r="7" fill="#4F1011"/>',
      '<path d="M64 70L59 78H69Z" fill="#4F1011"/>',
      '<path d="M58 81V88M64 81V88M70 81V88" stroke="#4F1011" stroke-width="2.5"/>',
      '</g>'
    );
  } else {
    parts.push(
      `<text x="64" y="${textY}" text-anchor="middle" dominant-baseline="central" font-family="Russo One" font-size="${fontSize}" fill="${ink}" stroke="${inkStroke}" stroke-width="6" stroke-linejoin="round" paint-order="stroke">${escapeXml(text)}</text>`
    );
  }

  if (warn) {
    const label = mark === 'warn2' ? '!!' : '!';
    parts.push(
      '<path d="M106 1L128 37H84Z" fill="#F5C542" stroke="#2B2D31" stroke-width="4" stroke-linejoin="round"/>',
      `<text x="106" y="25" text-anchor="middle" dominant-baseline="central" font-family="Russo One" font-size="17" fill="#3A2400">${label}</text>`
    );
  }

  // The viewBox is padded so the aura (scaled star) is not clipped.
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -8 144 144" width="${BADGE_PX}" height="${BADGE_PX}">${parts.join('')}</svg>`;
}

/**
 * Render a badge to PNG.
 * @param {Object} badge - See buildBadgeSvg
 * @returns {Buffer} PNG bytes
 */
export function renderBadgePng(badge) {
  const resvg = new Resvg(buildBadgeSvg(badge), {
    fitTo: { mode: 'width', value: BADGE_PX },
    font: {
      fontFiles: [FONT_FILE],
      loadSystemFonts: false,
      defaultFontFamily: 'Russo One'
    }
  });
  return resvg.render().asPng();
}
