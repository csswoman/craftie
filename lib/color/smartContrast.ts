import {
  adjustLightnessForContrast,
  contrastRatio,
  hexToOklchChannels,
  oklchChannelsToHex,
} from '../utils/colorMath';

export function deltaEOK(hexA: string, hexB: string): number {
  const a = hexToOklchChannels(hexA);
  const b = hexToOklchChannels(hexB);
  const angle = (a.h - b.h) * Math.PI / 180;
  return Math.sqrt((a.l - b.l) ** 2 + (a.c - b.c) ** 2 + 4 * a.c * b.c * Math.sin(angle / 2) ** 2);
}

/** Explore nearby color profiles, keeping neutral colors neutral. */
export function nearbyColorProfiles(hex: string): { c: number; h: number }[] {
  const { c, h } = hexToOklchChannels(hex);
  if (c < 0.02) return [];
  return [
    { c, h: h - 12 },
    { c, h: h + 12 },
    { c: c * 0.8, h },
    { c: c * 1.2, h },
    { c: c * 0.9, h: h - 8 },
    { c: c * 0.9, h: h + 8 },
  ].map((profile) => ({ ...profile, h: (profile.h + 360) % 360 }));
}

export function suggestSmartContrastColor(hex: string, against: string, target: number): string | null {
  if (contrastRatio(hex, against) >= target) return hex;
  const { l } = hexToOklchChannels(hex);
  const seeds = [hex, ...nearbyColorProfiles(hex).map(({ c, h }) => oklchChannelsToHex(l, c, h))];
  let best: string | null = null;
  let bestDistance = Infinity;

  for (const seed of new Set(seeds)) {
    const candidate = adjustLightnessForContrast(seed, against, target);
    if (contrastRatio(candidate, against) < target) continue;
    const distance = deltaEOK(hex, candidate);
    if (distance >= bestDistance) continue;
    best = candidate;
    bestDistance = distance;
  }

  return best;
}

export function contrastColorChanges(from: string, to: string) {
  const a = hexToOklchChannels(from);
  const b = hexToOklchChannels(to);
  return {
    lightness: Math.round((b.l - a.l) * 100),
    chroma: Math.round((b.c - a.c) * 1000) / 1000,
    hue: Math.min(a.c, b.c) < 0.02 ? 0 : Math.round(((b.h - a.h + 540) % 360) - 180),
  };
}
