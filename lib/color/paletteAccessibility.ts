import { buildContrastMatrix } from './contrastMatrix';

export const MAX_PALETTE_COLORS = 16;

export function parseHexPalette(input: string) {
  const tokens = input.trim().split(/[\s,;]+/).filter(Boolean);
  const colors = new Set<string>();

  for (const token of tokens) {
    const digits = token.replace(/^#/, '');
    if (!/^(?:[\da-f]{3}|[\da-f]{6})$/i.test(digits)) {
      return { error: 'invalid', token } as const;
    }
    const expanded = digits.length === 3 ? [...digits].map((digit) => digit.repeat(2)).join('') : digits;
    colors.add(`#${expanded.toUpperCase()}`);
    if (colors.size > MAX_PALETTE_COLORS) return { error: 'limit' } as const;
  }

  if (colors.size < 2) return { error: 'minimum' } as const;
  return { colors: [...colors] };
}

export function scorePaletteAccessibility(colors: string[]) {
  const pairs = buildContrastMatrix(colors, colors).flatMap((row, index) => row.slice(index + 1));
  const aaa = pairs.filter(({ mark }) => mark === 'AAA').length;
  const aa = pairs.filter(({ mark }) => mark === 'AAA' || mark === 'AA').length;
  const largeOnly = pairs.filter(({ mark }) => mark === 'AA18').length;

  return {
    total: pairs.length,
    score: pairs.length ? Math.round((aa / pairs.length) * 100) : null,
    aa,
    aaa,
    largeOnly,
    fail: pairs.length - aa - largeOnly,
  };
}
