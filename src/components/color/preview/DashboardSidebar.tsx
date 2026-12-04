'use client';

import type { ResolvedLayoutColors } from '@lib/color/layoutModes';

import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import { DASHBOARD_NAV, getWeeklyRhythmNote } from './dashboardPreviewData';
import { PreviewIcon } from './previewIcons';
import { readableInk } from './previewColor';
import { ProgressBar } from './previewMeters';
import { LiveDot, tint } from './previewPrimitives';
import {
  brandStyle,
  captionStyle,
  displayStyle,
  eyebrowStyle,
  labelStyle,
  type PreviewFonts,
  ROLE_WEIGHT,
} from './previewTypography';
import { useT, useTx } from '@/context/I18nContext';

type DashboardSidebarProps = {
  colors: ResolvedLayoutColors;
  fonts: PreviewFonts;
  primaryFill: string;
  onPrimaryFill: string;
  onEditSlot?: PreviewSlotEditHandler;
};

export function DashboardSidebar({
  colors,
  fonts,
  primaryFill,
  onPrimaryFill,
  onEditSlot,
}: DashboardSidebarProps) {
  const tx = useTx();
  const t = useT();
  const weeklyPercent = 92;
  const weeklyNote = getWeeklyRhythmNote(weeklyPercent);
  const activeInk = readableInk(colors.primaryAction, colors.surfaceElevated);
  const paletteSlots = ['brand1', 'brand4', 'brand2', 'brand5', 'brand3', 'brand6'] as const;

  return (
    <PreviewSlotTarget
      slot="chrome"
      onEditSlot={onEditSlot}
      className="preview-rise hidden w-60 shrink-0 border-r p-6 @min-[900px]/dashboard:block"
      style={{ backgroundColor: colors.chrome, borderColor: colors.divider }}
    >
      <div className="flex h-full flex-col gap-8">
        <div className="flex items-center gap-3">
          <PreviewSlotTarget
            slot="primaryAction"
            onEditSlot={onEditSlot}
            className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-transform duration-200 ease-out hover:rotate-[-2deg] motion-reduce:transition-none motion-reduce:hover:rotate-0"
            style={{ backgroundColor: primaryFill, color: onPrimaryFill }}
          >
            <span className="text-sm" style={{ fontFamily: 'var(--font-heading)', fontWeight: 'var(--weight-heading)' }} aria-label={t('ui.DashboardSidebar.craftie-perro-disenador')}>C</span>
            <PreviewIcon
              name="sparkles"
              size={10}
              className="pointer-events-none absolute -right-0.5 -top-0.5 opacity-85"
            />
          </PreviewSlotTarget>
          <div className="min-w-0">
            <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} className="truncate" style={brandStyle(fonts)}>{t('ui.DashboardSidebar.craftie')}</PreviewSlotTarget>
            <LiveDot
              color={colors.success}
              slot="success"
              onEditSlot={onEditSlot}
              label={t('ui.DashboardSidebar.en-el-estudio')}
              surfaceHex={colors.chrome}
            />
          </div>
        </div>

        <nav className="space-y-1" style={labelStyle(fonts)}>
          {DASHBOARD_NAV.map((item, index) => {
            const active = index === 0;

            return (
              <PreviewSlotTarget
                key={item.label}
                slot={active ? 'surfaceElevated' : 'chrome'}
                onEditSlot={onEditSlot}
                className="relative flex min-w-0 items-center gap-2.5 overflow-hidden rounded-lg py-2 pl-4 pr-3 transition-[background-color,transform] duration-200 hover:translate-x-0.5 motion-reduce:hover:translate-x-0"
                style={{
                  backgroundColor: active ? colors.surfaceElevated : 'transparent',
                  backgroundImage: active ? `linear-gradient(90deg, ${tint(colors.primaryAction, 18)}, transparent 85%)` : undefined,
                  boxShadow: active ? `inset 0 0 0 1px ${tint(colors.primaryAction, 22)}, 0 6px 14px -10px rgb(0 0 0 / 0.5)` : undefined,
                  color: active ? colors.text : colors.mutedText,
                  // Active reads at the button weight, the rest at body weight: the step is visible in any pair.
                  fontWeight: active ? ROLE_WEIGHT.button : ROLE_WEIGHT.body,
                }}
              >
                {active ? (
                  <PreviewSlotTarget
                    slot="primaryAction"
                    onEditSlot={onEditSlot}
                    className="preview-grow absolute inset-y-2 left-1.5 w-[3px] rounded-full"
                    style={{ backgroundColor: primaryFill, transformOrigin: 'center' }}
                  />
                ) : null}
                <PreviewIcon name={item.icon} size={15} strokeWidth={active ? 2.25 : 1.75} style={active ? { color: activeInk } : undefined} />
                <span className="min-w-0 truncate">{tx(item.label)}</span>
              </PreviewSlotTarget>
            );
          })}
        </nav>

        <div className="px-3">
          <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} style={eyebrowStyle(fonts, colors.mutedText)}>{t('ui.DashboardSidebar.paleta-activa')}</PreviewSlotTarget>
          <div className="mt-3 grid grid-cols-6 gap-1">
            {paletteSlots.map((slot, index) => (
              <PreviewSlotTarget
                key={slot}
                slot={slot}
                onEditSlot={onEditSlot}
                className="swatch-paint h-8 rounded-md transition-transform duration-200 ease-out hover:-translate-y-1 hover:scale-110 motion-reduce:hover:transform-none"
                style={{ backgroundColor: colors[slot], boxShadow: `inset 0 0 0 1px ${tint(colors.text, 8)}`, ['--swatch-i' as string]: index }}
              />
            ))}
          </div>
        </div>

        <PreviewSlotTarget
          slot="divider"
          onEditSlot={onEditSlot}
          className="border-t px-3 pt-6"
          style={{ borderColor: colors.divider }}
        >
          <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} style={eyebrowStyle(fonts, colors.mutedText)}>{t('ui.DashboardSidebar.esta-semana')}</PreviewSlotTarget>
          <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} className="mt-2 tabular-nums" style={{ ...displayStyle(fonts), lineHeight: 1 }}>
            {weeklyPercent}
            <span className="ml-0.5 text-[0.55em]" style={{ fontWeight: ROLE_WEIGHT.caption, color: colors.mutedText }}>%</span>
          </PreviewSlotTarget>
          <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} className="mt-2" style={captionStyle(fonts, colors.mutedText)}>
            {tx(weeklyNote)}
          </PreviewSlotTarget>
          <div className="mt-4">
            <ProgressBar value={weeklyPercent} color={primaryFill} slot="primaryAction" onEditSlot={onEditSlot} />
          </div>
        </PreviewSlotTarget>
      </div>
    </PreviewSlotTarget>
  );
}
