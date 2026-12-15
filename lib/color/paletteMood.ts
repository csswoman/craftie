import { hexToOklchChannels } from '../utils/colorMath';
import { tryParseColorToHex } from './normalizeHex';

const hueFamilies = [
  [45, 'intensity'], [85, 'warmth'], [115, 'optimism'], [165, 'freshness'],
  [220, 'balance'], [285, 'calm'], [335, 'imagination'], [360, 'intensity'],
] as const;

function describeColor(hex: string) {
  const { l, c, h } = hexToOklchChannels(hex);
  const family = hueFamilies.find(([limit]) => h < limit)?.[1] ?? 'intensity';
  const mood = c < 0.025
    ? l < 0.45 ? 'restraint' : 'simplicity'
    : family;
  const tone = l < 0.43 ? 'deep' : c >= 0.16 ? 'vivid' : l >= 0.78 ? 'light' : 'muted';
  return { hex, mood, tone } as const;
}

/** An editorial reading of the swatches, with equal weight per distinct color. */
export function analyzePaletteMood(colors: readonly string[]) {
  const unique = new Set(colors.map(tryParseColorToHex));
  unique.delete(null);
  const swatches = [...unique].flatMap((hex) => hex === null ? [] : [describeColor(hex)]);
  const counts = new Map<(typeof swatches)[number]['mood'], number>();
  for (const { mood } of swatches) counts.set(mood, (counts.get(mood) ?? 0) + 1);
  const moods = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([mood]) => mood);
  return { swatches, moods };
}
