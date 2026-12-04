'use client';

import type { ResolvedLayoutColors } from '@lib/color/layoutModes';
import { mix, readableOn } from '@lib/utils/colorMath';

import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import { parseMetricValue, previewStaggerDelay } from './dashboardPreviewData';
import { Sparkline } from './previewSparkline';
import { PreviewIcon, type PreviewIconName } from './previewIcons';
import { StatDelta, tint } from './previewPrimitives';
import { displayStyle, labelStyle, type PreviewFonts } from './previewTypography';
import { useCountUp } from './useCountUp';
import { useTx } from '@/context/I18nContext';

export type DashboardMetric = {
  label: string;
  icon: PreviewIconName;
  value: string;
  trend: string;
  dir: 'up' | 'down';
  trendSlot: 'data1' | 'data2' | 'data3' | 'data4';
  spark: readonly number[];
};

/**
 * One KPI tile. The metric's palette color carries the icon badge, a soft
 * corner glow and the sparkline; the number counts up when the range changes.
 */
export function DashboardMetricCard({
  colors,
  fonts,
  metric,
  index,
  onEditSlot,
}: {
  colors: ResolvedLayoutColors;
  fonts: PreviewFonts;
  metric: DashboardMetric;
  index: number;
  onEditSlot?: PreviewSlotEditHandler;
}) {
  const tx = useTx();
  const color = colors[metric.trendSlot] ?? colors.text;
  const { amount, suffix } = parseMetricValue(metric.value);
  const shown = useCountUp(amount);
  const badge = mix(color, colors.surface, 0.84);
  const badgeInk = readableOn(color, badge, 3);

  return (
    <PreviewSlotTarget
      slot="surface"
      onEditSlot={onEditSlot}
      className="preview-surface preview-lift preview-rise relative isolate flex min-w-0 flex-col overflow-hidden rounded-2xl border p-4"
      style={{ backgroundColor: colors.surface, borderColor: colors.border, animationDelay: previewStaggerDelay(index + 2, 70) }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-12 -z-10 h-32 w-32 rounded-full blur-2xl"
        style={{ background: tint(color, 14) }}
      />
      <div className="flex min-w-0 items-center gap-2.5">
        <PreviewSlotTarget
          slot={metric.trendSlot}
          onEditSlot={onEditSlot}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-xl"
          style={{ backgroundColor: badge, color: badgeInk }}
        >
          <PreviewIcon name={metric.icon} size={15} strokeWidth={2.25} />
        </PreviewSlotTarget>
        <PreviewSlotTarget
          slot="mutedText"
          onEditSlot={onEditSlot}
          className="min-w-0 truncate"
          style={labelStyle(fonts, colors.mutedText)}
        >
          {tx(metric.label)}
        </PreviewSlotTarget>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <PreviewSlotTarget
          slot="text"
          onEditSlot={onEditSlot}
          className="tabular-nums"
          style={{ ...displayStyle(fonts), lineHeight: 1.05 }}
        >
          {Math.round(shown)}
          {suffix}
        </PreviewSlotTarget>
        <StatDelta value={metric.trend} direction={metric.dir} color={color} slot={metric.trendSlot} surfaceHex={colors.surface} onEditSlot={onEditSlot} />
      </div>
      <div className="-mx-4 -mb-4 mt-auto pt-3">
        <Sparkline values={metric.spark} color={color} surfaceHex={colors.surface} height={40} area animated />
      </div>
    </PreviewSlotTarget>
  );
}
