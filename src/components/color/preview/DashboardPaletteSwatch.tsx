'use client';

import { contrastRatio } from '@lib/utils/colorMath';

import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import { formatSwatchHex, type PaletteReviewRole } from './dashboardPreviewData';
import { PreviewIcon } from './previewIcons';
import { onVividFill } from './previewColor';
import { tint } from './previewPrimitives';
import { brandStyle, displayStyle, eyebrowStyle, ROLE_WEIGHT, type PreviewFonts } from './previewTypography';
import { useT, useTx } from '@/context/I18nContext';

const EASE = 'cubic-bezier(0.22,1,0.36,1)';

/** Light from the top-left, a touch of shade at the foot: reads as a painted chip, not a flat block. */
const SWATCH_LIGHT = 'linear-gradient(165deg, rgb(255 255 255 / 0.2) 0%, rgb(255 255 255 / 0.04) 38%, rgb(0 0 0 / 0.1) 100%)';

/**
 * One role in the palette review. Collapsed it shows only its name; open it
 * shows the name in the heading face, the AA ratio of its own text, and the
 * hex, each at a different weight so the chip reads as a small type specimen.
 */
export function DashboardPaletteSwatch({
  role,
  fill,
  tone,
  border,
  isActive,
  fonts,
  onEditSlot,
}: {
  role: PaletteReviewRole;
  fill: string;
  tone: string;
  border: string;
  isActive: boolean;
  fonts: PreviewFonts;
  onEditSlot?: PreviewSlotEditHandler;
}) {
  const tx = useTx();
  const t = useT();
  const ink = onVividFill(fill);
  const ratio = contrastRatio(ink, fill).toFixed(1);
  const reveal = (delay: number) => ({
    opacity: isActive ? 1 : 0,
    transform: isActive ? 'none' : 'translateY(6px)',
    transition: `opacity 300ms ${EASE}, transform 400ms ${EASE}`,
    transitionDelay: isActive ? `${delay}ms` : '0ms',
  });

  return (
    <PreviewSlotTarget
      slot={role.slot}
      onEditSlot={onEditSlot}
      className={`relative flex h-full flex-col overflow-hidden rounded-2xl transition-[transform,box-shadow] duration-500 motion-reduce:transition-none ${isActive ? 'preview-sheen' : ''}`}
      style={{
        backgroundColor: fill,
        backgroundImage: SWATCH_LIGHT,
        color: ink,
        transform: isActive ? 'translateY(-3px)' : 'none',
        boxShadow: [
          `inset 0 0 0 1px ${tint(border, 70)}`,
          'inset 0 1px 0 rgb(255 255 255 / 0.22)',
          isActive ? `0 18px 34px -18px ${tint(fill, 85)}, 0 4px 10px -6px rgb(0 0 0 / 0.35)` : '0 2px 6px -4px rgb(0 0 0 / 0.3)',
        ].join(', '),
      }}
    >
      <span
        className="pointer-events-none absolute bottom-[2.6rem] left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap transition-opacity duration-300 [writing-mode:vertical-rl]"
        style={{ ...eyebrowStyle(fonts), color: ink, opacity: isActive ? 0 : 0.8, transitionDelay: isActive ? '0ms' : '350ms' }}
      >
        {tx(role.label)}
      </span>

      <div className="flex items-start justify-between gap-2 p-3.5" style={reveal(120)}>
        <span className="min-w-0 truncate" style={{ ...brandStyle(fonts), color: ink }}>
          {tx(role.label)}
        </span>
        <span
          className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[0.6875rem] tabular-nums"
          style={{
            backgroundColor: tint(ink, role.pending ? 18 : 12),
            boxShadow: `inset 0 0 0 1px ${tint(ink, 16)}`,
            fontWeight: ROLE_WEIGHT.button,
          }}
        >
          {role.pending ? (
            <>
              <PreviewIcon name="sparkles" size={10} strokeWidth={2.5} />
              {t('ui.DashboardPaletteHero.ajustar')}
            </>
          ) : (
            <>
              <PreviewIcon name="check" size={10} strokeWidth={2.75} />
              AA
            </>
          )}
        </span>
      </div>

      <div className="mt-auto flex min-w-0 items-end justify-between gap-2 px-3.5 pb-3" style={reveal(240)}>
        <span className="truncate font-mono text-[0.75rem] tracking-wide" style={{ fontWeight: ROLE_WEIGHT.label, opacity: 0.8 }}>
          {formatSwatchHex(fill)}
        </span>
        <span className="shrink-0 tabular-nums" style={{ ...displayStyle(fonts), color: ink, lineHeight: 0.9 }}>
          {ratio}
          <span className="ml-0.5 align-top text-[0.55em]" style={{ fontWeight: ROLE_WEIGHT.caption, opacity: 0.7 }}>:1</span>
        </span>
      </div>

      <PreviewSlotTarget
        slot={role.tone}
        onEditSlot={onEditSlot}
        className="mx-1.5 mb-1.5 shrink-0 rounded-[0.7rem] transition-[height] duration-500 motion-reduce:transition-none"
        style={{
          backgroundColor: tone,
          height: isActive ? '1.75rem' : '1.25rem',
          boxShadow: `inset 0 0 0 1px ${tint(ink, 14)}, inset 0 1px 0 rgb(255 255 255 / 0.18)`,
        }}
      />
    </PreviewSlotTarget>
  );
}
