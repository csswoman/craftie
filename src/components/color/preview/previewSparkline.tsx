import { useId } from 'react';

import { smoothPath, toPoints } from './previewChartPaths';
import { vividFill } from './previewColor';

export function Sparkline({
  values,
  color,
  surfaceHex,
  height = 30,
  area = false,
  animated = false,
}: {
  values: readonly number[];
  color: string;
  surfaceHex: string;
  height?: number;
  /** Fill a soft gradient under the line. */
  area?: boolean;
  /** Reveal the line left to right on mount. */
  animated?: boolean;
}) {
  const gradientId = useId();
  // A lighter touch than solid fills — enough lift to read as "your palette, brighter".
  const vivid = vividFill(color, surfaceHex, 0.25);
  const points = toPoints(values, 100, height, 4);
  const path = smoothPath(points);
  const last = points[points.length - 1]!;

  return (
    <svg
      viewBox={`0 0 100 ${height}`}
      width="100%"
      height={height}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={animated ? 'preview-reveal' : undefined}
    >
      {area ? (
        <>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={vivid} stopOpacity={0.28} />
              <stop offset="100%" stopColor={vivid} stopOpacity={0} />
            </linearGradient>
          </defs>
          <path d={`${path} L100,${height} L0,${height} Z`} fill={`url(#${gradientId})`} />
        </>
      ) : null}
      <path
        d={path}
        fill="none"
        stroke={vivid}
        strokeWidth={2.25}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <circle cx={last[0]} cy={last[1]} r={2.6} fill={vivid} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
