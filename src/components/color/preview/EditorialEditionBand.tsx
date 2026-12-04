import type { ResolvedLayoutColors } from '@lib/color/layoutModes';
import { readableOn } from '@lib/utils/colorMath';

import { EditorialColorStudy } from './EditorialColorStudy';
import { EDITORIAL_GUTTER_CLASS, EDITORIAL_RELATED } from './editorialPreviewData';
import { paletteTint } from './previewButtons';
import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import { captionStyle, displayStyle, headingStyle, labelStyle, type PreviewFonts } from './previewTypography';
import { useT, useTx } from '@/context/I18nContext';

/**
 * "En esta edición": a full-bleed band on a wash of the secondary color, with
 * three numbered stories. Each one has its own color study, and its section
 * label takes its own palette color.
 */
export function EditorialEditionBand({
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
  const wash = paletteTint(colors.brand2, colors.appBackground, 0.12);
  const ink = readableOn(colors.text, wash);
  const muted = readableOn(colors.mutedText, wash);

  return (
    <PreviewSlotTarget
      slot="brand2"
      onEditSlot={onEditSlot}
      className={`preview-rise py-10 ${EDITORIAL_GUTTER_CLASS}`}
      style={{ backgroundColor: wash, color: ink }}
    >
      <div className="flex items-baseline justify-between gap-4 border-b pb-4" style={{ borderColor: paletteTint(ink, wash, 0.16) }}>
        <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} style={{ ...displayStyle(fonts), color: ink }}>{t('ui.EditorialEditionBand.en-esta-edicion')}</PreviewSlotTarget>
        <span style={labelStyle(fonts, muted)}>{t('ui.EditorialEditionBand.ver-todo')}</span>
      </div>

      <ul className="mt-8 grid gap-8 @min-[640px]/editorial:grid-cols-3 @min-[640px]/editorial:gap-6">
        {EDITORIAL_RELATED.map((story, index) => {
          const sectionInk = readableOn(colors[story.slot] ?? colors.accent, wash, 4.5);

          return (
            <li key={story.title} className="min-w-0">
              <EditorialColorStudy
                colors={colors}
                variant={story.study}
                seed={index + 1}
                onEditSlot={onEditSlot}
                className="aspect-[4/3] w-full rounded-sm"
              />
              <PreviewSlotTarget slot={story.slot} onEditSlot={onEditSlot} className="mt-4 flex items-center gap-3" style={labelStyle(fonts, sectionInk)}>
                <span className="tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                <span aria-hidden="true" className="h-px w-5" style={{ backgroundColor: sectionInk }} />
                {tx(story.section)}
              </PreviewSlotTarget>
              <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} className="mt-1.5 text-balance" style={{ ...headingStyle(fonts), color: ink }}>
                {tx(story.title)}
              </PreviewSlotTarget>
              <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} className="mt-1.5" style={captionStyle(fonts, muted)}>
                {t('ui.EditorialEditionBand.de-lectura', { meta: tx(story.meta) })}</PreviewSlotTarget>
            </li>
          );
        })}
      </ul>
    </PreviewSlotTarget>
  );
}
