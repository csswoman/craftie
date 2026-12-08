import { clampChroma, formatHex, parse } from 'culori';

function hasTransparency(color: { alpha?: number; mode?: string }): boolean {
  if (color.mode === 'transparent') {
    return true;
  }

  return typeof color.alpha === 'number' && color.alpha < 1;
}

const PERCEPTUAL_MODES = new Set(['oklch', 'oklab', 'lch', 'lab']);

/**
 * Normalizes any opaque CSS color (HEX, oklch(), rgb(), hsl(), named) to uppercase #RRGGBB.
 */
export function normalizeHex(input: string): string {
  if (typeof input !== 'string' || input.trim() === '') {
    throw new Error('Invalid color input: expected a non-empty string');
  }

  const trimmed = input.trim();
  const parsed = parse(trimmed);

  if (parsed === undefined) {
    throw new Error(`Unable to parse color: "${trimmed}"`);
  }

  if (hasTransparency(parsed)) {
    throw new Error(`Unsupported alpha/transparency in color: "${trimmed}"`);
  }

  const gamutSafe = PERCEPTUAL_MODES.has(parsed.mode)
    ? clampChroma(parsed, 'oklch')
    : parsed;

  const hex = formatHex(gamutSafe);

  if (hex === undefined) {
    throw new Error(`Unable to format color as hex: "${trimmed}"`);
  }

  return hex.toUpperCase();
}

/**
 * Parses a color string (HEX, oklch(), rgb(), etc.) to uppercase #RRGGBB, or returns null when invalid.
 */
export function tryParseColorToHex(input: string): string | null {
  try {
    return normalizeHex(input);
  } catch {
    return null;
  }
}

export function isValidOpaqueHex(input: string): boolean {
  try {
    normalizeHex(input);
    return true;
  } catch {
    return false;
  }
}

const STRICT_HEX_PATTERN = /^#[0-9A-Fa-f]{6}$/;

/** True when input is exactly `#RRGGBB` (case-insensitive). */
export function isStrictHex(input: string): boolean {
  return STRICT_HEX_PATTERN.test(input.trim());
}
