'use client';

import type { ResolvedLayoutColors } from '@lib/color/layoutModes';
import { readableOn } from '@lib/utils/colorMath';

import { paletteTint } from './previewButtons';
import { PreviewIcon } from './previewIcons';
import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import { glazeTones } from './storeArtParts';
import { formatPieceCount, STORE_CATEGORIES } from './storePreviewData';
import { captionStyle, headingStyle, labelStyle, type PreviewFonts, titleStyle } from './previewTypography';
import { useT, useTx } from '@/context/I18nContext';

/** Three category tiles, each washed in one brand color with a glazed disc bleeding off the corner. */
export function StoreCategoryTiles({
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

  return (
    <section>
      <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} style={headingStyle(fonts)}>
        {t('ui.StoreCategoryTiles.compra-por-categoria')}
      </PreviewSlotTarget>
      <div className="mt-5 grid gap-4 @min-[560px]/store:grid-cols-3 @min-[900px]/store:gap-5">
        {STORE_CATEGORIES.map((category) => {
          const hex = colors[category.slot];
          const wash = paletteTint(hex, colors.appBackground, 0.22);
          const ink = readableOn(colors.text, wash);
          const muted = readableOn(colors.mutedText, wash);
          const glaze = glazeTones(hex);

          return (
            <PreviewSlotTarget
              key={category.name}
              slot={category.slot}
              onEditSlot={onEditSlot}
              className="preview-lift relative flex min-h-36 flex-col justify-between overflow-hidden rounded-2xl p-5 @min-[900px]/store:min-h-44 @min-[900px]/store:p-6"
              style={{ backgroundColor: wash, color: ink }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-10 size-36 rounded-full @min-[900px]/store:size-44"
                style={{ background: `radial-gradient(circle at 35% 30%, ${glaze.light}, ${glaze.base} 55%, ${glaze.shade})` }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-10 size-36 rounded-full @min-[900px]/store:size-44"
                style={{ boxShadow: `inset 0 0 0 14px ${paletteTint('#ffffff', hex, 0.18)}` }}
              />
              <div className="relative">
                <span style={titleStyle(fonts)}>{tx(category.name)}</span>
                <span className="mt-1 block tabular-nums" style={captionStyle(fonts, muted)}>
                  {tx(formatPieceCount(category.count))}
                </span>
              </div>
              <span className="relative mt-6 inline-flex items-center gap-1.5" style={labelStyle(fonts, ink)}>
                {t('ui.StoreCategoryTiles.explorar')}
                <PreviewIcon name="arrowRight" size={14} />
              </span>
            </PreviewSlotTarget>
          );
        })}
      </div>
    </section>
  );
}
