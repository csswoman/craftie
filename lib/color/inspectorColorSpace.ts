import { converter } from 'culori';

const rgb = converter('rgb');
const hsl = converter('hsl');
const lch = converter('lch');
const oklch = converter('oklch');

export const INSPECTOR_COLOR_SPACES = ['oklch', 'lch', 'hsl', 'rgb'] as const;
export type InspectorColorSpace = typeof INSPECTOR_COLOR_SPACES[number];

const rounded = (value: number) => Number(value.toFixed(5));

export function formatInspectorColor(hex: string, space: InspectorColorSpace): string {
  const color = rgb(hex);
  if (!color) return hex;

  if (space === 'rgb') {
    const { r, g, b } = color;
    return `rgb(${Math.round(r * 255)} ${Math.round(g * 255)} ${Math.round(b * 255)})`;
  }

  if (space === 'hsl') {
    const { h, s, l } = hsl(color);
    return `hsl(${rounded(h ?? 0)} ${rounded(s * 100)}% ${rounded(l * 100)}%)`;
  }

  const { l, c, h } = space === 'oklch' ? oklch(color) : lch(color);
  return `${space}(${rounded(l)} ${rounded(c)} ${rounded(h ?? 0)})`;
}
