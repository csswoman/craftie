import type { ResolvedLayoutColors } from '@lib/color/layoutModes';

import { EditorialColorStudy } from './EditorialColorStudy';
import { EDITORIAL_ARTICLE, EDITORIAL_GUTTER_CLASS } from './editorialPreviewData';
import { previewStaggerDelay } from './dashboardPreviewData';
import { readableInk } from './previewColor';
import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import { Avatar } from './previewPrimitives';
import { bodyStyle, captionStyle, eyebrowStyle, heroStyle, titleStyle, type PreviewFonts } from './previewTypography';
import { useTx } from '@/context/I18nContext';

/**
 * Cover story set like a magazine opener: kicker and a headline across the full
 * measure, then the dek and byline beside a captioned color study.
 */
export function EditorialLeadStory({
  colors,
  fonts,
  onEditSlot,
}: {
  colors: ResolvedLayoutColors;
  fonts: PreviewFonts;
  onEditSlot?: PreviewSlotEditHandler;
}) {
  const tx = useTx();
  const kickerInk = readableInk(colors.accent, colors.appBackground);

  return (
    <section
      className={`preview-rise pb-12 pt-10 ${EDITORIAL_GUTTER_CLASS} @min-[760px]/editorial:pb-16 @min-[760px]/editorial:pt-14`}
      style={{ animationDelay: previewStaggerDelay(1) }}
    >
      <PreviewSlotTarget slot="accent" onEditSlot={onEditSlot} className="flex items-center gap-3" style={eyebrowStyle(fonts, kickerInk)}>
        <span aria-hidden="true" className="h-0.5 w-8" style={{ backgroundColor: kickerInk }} />
        {tx(EDITORIAL_ARTICLE.kicker)} · {tx(EDITORIAL_ARTICLE.category)}
      </PreviewSlotTarget>
      <PreviewSlotTarget
        slot="text"
        onEditSlot={onEditSlot}
        className="mt-5 max-w-[22ch] text-balance"
        style={{ ...heroStyle(fonts), fontSize: 'calc(var(--role-hero-size, var(--size-h1)) * 1.5)', lineHeight: 1.02, letterSpacing: '-0.02em' }}
      >
        {tx(EDITORIAL_ARTICLE.title)}
      </PreviewSlotTarget>

      <PreviewSlotTarget
        slot="divider"
        onEditSlot={onEditSlot}
        className="mt-10 grid gap-8 border-t pt-8 @min-[760px]/editorial:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] @min-[760px]/editorial:gap-12"
        style={{ borderColor: colors.divider }}
      >
        <div className="flex min-w-0 flex-col justify-between gap-8">
          <PreviewSlotTarget
            slot="mutedText"
            onEditSlot={onEditSlot}
            className="max-w-[38ch] text-pretty"
            style={{ ...bodyStyle(fonts, colors.mutedText), fontSize: 'calc(var(--size-body) * 1.2)', lineHeight: 1.5 }}
          >
            {tx(EDITORIAL_ARTICLE.dek)}
          </PreviewSlotTarget>

          <div className="flex items-center gap-3 border-t pt-5" style={{ borderColor: colors.divider }}>
            <Avatar initials="MI" color={colors.brand1} slot="brand1" surfaceHex={colors.appBackground} onEditSlot={onEditSlot} size={40} />
            <div className="min-w-0">
              <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} style={titleStyle(fonts)}>
                {tx(EDITORIAL_ARTICLE.byline)}
              </PreviewSlotTarget>
              <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} style={captionStyle(fonts, colors.mutedText)}>
                {tx(EDITORIAL_ARTICLE.meta)}
              </PreviewSlotTarget>
            </div>
          </div>
        </div>

        <figure className="m-0 min-w-0">
          <EditorialColorStudy colors={colors} variant="diptych" onEditSlot={onEditSlot} className="aspect-[16/9] w-full rounded-sm" />
          <figcaption className="mt-3">
            <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} className="flex justify-between gap-4" style={captionStyle(fonts, colors.mutedText)}>
              <span className="text-pretty">{tx(EDITORIAL_ARTICLE.caption)}</span>
              <span className="shrink-0">{tx(EDITORIAL_ARTICLE.credit)}</span>
            </PreviewSlotTarget>
          </figcaption>
        </figure>
      </PreviewSlotTarget>
    </section>
  );
}
