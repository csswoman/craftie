/** Pure SVG path helpers shared by the preview charts. */

export function toPoints(
  values: readonly number[],
  width: number,
  height: number,
  pad: number,
  rangeOverride?: { min: number; max: number },
): [number, number][] {
  const max = rangeOverride?.max ?? Math.max(...values);
  const min = rangeOverride?.min ?? Math.min(...values);
  const range = max - min || 1;

  return values.map((value, index) => {
    const x = values.length === 1 ? width / 2 : (index / (values.length - 1)) * width;
    const y = height - pad - ((value - min) / range) * (height - pad * 2);
    return [x, y];
  });
}

export function smoothPath(points: [number, number][]): string {
  if (points.length < 2) {
    return points.length === 1 ? `M${points[0]![0]},${points[0]![1]}` : '';
  }

  let d = `M${points[0]![0].toFixed(1)},${points[0]![1].toFixed(1)}`;

  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i]!;
    const p1 = points[i]!;
    const p2 = points[i + 1]!;
    const p3 = points[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }

  return d;
}
