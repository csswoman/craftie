'use client';

import { useState } from 'react';

import type { ResolvedLayoutColors } from '@lib/color/layoutModes';

import { DashboardAsidePanels } from './DashboardAsidePanels';
import { DashboardContrastTrend } from './DashboardContrastTrend';
import { DashboardMetricCard } from './DashboardMetricCard';
import { DashboardPaletteHero } from './DashboardPaletteHero';
import { DashboardSidebar } from './DashboardSidebar';
import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import {
  buildDashboardActivity,
  DASHBOARD_METRICS,
  DASHBOARD_RANGES,
  getStudioGreeting,
  previewStaggerDelay,
  STUDIO_SUBTITLE,
  type DashboardRange,
} from './dashboardPreviewData';
import { vividFill } from './previewColor';
import { SegmentedControl, tint } from './previewPrimitives';
import {
  bodyStyle,
  buttonStyle,
  DEFAULT_PREVIEW_FONTS,
  displayStyle,
  type PreviewFonts,
  previewRootTypeStyle,
} from './previewTypography';
import { useT, useTx } from '@/context/I18nContext';

export const DASHBOARD_VISUAL_SLOTS = [
  'appBackground',
  'chrome',
  'surface',
  'surfaceElevated',
  'text',
  'mutedText',
  'border',
  'divider',
  'primaryAction',
  'primaryActionText',
  'accent',
  'success',
  'brand1',
  'brand2',
  'brand3',
  'brand4',
  'brand5',
  'brand6',
  'data1',
  'data2',
  'data3',
  'data4',
] as const;

export const DASHBOARD_CONTAINER_CLASS = 'preview-root @container/dashboard';

const AURORA = [
  { slot: 'brand1', className: '-right-16 -top-24 h-64 w-64', drift: ['-28px', '18px', '16s'] },
  { slot: 'brand2', className: 'right-48 -top-28 h-56 w-56', drift: ['24px', '22px', '19s'] },
  { slot: 'brand3', className: 'right-20 top-10 h-40 w-40', drift: ['-18px', '-14px', '13s'] },
] as const;

/** Ambient palette glow behind the header's right side — decoration, kept clear of the greeting text. */
function DashboardAurora({ colors }: { colors: ResolvedLayoutColors }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 overflow-hidden">
      {AURORA.map(({ slot, className, drift }) => (
        <span
          key={slot}
          className={`preview-drift absolute rounded-full blur-3xl ${className}`}
          style={{
            background: tint(colors[slot], 18),
            ['--drift-x' as string]: drift[0],
            ['--drift-y' as string]: drift[1],
            ['--drift-dur' as string]: drift[2],
          }}
        />
      ))}
    </div>
  );
}

export function DashboardLayoutPreview({ colors, fonts = DEFAULT_PREVIEW_FONTS, onEditSlot }: {
  colors: ResolvedLayoutColors;
  fonts?: PreviewFonts;
  onEditSlot?: PreviewSlotEditHandler;
}) {
  const tx = useTx();
  const t = useT();
  const [range, setRange] = useState<DashboardRange>('30d');
  const greeting = getStudioGreeting(new Date().getHours());
  const primaryFill = vividFill(colors.primaryAction, colors.surface);
  const onPrimaryFill = colors.primaryActionText;
  const activity = buildDashboardActivity(colors);

  return (
    <PreviewSlotTarget
      slot="appBackground"
      onEditSlot={onEditSlot}
      className={`${DASHBOARD_CONTAINER_CLASS} min-w-0 w-full overflow-hidden`}
      style={{ backgroundColor: colors.appBackground, color: colors.text, ...previewRootTypeStyle() }}
    >
      <div className="flex min-h-[36rem] min-w-0">
        <DashboardSidebar
          colors={colors}
          fonts={fonts}
          primaryFill={primaryFill}
          onPrimaryFill={onPrimaryFill}
          onEditSlot={onEditSlot}
        />

        <main className="relative isolate min-w-0 flex-1 p-6 @min-[900px]/dashboard:px-8 @min-[900px]/dashboard:py-7">
          <DashboardAurora colors={colors} />
          <header
            className="preview-rise flex flex-wrap items-start justify-between gap-x-6 gap-y-5"
            style={{ animationDelay: previewStaggerDelay(0) }}
          >
            <div className="min-w-0 max-w-[42ch]">
              <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} style={{ ...displayStyle(fonts), textWrap: 'balance' }}>
                {tx(greeting)}
              </PreviewSlotTarget>
              <PreviewSlotTarget
                slot="mutedText"
                onEditSlot={onEditSlot}
                className="mt-3 text-pretty"
                style={bodyStyle(fonts, colors.mutedText)}
              >
                {tx(STUDIO_SUBTITLE)}
              </PreviewSlotTarget>
            </div>
            <div className="flex min-w-0 flex-wrap items-center justify-end gap-3 pt-1">
              <SegmentedControl
                options={DASHBOARD_RANGES}
                value={range}
                onChange={(next) => setRange(next as DashboardRange)}
                trackColor={colors.surface}
                activeColor={colors.surfaceElevated}
                activeText={colors.text}
                mutedText={colors.mutedText}
                trackSlot="surface"
                onEditSlot={onEditSlot}
              />
              <PreviewSlotTarget
                slot="primaryAction"
                onEditSlot={onEditSlot}
                className="rounded-lg px-4 py-2.5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgb(0_0_0/0.12)] active:translate-y-0 active:shadow-none motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                style={{ ...buttonStyle(fonts), backgroundColor: primaryFill, color: onPrimaryFill }}
              >{t('ui.DashboardLayoutPreview.nuevo-proyecto')}</PreviewSlotTarget>
            </div>
          </header>

          {/* Summary strip first: four KPIs read as one line before the detail panels. */}
          <section className="mt-7 grid min-w-0 auto-rows-fr grid-cols-2 gap-4 @min-[720px]/dashboard:grid-cols-4">
            {DASHBOARD_METRICS.map((metric, index) => (
              <DashboardMetricCard
                key={metric.label}
                colors={colors}
                fonts={fonts}
                metric={{ ...metric, value: metric.values[range] }}
                index={index}
                onEditSlot={onEditSlot}
              />
            ))}
          </section>

          <section className="mt-5 grid min-w-0 gap-5 @min-[1000px]/dashboard:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            <div className="preview-rise min-w-0" style={{ animationDelay: previewStaggerDelay(6) }}>
              <DashboardPaletteHero colors={colors} fonts={fonts} range={range} onEditSlot={onEditSlot} />
            </div>
            <div className="preview-rise min-w-0" style={{ animationDelay: previewStaggerDelay(7) }}>
              <DashboardContrastTrend colors={colors} fonts={fonts} range={range} onEditSlot={onEditSlot} />
            </div>
          </section>

          <div className="preview-rise mt-5 min-w-0" style={{ animationDelay: previewStaggerDelay(8) }}>
            <DashboardAsidePanels colors={colors} fonts={fonts} activity={activity} onEditSlot={onEditSlot} />
          </div>
        </main>
      </div>
    </PreviewSlotTarget>
  );
}
