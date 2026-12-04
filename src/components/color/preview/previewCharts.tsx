import { useId } from 'react';

import type { UiLayoutSlot } from '@lib/color/layoutModes';

import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import { smoothPath, toPoints } from './previewChartPaths';
import { vividFill } from './previewColor';
import { tint } from './previewPrimitives';
import { useTx } from '@/context/I18nContext';

export type ChartSeries = {
  label: string;
  value: number;
  display?: string;
  color: string;
  slot: UiLayoutSlot;
};

export function AreaChart({
  values,
  color,
  surfaceHex,
  height = 132,
  compareValues,
  compareColor,
}: {
  values: number[];
  color: string;
  surfaceHex: string;
  height?: number;
  compareValues?: number[];
  compareColor?: string;
}) {
  const gradientId = useId();
  // Bright fill under the line for pop; the line itself gets a lighter touch so
  // it reads as the palette's color, only brighter.
  const vivid = vividFill(color, surfaceHex);
  const vividLine = vividFill(color, surfaceHex, 0.25);
  const width = 100;
  const sharedRange = compareValues?.length
    ? {
        min: Math.min(...values, ...compareValues),
        max: Math.max(...values, ...compareValues),
      }
    : undefined;
  const points = toPoints(values, width, height, 12, sharedRange);
  const line = smoothPath(points);
  const area = `${line} L${width},${height} L0,${height} Z`;
  const compareLine =
    compareValues && compareValues.length > 1
      ? smoothPath(toPoints(compareValues, width, height, 12, sharedRange))
      : null;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={vivid} stopOpacity={0.32} />
          <stop offset="100%" stopColor={vivid} stopOpacity={0} />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((fraction) => (
        <line
          key={fraction}
          x1="0"
          x2={width}
          y1={height * fraction}
          y2={height * fraction}
          stroke={tint(color, 12)}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {compareLine ? (
        <path
          d={compareLine}
          fill="none"
          stroke={compareColor ?? tint(color, 40)}
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="3 3"
          vectorEffect="non-scaling-stroke"
          opacity={0.7}
        />
      ) : null}
      <path d={area} fill={`url(#${gradientId})`} />
      <path
        d={line}
        className="preview-reveal"
        fill="none"
        stroke={vividLine}
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function DonutChart({
  segments,
  centerLabel,
  centerValue,
  surfaceHex,
  size = 148,
}: {
  segments: ChartSeries[];
  centerLabel: string;
  centerValue: string;
  surfaceHex: string;
  size?: number;
}) {
  const tx = useTx();
  const stroke = size * 0.14;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((sum, item) => sum + item.value, 0) || 1;
  const arcs = segments.reduce<{ items: Array<{ label: string; color: string; length: number; offset: number }>; cumulative: number }>(
    (acc, segment) => {
      const fraction = segment.value / total;
      const length = Math.max(fraction * circumference - 2.5, 0);
      const item = { label: segment.label, color: vividFill(segment.color, surfaceHex), length, offset: -acc.cumulative };
      return { items: [...acc.items, item], cumulative: acc.cumulative + fraction * circumference };
    },
    { items: [], cumulative: 0 },
  ).items;

  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="preview-rise -rotate-90" aria-hidden="true">
        {arcs.map((arc) => (
          <circle
            key={arc.label}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={arc.color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${arc.length} ${circumference - arc.length}`}
            strokeDashoffset={arc.offset}
          />
        ))}
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center">
        <span className="text-[0.75rem] uppercase tracking-wide opacity-60">{tx(centerLabel)}</span>
        <span className="text-[1.25rem] leading-none" style={{ fontFamily: 'var(--font-heading)', fontWeight: 'var(--weight-heading)' }}>{tx(centerValue)}</span>
      </div>
    </div>
  );
}

export function DataLegend({
  segments,
  onEditSlot,
  interactive = false,
}: {
  segments: ChartSeries[];
  onEditSlot?: PreviewSlotEditHandler;
  interactive?: boolean;
}) {
  const tx = useTx();
  return (
    <div className="space-y-2.5">
      {segments.map((segment) => (
        <div
          key={segment.label}
          className={`group flex items-center justify-between gap-3 rounded-lg px-2 py-1 text-[0.75rem] transition-colors duration-200 ${interactive ? 'hover:bg-(--legend-hover)' : ''}`}
          style={{ ['--legend-hover' as string]: tint(segment.color, 12) }}
        >
          <span className="flex min-w-0 items-center gap-2">
            <PreviewSlotTarget
              slot={segment.slot}
              onEditSlot={onEditSlot}
              className="h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-125"
              style={{ backgroundColor: segment.color }}
            />
            <span className="truncate">{tx(segment.label)}</span>
          </span>
          <span className="shrink-0 tabular-nums opacity-70">{segment.display ?? segment.value}</span>
        </div>
      ))}
    </div>
  );
}
