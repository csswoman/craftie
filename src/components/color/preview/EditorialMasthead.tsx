import type { ResolvedLayoutColors } from '@lib/color/layoutModes';

import { EDITORIAL_GUTTER_CLASS, EDITORIAL_MASTHEAD, EDITORIAL_NAV } from './editorialPreviewData';
import { buttonPairOn } from './previewButtons';
import { readableInk } from './previewColor';
import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import { buttonStyle, captionStyle, eyebrowStyle, heroStyle, labelStyle, ROLE_WEIGHT, type PreviewFonts } from './previewTypography';
import { useT, useTx } from '@/context/I18nContext';

/**
 * Newsstand masthead: a slim chrome bar with the issue and the subscribe action,
 * a large wordmark on the paper, then the section nav under a double rule.
 */
export function EditorialMasthead({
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
  const subscribe = buttonPairOn(colors, colors.chrome);
  const activeInk = readableInk(colors.accent, colors.appBackground);

  return (
    <header className="preview-rise">
      <PreviewSlotTarget
        slot="chrome"
        onEditSlot={onEditSlot}
        className={`flex items-center justify-between gap-4 py-2.5 ${EDITORIAL_GUTTER_CLASS}`}
        style={{ backgroundColor: colors.chrome }}
      >
        <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} style={captionStyle(fonts, colors.mutedText)}>
          {tx(EDITORIAL_MASTHEAD.issue)}
        </PreviewSlotTarget>
        <div className="flex items-center gap-4">
          <span className="hidden @min-[560px]/editorial:inline" style={labelStyle(fonts, colors.text)}>{t('ui.EditorialMasthead.entrar')}</span>
          <PreviewSlotTarget
            slot="primaryAction"
            onEditSlot={onEditSlot}
            className="rounded-full px-4 py-1"
            style={{ ...buttonStyle(fonts), backgroundColor: subscribe.fill, color: subscribe.on }}
          >{t('ui.EditorialMasthead.suscribirse')}</PreviewSlotTarget>
        </div>
      </PreviewSlotTarget>

      <div className={EDITORIAL_GUTTER_CLASS}>
        <div className="pb-6 pt-9 text-center @min-[720px]/editorial:pt-12">
          <PreviewSlotTarget
            slot="text"
            onEditSlot={onEditSlot}
            style={{ ...heroStyle(fonts), fontSize: 'calc(var(--role-hero-size, var(--size-h1)) * 1.9)', lineHeight: 0.95, letterSpacing: '-0.03em' }}
          >
            {tx(EDITORIAL_MASTHEAD.name)}
          </PreviewSlotTarget>
          <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} className="mt-3" style={eyebrowStyle(fonts, colors.mutedText)}>
            {tx(EDITORIAL_MASTHEAD.tagline)}
          </PreviewSlotTarget>
        </div>

        <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} style={{ borderTop: `4px double ${colors.text}` }}>
          <nav
            className="flex flex-wrap justify-center gap-x-8 gap-y-1 border-b"
            style={{ borderColor: colors.divider }}
            aria-label={t('ui.EditorialMasthead.secciones')}
          >
            {EDITORIAL_NAV.map((item, index) => {
              const active = index === 0;

              return (
                <span
                  key={item}
                  className="-mb-px border-b-2 py-3"
                  style={{
                    ...labelStyle(fonts, active ? activeInk : colors.text),
                    fontWeight: active ? ROLE_WEIGHT.button : ROLE_WEIGHT.label,
                    borderColor: active ? activeInk : 'transparent',
                  }}
                >
                  {tx(item)}
                </span>
              );
            })}
          </nav>
        </PreviewSlotTarget>
      </div>
    </header>
  );
}
