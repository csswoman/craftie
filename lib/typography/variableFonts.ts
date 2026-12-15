export type FontAxis = { tag: string; min: number; max: number; defaultValue: number };

export function parseFontAxes(value: unknown): FontAxis[] {
  if (!Array.isArray(value)) return [];
  return value.filter((axis): axis is FontAxis => axis !== null && typeof axis === 'object' &&
    typeof axis.tag === 'string' && /^[A-Za-z0-9]{4}$/.test(axis.tag) &&
    Number.isFinite(axis.min) && Number.isFinite(axis.max) && Number.isFinite(axis.defaultValue) &&
    axis.min < axis.max && axis.defaultValue >= axis.min && axis.defaultValue <= axis.max);
}

export function buildVariableFontUrl(family: string, axes: FontAxis[]): string {
  const ordered = [...axes].sort((a, b) => a.tag.localeCompare(b.tag, 'en-US'));
  const tags = ordered.map(({ tag }) => tag).join(',');
  const ranges = ordered.map(({ min, max }) => `${min}..${max}`).join(',');
  return `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:${tags}@${ranges}&display=swap`;
}
