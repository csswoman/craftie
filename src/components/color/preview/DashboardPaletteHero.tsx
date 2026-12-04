'use client';

import { useEffect, useState } from 'react';

import type { ResolvedLayoutColors } from '@lib/color/layoutModes';
import { mix, readableOn } from '@lib/utils/colorMath';

import { DashboardPaletteSwatch } from './DashboardPaletteSwatch';
import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import {
  dashboardRangeLabel,
  getPaletteReviewStatus,
  PALETTE_REVIEW_ROLES,
  type DashboardRange,
} from './dashboardPreviewData';
import { PreviewIcon } from './previewIcons';
import { Tag, tint } from './previewPrimitives';
import { buttonStyle, captionStyle, compactBodyStyle, headingStyle, type PreviewFonts } from './previewTypography';
import { useT, useTx } from '@/context/I18nContext';

const CYCLE_MS = 2800;
const PAIRS_TOTAL = 14;
const PAIRS_PASSING = 12;

/** Auto-advances the open swatch; hovering takes over and pauses the cycle. */
function useSwatchCycle(count: number) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setActive((current) => (current + 1) % count), CYCLE_MS);
    return () => window.clearInterval(id);
  }, [paused, count]);

  return { active, setActive, setPaused };
}

export function DashboardPaletteHero({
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
  const { active, setActive, setPaused } = useSwatchCycle(PALETTE_REVIEW_ROLES.length);
  const pendingCount = PALETTE_REVIEW_ROLES.filter((role) => role.pending).length;
  const activeRole = PALETTE_REVIEW_ROLES[active]!;
  const activeFill = colors[activeRole.slot] ?? colors.surface;
  const ctaFill = mix(colors.primaryAction, colors.surface, 0.82);
  const ctaInk = readableOn(colors.primaryAction, ctaFill, 4.5);

  return (
    <PreviewSlotTarget
      slot="surface"
      onEditSlot={onEditSlot}
      className="preview-surface relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border p-5 @min-[900px]/dashboard:p-6"
      style={{ backgroundColor: colors.surface, borderColor: colors.border }}
    >
      {/* The open swatch tints the card from the corner, so the panel shifts with the palette. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-28 -z-10 h-72 w-72 rounded-full blur-3xl transition-[background-color] duration-700"
        style={{ backgroundColor: tint(activeFill, 16) }}
      />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} style={headingStyle(fonts)}>{t('ui.DashboardPaletteHero.revision-de-paleta')}</PreviewSlotTarget>
          <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} className="mt-1.5" style={compactBodyStyle(fonts, colors.mutedText)}>
            {t('ui.DashboardPaletteHero.atelier-pigmento-ultimos', { value: tx(dashboardRangeLabel(range)) })}
          </PreviewSlotTarget>
        </div>
        <Tag label={tx(getPaletteReviewStatus(pendingCount))} color={colors.accent} surfaceHex={colors.surface} slot="accent" onEditSlot={onEditSlot} icon="sparkles" />
      </div>

      <div className="mt-6 flex min-h-52 min-w-0 flex-1 gap-2.5" onMouseLeave={() => setPaused(false)}>
        {PALETTE_REVIEW_ROLES.map((role, index) => (
          <div
            key={role.label}
            className="swatch-paint min-w-0 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{ flexGrow: index === active ? 2.6 : 1, flexBasis: 0, ['--swatch-i' as string]: index }}
            onMouseEnter={() => {
              setPaused(true);
              setActive(index);
            }}
          >
            <DashboardPaletteSwatch
              role={role}
              fill={colors[role.slot] ?? colors.surface}
              tone={colors[role.tone] ?? colors.surface}
              border={colors.border}
              isActive={index === active}
              fonts={fonts}
              onEditSlot={onEditSlot}
            />
          </div>
        ))}
      </div>

      <PreviewSlotTarget
        slot="divider"
        onEditSlot={onEditSlot}
        className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t pt-4"
        style={{ borderColor: colors.divider }}
      >
        <div className="min-w-0">
          <div className="flex gap-[3px]" aria-hidden="true">
            {Array.from({ length: PAIRS_TOTAL }, (_, index) => {
              const passing = index < PAIRS_PASSING;
              return (
                <PreviewSlotTarget
                  key={index}
                  slot={passing ? 'success' : 'accent'}
                  onEditSlot={onEditSlot}
                  className="preview-segment-in h-1.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: passing ? colors.success : tint(colors.accent, 45),
                    animationDelay: `${300 + index * 35}ms`,
                  }}
                />
              );
            })}
          </div>
          <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} className="mt-2" style={captionStyle(fonts, colors.mutedText)}>
            {t('ui.DashboardPaletteHero.12-de-14-pares-cumplen')}
          </PreviewSlotTarget>
        </div>
        <PreviewSlotTarget
          slot="primaryAction"
          onEditSlot={onEditSlot}
          className="group inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          style={{
            ...buttonStyle(fonts),
            backgroundColor: ctaFill,
            color: ctaInk,
            boxShadow: `inset 0 0 0 1px ${tint(colors.primaryAction, 28)}, inset 0 1px 0 rgb(255 255 255 / 0.12)`,
          }}
        >
          {t('ui.DashboardPaletteHero.revisar-contraste')}
          <PreviewIcon name="arrowRight" size={13} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </PreviewSlotTarget>
      </PreviewSlotTarget>
    </PreviewSlotTarget>
  );
}
