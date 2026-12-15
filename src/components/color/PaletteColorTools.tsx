'use client';

import { useState } from 'react';
import {
  getPaletteHarmony,
  HARMONY_TYPE_LABELS,
  PALETTE_HARMONY_TYPES,
  suggestPaletteAccents,
} from '@lib/color/colorDetails';
import { getPaletteGradients } from '@lib/color/paletteGradients';
import { useRolePalette } from '@/context/RolePaletteContext';
import { useT, useTx } from '@/context/I18nContext';
import { PaletteMoodReport } from './PaletteMoodReport';
import { copyTextToClipboard } from '@/lib/browser/shareUrl';

const control = 'min-h-10 rounded-lg border border-border-control bg-bg px-2.5 py-1.5 text-chrome-label font-semibold text-ink hover:bg-surface-raised focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50';

export function PaletteColorTools({ colors, editable }: { colors: string[]; editable: boolean }) {
  const t = useT();
  const tx = useTx();
  const { rolePalette, lockedRoles, replaceRole, replaceRoles } = useRolePalette();
  const [message, setMessage] = useState('');
  const primary = rolePalette?.primario;
  const gradients = getPaletteGradients(colors);
  const accentLocked = lockedRoles.includes('acento');
  const secondaryLocked = lockedRoles.includes('secundario');
  const canGenerate = editable && primary && !primary.gap;
  const suggestions = canGenerate ? suggestPaletteAccents(primary.hex) : [];

  return (
    <details className="w-full rounded-lg border border-line bg-surface text-ink">
      <summary className="cursor-pointer rounded-lg px-3 py-2 text-chrome-label font-semibold focus-visible:ring-2 focus-visible:ring-primary">
        {t('colorTools.title')}
      </summary>
      <div className="grid max-h-[min(45vh,26rem)] gap-4 overflow-y-auto border-t border-line p-3 lg:grid-cols-3">
        {canGenerate ? (
          <>
            <section>
              <h3 className="mb-2 text-chrome-label font-semibold">{t('colorTools.harmonies')}</h3>
              <div className="grid grid-cols-2 gap-1.5">
                {PALETTE_HARMONY_TYPES.map((type) => {
                  const [base, first, second, third] = getPaletteHarmony(primary.hex, type);
                  const disabled = accentLocked || (Boolean(second) && secondaryLocked);
                  return (
                    <button
                      key={type}
                      type="button"
                      className={control}
                      disabled={disabled}
                      onClick={() => {
                        replaceRoles(second ? { secundario: first, acento: second } : { acento: first }, third);
                        setMessage(t('colorTools.harmonyApplied', { name: tx(HARMONY_TYPE_LABELS[type]) }));
                      }}
                    >
                      <span aria-hidden="true" className="mb-1 flex h-3 overflow-hidden rounded">
                        {[base, first, second, third].filter(Boolean).map((hex, index) => (
                          <span key={index} className="flex-1" style={{ backgroundColor: hex }} />
                        ))}
                      </span>
                      {tx(HARMONY_TYPE_LABELS[type])}
                    </button>
                  );
                })}
              </div>
              {accentLocked || secondaryLocked ? <p className="mt-2 text-chrome-caption text-muted">{t('colorTools.locked')}</p> : null}
            </section>
            <section>
              <h3 className="mb-2 text-chrome-label font-semibold">{t('colorTools.accents')}</h3>
              <div className="flex flex-wrap gap-1.5">
                {suggestions.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    className={control}
                    disabled={accentLocked}
                    aria-label={t('colorTools.applyAccent', { hex })}
                    onClick={() => {
                      replaceRole('acento', hex);
                      setMessage(t('colorTools.accentApplied', { hex }));
                    }}
                  >
                    <span aria-hidden="true" className="mb-1 block h-4 rounded" style={{ backgroundColor: hex }} />
                    <span className="font-mono">{hex}</span>
                  </button>
                ))}
              </div>
            </section>
          </>
        ) : null}
        <section>
          <h3 className="mb-2 text-chrome-label font-semibold">{t('colorTools.gradients')}</h3>
          {gradients.length ? (
            <div className="grid grid-cols-2 gap-1.5">
              {gradients.map(({ type, css, fallback }) => {
                const label = t(type === 'linear' ? 'colorTools.linear' : 'colorTools.radial');
                return (
                  <button
                    key={type}
                    type="button"
                    className={control}
                    onClick={async () => setMessage(await copyTextToClipboard(`background-image: ${fallback};\nbackground-image: ${css};`)
                      ? t('colorTools.cssCopied', { name: label })
                      : t('colorTools.copyFailed'))}
                  >
                    <span aria-hidden="true" className="mb-1 block h-8 rounded" style={{ backgroundImage: fallback }}>
                      <span className="block h-full rounded" style={{ backgroundImage: css }} />
                    </span>
                    {t('colorTools.copyGradient', { name: label })}
                  </button>
                );
              })}
            </div>
          ) : <p className="text-chrome-caption text-muted">{t('colorTools.gradientMinimum')}</p>}
        </section>
        <PaletteMoodReport colors={colors} />
      </div>
      <p role="status" className={message ? 'px-3 pb-2 text-chrome-caption text-muted' : 'sr-only'}>{message}</p>
    </details>
  );
}
