'use client';

import type { ResolvedLayoutColors } from '@lib/color/layoutModes';

import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import {
  contrastTrendGain,
  DASHBOARD_CONTRAST_TREND,
  dashboardRangeLabel,
  type DashboardRange,
} from './dashboardPreviewData';
import { AreaChart } from './previewCharts';
import { StatDelta, tint } from './previewPrimitives';
import { captionStyle, compactBodyStyle, headingStyle, type PreviewFonts } from './previewTypography';
import { useT, useTx } from '@/context/I18nContext';

/** Contrast health over the selected range: the chart redraws whenever the range changes. */
export function DashboardContrastTrend({
  colors,
  fonts,
  range,
  onEditSlot,
}: {
  colors: ResolvedLayoutColors;
  fonts: PreviewFonts;
  range: DashboardRange;
  onEditSlot?: PreviewSlotEditHandler;
}) {
  const tx = useTx();
  const t = useT();
  const series = DASHBOARD_CONTRAST_TREND[range];
  const latest = series.current[series.current.length - 1]!;
  const gain = contrastTrendGain(range);
  const lineColor = colors.data1 ?? colors.primaryAction;
  const compareColor = colors.mutedText;

  const stats = [
    { label: t('ui.DashboardContrastTrend.pares-revisados'), value: '14', slot: 'data1' as const },
    { label: t('ui.DashboardContrastTrend.en-aaa'), value: '6', slot: 'data2' as const },
    { label: t('ui.DashboardContrastTrend.por-ajustar'), value: '2', slot: 'data3' as const },
  ];

  return (
    <PreviewSlotTarget
      slot="surface"
      onEditSlot={onEditSlot}
      className="preview-surface flex h-full min-w-0 flex-col rounded-2xl border p-5 @min-[900px]/dashboard:p-6"
      style={{ backgroundColor: colors.surface, borderColor: colors.border }}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} style={headingStyle(fonts)}>{t('ui.DashboardContrastTrend.salud-del-contraste')}</PreviewSlotTarget>
          <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} className="mt-1.5" style={compactBodyStyle(fonts, colors.mutedText)}>
            {t('ui.DashboardContrastTrend.pares-que-cumplen-aa', { value: tx(dashboardRangeLabel(range)) })}
          </PreviewSlotTarget>
        </div>
        <div className="flex items-center gap-2">
          <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} className="tabular-nums" style={headingStyle(fonts)}>{latest}%</PreviewSlotTarget>
          <StatDelta value={`${gain} pts`} direction="up" color={colors.success} slot="success" surfaceHex={colors.surface} onEditSlot={onEditSlot} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2" style={captionStyle(fonts, colors.mutedText)}>
        <span className="inline-flex items-center gap-2">
          <PreviewSlotTarget slot="data1" onEditSlot={onEditSlot} className="h-2 w-5 rounded-full" style={{ backgroundColor: lineColor }} />
          {t('ui.DashboardContrastTrend.este-periodo')}
        </span>
        <span className="inline-flex items-center gap-2">
          <PreviewSlotTarget
            slot="mutedText"
            onEditSlot={onEditSlot}
            className="h-0 w-5 border-t-2 border-dashed"
            style={{ borderColor: compareColor }}
          />
          {t('ui.DashboardContrastTrend.periodo-anterior')}
        </span>
      </div>

      <PreviewSlotTarget key={range} slot="data1" onEditSlot={onEditSlot} className="relative mt-3 min-h-[11rem] flex-1 [&>svg]:absolute [&>svg]:inset-0 [&>svg]:h-full">
        <AreaChart
          values={series.current}
          compareValues={series.previous}
          compareColor={compareColor}
          color={lineColor}
          surfaceHex={colors.surface}
          height={180}
        />
      </PreviewSlotTarget>

      <PreviewSlotTarget
        slot="divider"
        onEditSlot={onEditSlot}
        className="mt-4 grid grid-cols-3 gap-3 border-t pt-4"
        style={{ borderColor: colors.divider }}
      >
        {stats.map((stat) => (
          <div key={stat.label} className="flex min-w-0 flex-col">
            <div className="flex items-baseline gap-1.5">
              <PreviewSlotTarget
                slot={stat.slot}
                onEditSlot={onEditSlot}
                className="h-2 w-2 shrink-0 translate-y-px rounded-full"
                style={{ backgroundColor: colors[stat.slot], boxShadow: `0 0 0 3px ${tint(colors[stat.slot] ?? lineColor, 22)}` }}
              />
              <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} className="min-w-0 text-pretty" style={captionStyle(fonts, colors.mutedText)}>
                {stat.label}
              </PreviewSlotTarget>
            </div>
            <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} className="mt-auto pt-1.5 tabular-nums" style={headingStyle(fonts)}>
              {stat.value}
            </PreviewSlotTarget>
          </div>
        ))}
      </PreviewSlotTarget>
    </PreviewSlotTarget>
  );
}
