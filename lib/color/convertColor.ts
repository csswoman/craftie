import { clampChroma, clampRgb, converter, formatHex, parse } from 'culori';

export const COLOR_FORMATS = ['HEX', 'RGB', 'HSL', 'LCH', 'OKLCH'] as const;

const toRgb = converter('rgb');
const toHsl = converter('hsl');
const toLch = converter('lch');
const toOklch = converter('oklch');
const round = (value: number) => Number(value.toFixed(6));

/** Keep perceptual coordinates intact and gamut-map only the sRGB formats. */
export function convertColor(input: string) {
  const color = parse(input.trim());
  if (!color || (color.alpha ?? 1) !== 1) return null;

  const originalRgb = toRgb(color);
  const channels = [originalRgb.r, originalRgb.g, originalRgb.b];
  if (!channels.every(Number.isFinite)) return null;

  const lch = toLch(color);
  const oklch = toOklch(color);
  if (![lch.l, lch.c, lch.h ?? 0, oklch.l, oklch.c, oklch.h ?? 0].every(Number.isFinite)) return null;

  // Ignore numerical noise at gamut boundaries, especially when adapting LCH white.
  const outsideSrgb = channels.some((channel) => channel < -1e-7 || channel > 1 + 1e-7);
  const rgb = clampRgb(outsideSrgb ? toRgb(clampChroma(color, 'oklch')) : originalRgb);
  const hsl = toHsl(rgb);
  return {
    outsideSrgb,
    values: {
      HEX: formatHex(rgb).toUpperCase(),
      RGB: `rgb(${round(rgb.r * 255)} ${round(rgb.g * 255)} ${round(rgb.b * 255)})`,
      HSL: `hsl(${round(hsl.h ?? 0)} ${round(hsl.s * 100)}% ${round(hsl.l * 100)}%)`,
      LCH: `lch(${round(lch.l)} ${round(lch.c)} ${round(lch.h ?? 0)})`,
      OKLCH: `oklch(${round(oklch.l)} ${round(oklch.c)} ${round(oklch.h ?? 0)})`,
    },
  };
}
