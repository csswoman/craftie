'use client';

import type { ResolvedLayoutColors } from '@lib/color/layoutModes';
import { readableOn } from '@lib/utils/colorMath';

import { previewStaggerDelay } from './dashboardPreviewData';
import { buttonPairOn, paletteTint } from './previewButtons';
import { PreviewIcon } from './previewIcons';
import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import { StoreHeroArt } from './StoreHeroArt';
import { formatStorePrice, STORE_HERO_PICK_PRICE } from './storePreviewData';
import {
  bodyStyle,
  brandStyle,
  buttonStyle,
  captionStyle,
  eyebrowStyle,
  heroStyle,
  type PreviewFonts,
} from './previewTypography';
import { useT, useTx } from '@/context/I18nContext';

/** Seasonal hero: copy column with two actions and the season's glazes, still life with a tagged piece. */
export function StoreHero({
  colors,
  fonts,
  onEditSlot,
}: {
  colors: ResolvedLayoutColors;
  fonts: PreviewFonts;
  onEditSlot?: PreviewSlotEditHandler;
}) {
  const tx = useTx();
  const t = useT();
  const wash = paletteTint(colors.brand3, colors.appBackground, 0.16);
  const button = buttonPairOn(colors, wash);
  const ink = readableOn(colors.text, wash);
  const muted = readableOn(colors.mutedText, wash);
  const glazes = [colors.brand1, colors.brand2, colors.brand3, colors.brand4];

  return (
    <section className="preview-rise pt-6 @min-[720px]/store:pt-8" style={{ animationDelay: previewStaggerDelay(1) }}>
      {/* The art column has no bottom/right padding so the plinth runs off the hero's edges. */}
      <div
        className="grid gap-6 overflow-hidden rounded-2xl pl-6 pt-8 @min-[720px]/store:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] @min-[720px]/store:gap-8 @min-[720px]/store:pl-12 @min-[720px]/store:pt-12"
        style={{ backgroundColor: wash, color: ink }}
      >
        <div className="min-w-0 self-center pb-2 pr-6 @min-[720px]/store:pb-12 @min-[720px]/store:pr-0">
          <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} className="inline-flex items-center gap-2" style={eyebrowStyle(fonts, muted)}>
            <span aria-hidden="true" className="h-px w-6" style={{ backgroundColor: muted }} />
            {t('ui.StoreHero.coleccion-de-otono')}
          </PreviewSlotTarget>
          <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} className="mt-4 max-w-[14ch] text-balance" style={{ ...heroStyle(fonts), color: ink }}>
            {t('ui.StoreHero.objetos-para-la-mesa-de')}
          </PreviewSlotTarget>
          <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} className="mt-4 max-w-[40ch] text-pretty" style={bodyStyle(fonts, muted)}>
            {t('ui.StoreHero.piezas-hechas-en-pequenas-tiradas')}
          </PreviewSlotTarget>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <PreviewSlotTarget
              slot="primaryAction"
              onEditSlot={onEditSlot}
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-6 transition-transform duration-200 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              style={{ ...buttonStyle(fonts), backgroundColor: button.fill, color: button.on }}
            >
              {t('ui.StoreHero.ver-novedades')}
              <PreviewIcon name="arrowRight" size={16} />
            </PreviewSlotTarget>
            <PreviewSlotTarget
              slot="text"
              onEditSlot={onEditSlot}
              className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-[6px]"
              style={{ ...buttonStyle(fonts), color: ink, textDecorationColor: muted }}
            >
              {t('ui.StoreHero.conoce-el-taller')}
            </PreviewSlotTarget>
          </div>

          <div className="mt-8 flex items-center gap-3 border-t pt-5" style={{ borderColor: paletteTint(ink, wash, 0.14) }}>
            <span className="flex -space-x-1.5" aria-hidden="true">
              {glazes.map((hex, index) => (
                <span key={index} className="size-5 rounded-full" style={{ backgroundColor: hex, boxShadow: `0 0 0 2px ${wash}` }} />
              ))}
            </span>
            <span style={captionStyle(fonts, muted)}>{t('ui.StoreHero.esmaltes-de-temporada')}</span>
          </div>
        </div>

        <div className="relative ml-auto w-full min-w-0 max-w-[26rem] self-end @min-[720px]/store:max-w-none">
          <StoreHeroArt colors={colors} wash={wash} ink={ink} onEditSlot={onEditSlot} />
          <PreviewSlotTarget
            slot="surfaceElevated"
            onEditSlot={onEditSlot}
            className="absolute bottom-[6%] left-[10%] hidden items-center @min-[960px]/store:flex gap-3 rounded-xl border py-2 pl-2 pr-4 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)]"
            style={{ backgroundColor: colors.surfaceElevated, borderColor: colors.border, color: colors.text }}
          >
            <span className="size-8 rounded-lg" style={{ backgroundColor: colors.brand2 }} aria-hidden="true" />
            <span className="flex flex-col">
              <span style={brandStyle(fonts)}>{t('ui.StoreHero.jarron-botella')}</span>
              <span className="tabular-nums" style={captionStyle(fonts, colors.mutedText)}>
                {tx(formatStorePrice(STORE_HERO_PICK_PRICE))}
              </span>
            </span>
          </PreviewSlotTarget>
        </div>
      </div>
    </section>
  );
}
