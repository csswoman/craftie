'use client';

import type { ResolvedLayoutColors } from '@lib/color/layoutModes';

import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import { BRAND_SYSTEM_PARTS, getPaletteProgressNote, previewStaggerDelay } from './dashboardPreviewData';
import { Avatar, Tag, tint } from './previewPrimitives';
import { compactBodyStyle, captionStyle, headingStyle, titleStyle, type PreviewFonts } from './previewTypography';
import { useT, useTx } from '@/context/I18nContext';

type DashboardActivityItem = {
  label: string;
  detail: string;
  initials: string;
  color: string;
  slot: 'brand1' | 'brand2' | 'brand3';
};

type DashboardAsidePanelsProps = {
  colors: ResolvedLayoutColors;
  fonts: PreviewFonts;
  activity: readonly DashboardActivityItem[];
  onEditSlot?: PreviewSlotEditHandler;
};

const CLIENT_SWATCHES = ['brand1', 'brand2', 'brand3'] as const;

export function DashboardAsidePanels({
  colors,
  fonts,
  activity,
  onEditSlot,
}: DashboardAsidePanelsProps) {
  const tx = useTx();
  const t = useT();
  const paletteProgress = BRAND_SYSTEM_PARTS.reduce((sum, part) => sum + part.value, 0);
  const paletteNote = getPaletteProgressNote(paletteProgress);

  return (
    <aside className="grid w-full min-w-0 gap-5 @min-[720px]/dashboard:grid-cols-2">
      <PreviewSlotTarget
        slot="surfaceElevated"
        onEditSlot={onEditSlot}
        className="preview-surface flex min-w-0 flex-col rounded-2xl border p-5 @min-[800px]/dashboard:p-6"
        style={{ backgroundColor: colors.surfaceElevated, borderColor: colors.border }}
      >
        <div className="flex items-start justify-between gap-3">
          <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} className="min-w-0 text-balance" style={headingStyle(fonts)}>{t('ui.DashboardAsidePanels.atelier-pigmento')}</PreviewSlotTarget>
          <div className="flex shrink-0 -space-x-2">
            {CLIENT_SWATCHES.map((slot, index) => (
              <PreviewSlotTarget
                key={slot}
                slot={slot}
                onEditSlot={onEditSlot}
                className="preview-rise h-7 w-7 rounded-full border-2 transition-transform duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0"
                style={{ backgroundColor: colors[slot], borderColor: colors.surfaceElevated, animationDelay: previewStaggerDelay(index + 4, 80) }}
              />
            ))}
          </div>
        </div>
        <PreviewSlotTarget
          slot="mutedText"
          onEditSlot={onEditSlot}
          className="mt-3 max-w-[40ch] text-pretty"
          style={compactBodyStyle(fonts, colors.mutedText)}
        >{t('ui.DashboardAsidePanels.el-fondo-todavia-no-cumple')}</PreviewSlotTarget>

        <div className="mt-auto pt-5">
          <div className="mb-2.5 flex items-center justify-between gap-3">
            <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} style={captionStyle(fonts, colors.mutedText)}>{t('ui.DashboardAsidePanels.sistema-de-marca')}</PreviewSlotTarget>
            <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} className="tabular-nums" style={titleStyle(fonts)}>
              {paletteProgress}%
            </PreviewSlotTarget>
          </div>
          <div className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full" style={{ backgroundColor: tint(colors.text, 8) }}>
            {BRAND_SYSTEM_PARTS.map((part, index) => (
              <PreviewSlotTarget
                key={part.label}
                slot={part.slot}
                onEditSlot={onEditSlot}
                className="preview-segment-in h-full first:rounded-l-full"
                style={{ width: `${part.value}%`, backgroundColor: colors[part.slot], animationDelay: previewStaggerDelay(index + 3, 140) }}
              />
            ))}
          </div>
          <div className="mt-3.5 flex flex-wrap gap-2">
            {BRAND_SYSTEM_PARTS.map((part) => (
              <Tag key={part.label} label={tx(part.label)} color={colors[part.slot]} surfaceHex={colors.surfaceElevated} slot={part.slot} onEditSlot={onEditSlot} />
            ))}
          </div>
          <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} className="mt-3" style={captionStyle(fonts, colors.mutedText)}>
            {tx(paletteNote)}
          </PreviewSlotTarget>
        </div>
      </PreviewSlotTarget>

      <PreviewSlotTarget
        slot="surface"
        onEditSlot={onEditSlot}
        className="preview-surface min-w-0 rounded-2xl border p-5 @min-[800px]/dashboard:p-6"
        style={{ backgroundColor: colors.surface, borderColor: colors.border }}
      >
        <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} style={headingStyle(fonts)}>{t('ui.DashboardAsidePanels.actividad')}</PreviewSlotTarget>
        <div className="relative mt-5 space-y-5">
          <span
            aria-hidden="true"
            className="preview-grow absolute bottom-3 left-[13px] top-3 w-0.5 rounded-full"
            style={{
              background: `linear-gradient(${colors.brand1}, ${colors.brand2}, ${colors.brand3})`,
              opacity: 0.45,
              transformOrigin: 'top',
            }}
          />
          {activity.map((item, index) => (
            <div
              key={item.label}
              className="preview-list-in relative flex items-start gap-3"
              style={{ animationDelay: previewStaggerDelay(index + 2, 110) }}
            >
              <div className="rounded-full" style={{ backgroundColor: colors.surface }}>
                <Avatar initials={item.initials} color={item.color} slot={item.slot} surfaceHex={colors.surface} onEditSlot={onEditSlot} size={28} />
              </div>
              <div className="min-w-0 pt-0.5">
                <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} style={titleStyle(fonts)}>
                  {tx(item.label)}
                </PreviewSlotTarget>
                <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} className="mt-1" style={captionStyle(fonts, colors.mutedText)}>
                  {tx(item.detail)}
                </PreviewSlotTarget>
              </div>
            </div>
          ))}
        </div>
      </PreviewSlotTarget>
    </aside>
  );
}
