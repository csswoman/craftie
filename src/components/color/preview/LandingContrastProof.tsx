import type { ButtonPair } from '@lib/color/buttonPair';
import type { ResolvedLayoutColors } from '@lib/color/layoutModes';

import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import { contrastReadout } from './previewButtons';
import { captionStyle, type PreviewFonts } from './previewTypography';
import { useT, useTx } from '@/context/I18nContext';

/** Measured contrast of the pairs this hero actually uses: ratio and level, computed, not claimed. */
export function LandingContrastProof({
  colors,
  fonts,
  buttonPair,
  onEditSlot,
}: {
  colors: ResolvedLayoutColors;
  fonts: PreviewFonts;
  buttonPair: ButtonPair;
  onEditSlot?: PreviewSlotEditHandler;
}) {
  const tx = useTx();
  const t = useT();
  const hero = colors.heroSurface ?? colors.primaryAction;
  const onHero = colors.onHero ?? colors.primaryActionText;
  const proofs = [
    { label: 'Titular', fg: onHero, bg: hero },
    { label: tx('Botón'), fg: buttonPair.on, bg: buttonPair.fill },
    { label: 'Cuerpo', fg: colors.text, bg: colors.appBackground },
  ];

  return (
    <ul
      className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t pt-6"
      style={{ borderColor: `color-mix(in srgb, ${onHero} 22%, transparent)` }}
      aria-label={t('ui.LandingContrastProof.contraste-medido')}
    >
      {proofs.map((proof) => {
        const readout = contrastReadout(proof.fg, proof.bg);

        return (
          <li key={proof.label} className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-[10px]"
              style={{
                backgroundColor: proof.bg,
                color: proof.fg,
                boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${onHero} 28%, transparent)`,
              }}
            >
              Aa
            </span>
            <PreviewSlotTarget slot="onHero" onEditSlot={onEditSlot} className="leading-tight" style={captionStyle(fonts, onHero)}>
              {tx(proof.label)}
              <span className="block tabular-nums">
                {tx(readout.ratio)} · {tx(readout.level)}
              </span>
            </PreviewSlotTarget>
          </li>
        );
      })}
    </ul>
  );
}
