'use client';

import type { ResolvedLayoutColors } from '@lib/color/layoutModes';
import { readableOn } from '@lib/utils/colorMath';

import { previewStaggerDelay } from './dashboardPreviewData';
import { paletteTint } from './previewButtons';
import { onVividFill, readableInk, vividFill } from './previewColor';
import { PreviewIcon } from './previewIcons';
import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import { glazeTones } from './storeArtParts';
import { getShippingNote, getShippingProgress, STORE_GUTTER_CLASS, STORE_NAV } from './storePreviewData';
import { brandStyle, captionStyle, labelStyle, type PreviewFonts } from './previewTypography';
import { useT, useTx } from '@/context/I18nContext';

/** Shop chrome: glazed mark and wordmark, centered categories, icon actions with a cart count, then the free-shipping meter. */
export function StoreHeader({
  colors,
  fonts,
  cartCount,
  cartTotal,
  onEditSlot,
}: {
  colors: ResolvedLayoutColors;
  fonts: PreviewFonts;
  cartCount: number;
  cartTotal: number;
  onEditSlot?: PreviewSlotEditHandler;
}) {
  const tx = useTx();
  const t = useT();
  const mark = glazeTones(colors.brand1);
  const badgeFill = vividFill(colors.accent, colors.chrome);
  const shipWash = paletteTint(colors.success, colors.appBackground, 0.2);
  const shipInk = readableOn(colors.text, shipWash);
  const meterFill = readableInk(colors.success, shipWash, 3);
  const progress = getShippingProgress(cartTotal);

  return (
    <>
      <PreviewSlotTarget
        slot="chrome"
        onEditSlot={onEditSlot}
        className={`preview-rise grid grid-cols-[1fr_auto] items-center gap-4 border-b py-4 @min-[560px]/store:grid-cols-[1fr_auto_1fr] ${STORE_GUTTER_CLASS}`}
        style={{ backgroundColor: colors.chrome, borderColor: colors.divider, animationDelay: previewStaggerDelay(0) }}
      >
        <div className="flex min-w-0 items-center gap-2.5 justify-self-start">
          <PreviewSlotTarget
            slot="brand1"
            onEditSlot={onEditSlot}
            className="size-7 shrink-0 rounded-full"
            style={{ background: `radial-gradient(circle at 35% 30%, ${mark.light}, ${mark.base} 55%, ${mark.shade})` }}
          />
          <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} className="truncate" style={brandStyle(fonts)}>
            {t('ui.StoreHeader.casa-barro')}
          </PreviewSlotTarget>
        </div>

        <nav className="hidden items-center gap-7 justify-self-center @min-[560px]/store:flex" aria-label={t('ui.StoreHeader.categorias')}>
          {STORE_NAV.map((item) => (
            <span key={item} style={labelStyle(fonts, colors.mutedText)}>
              {tx(item)}
            </span>
          ))}
        </nav>

        <div className="flex items-center gap-1 justify-self-end" style={{ color: colors.text }}>
          <span className="hidden size-9 place-items-center @min-[420px]/store:grid" aria-label={t('ui.StoreHeader.buscar')}>
            <PreviewIcon name="search" size={18} />
          </span>
          <span className="hidden size-9 place-items-center @min-[420px]/store:grid" aria-label={t('ui.StoreHeader.favoritos')}>
            <PreviewIcon name="heart" size={18} />
          </span>
          <span className="relative grid size-9 place-items-center" aria-label={t('ui.StoreHeader.carrito', { length: cartCount })}>
            <PreviewIcon name="bag" size={19} />
            <PreviewSlotTarget
              slot="accent"
              onEditSlot={onEditSlot}
              className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full px-1 tabular-nums"
              style={{
                ...captionStyle(fonts),
                fontSize: '0.6875rem',
                lineHeight: 1,
                backgroundColor: badgeFill,
                color: onVividFill(badgeFill),
                boxShadow: `0 0 0 2px ${colors.chrome}`,
              }}
            >
              {cartCount}
            </PreviewSlotTarget>
          </span>
        </div>
      </PreviewSlotTarget>

      <PreviewSlotTarget
        slot="success"
        onEditSlot={onEditSlot}
        className={`flex flex-wrap items-center justify-center gap-x-4 gap-y-2 py-2.5 ${STORE_GUTTER_CLASS}`}
        style={{ ...captionStyle(fonts), backgroundColor: shipWash, color: shipInk }}
      >
        <span className="inline-flex items-center gap-2" role="status">
          <PreviewIcon name={progress >= 1 ? 'check' : 'truck'} size={14} />
          {tx(getShippingNote(cartTotal))}
        </span>
        <span
          className="h-1.5 w-28 overflow-hidden rounded-full"
          role="meter"
          aria-label={t('ui.StoreHeader.progreso-envio')}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          style={{ backgroundColor: paletteTint(shipInk, shipWash, 0.14) }}
        >
          <span
            className="block h-full rounded-full transition-[width] duration-500 ease-out motion-reduce:transition-none"
            style={{ width: `${Math.max(progress * 100, 4)}%`, backgroundColor: meterFill }}
          />
        </span>
      </PreviewSlotTarget>
    </>
  );
}
