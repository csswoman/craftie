'use client';

import type { ResolvedLayoutColors } from '@lib/color/layoutModes';

import { paletteTint } from './previewButtons';
import { readableInk } from './previewColor';
import { PreviewIcon } from './previewIcons';
import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import { STORE_GUTTER_CLASS, STORE_VALUES } from './storePreviewData';
import { brandStyle, captionStyle, type PreviewFonts } from './previewTypography';
import { useTx } from '@/context/I18nContext';

/** Service promises on a raised band: icon chip, short title, one line of detail. */
export function StoreValuesBand({
  colors,
  fonts,
  onEditSlot,
}: {
  colors: ResolvedLayoutColors;
  fonts: PreviewFonts;
  onEditSlot?: PreviewSlotEditHandler;
}) {
  const tx = useTx();
  const chip = paletteTint(colors.accent, colors.surface, 0.16);
  const chipInk = readableInk(colors.accent, chip, 3);

  return (
    <PreviewSlotTarget
      slot="surface"
      onEditSlot={onEditSlot}
      className={`grid gap-6 border-y py-8 @min-[640px]/store:grid-cols-3 @min-[720px]/store:py-10 ${STORE_GUTTER_CLASS}`}
      style={{ backgroundColor: colors.surface, borderColor: colors.divider }}
    >
      {STORE_VALUES.map((value) => (
        <div key={value.title} className="flex items-start gap-4">
          <PreviewSlotTarget
            slot="accent"
            onEditSlot={onEditSlot}
            className="grid size-11 shrink-0 place-items-center rounded-full"
            style={{ backgroundColor: chip, color: chipInk }}
          >
            <PreviewIcon name={value.icon} size={20} />
          </PreviewSlotTarget>
          <div className="min-w-0">
            <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} style={brandStyle(fonts)}>
              {tx(value.title)}
            </PreviewSlotTarget>
            <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} className="mt-0.5" style={captionStyle(fonts, colors.mutedText)}>
              {tx(value.detail)}
            </PreviewSlotTarget>
          </div>
        </div>
      ))}
    </PreviewSlotTarget>
  );
}
