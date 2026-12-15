import { tryParseColorToHex } from './normalizeHex';

export function getPaletteGradients(colors: readonly string[]) {
  const stops = [...new Set(colors.map(tryParseColorToHex).filter(Boolean))];
  if (stops.length < 2) return [];

  return [
    { type: 'linear', preamble: '135deg' },
    { type: 'radial', preamble: 'circle at 30% 30%' },
  ].map(({ type, preamble }) => ({
    type,
    css: `${type}-gradient(${preamble} in oklab, ${stops.join(', ')})`,
    fallback: `${type}-gradient(${preamble}, ${stops.join(', ')})`,
  }));
}
