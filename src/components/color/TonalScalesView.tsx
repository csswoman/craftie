'use client';

import { useState } from 'react';
import { pickReadableTextColor, prefersLightSelectionRing } from '@lib/color/readableText';
import type { ExpressiveScaleBase, SemanticTokenName } from '@lib/color/semanticTokens';
import { TONAL_SCALE_STEPS, type TonalScaleStep } from '@lib/color/tonalScale';
import {
  closestTonalStep,
  findOutOfOrderSteps,
  stepContrast,
  type TonalScaleRow,
} from '@lib/color/tonalScaleEdit';

import { useRolePalette } from '@/context/RolePaletteContext';

import { TonalStepEditor } from './TonalStepEditor';
import { useT, useTx } from '@/context/I18nContext';

const BASES: ReadonlyArray<{ id: ExpressiveScaleBase; label: string }> = [
  { id: 'primary', label: 'Primario' },
  { id: 'secondary', label: 'Secundario' },
  { id: 'accent', label: 'Acento' },
];

type Selection = { base: ExpressiveScaleBase; step: TonalScaleStep } | null;

/**
 * Editable 50–900 ramps for the brand colors, one full-width row each. The
 * ringed tone is the one nearest the original color. Edits become token
 * overrides and are exported.
 */
export function TonalScalesView() {
  const tx = useTx();
  const t = useT();
  const { semanticTokens, replaceSemanticToken, clearSemanticToken } = useRolePalette();
  const [selection, setSelection] = useState<Selection>(null);

  if (!semanticTokens) return null;
  const surfaceHex = semanticTokens.background.hex;
  const selectedName = selection ? (`${selection.base}-${selection.step}` as SemanticTokenName) : null;
  const selectedBase = selection ? BASES.find((base) => base.id === selection.base) : undefined;
  const rows = BASES.map((base) => {
    const row = Object.fromEntries(
      TONAL_SCALE_STEPS.map((step) => [step, semanticTokens[`${base.id}-${step}` as SemanticTokenName].hex]),
    ) as TonalScaleRow;
    return { base, row, outOfOrder: findOutOfOrderSteps(row) };
  });
  const disordered = rows.filter((entry) => entry.outOfOrder.length > 0);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="grid min-h-0 flex-1 auto-rows-fr">
        {rows.map(({ base, row, outOfOrder }) => {
          const names = TONAL_SCALE_STEPS.map((step) => `${base.id}-${step}` as SemanticTokenName);
          const original = closestTonalStep(row, semanticTokens[base.id].hex);

          return (
            <section key={base.id} aria-label={t('ui.TonalScalesView.escala', { label: tx(base.label) })} className="min-h-20">
              <ul className="grid h-full grid-cols-5 sm:grid-cols-10">
                {TONAL_SCALE_STEPS.map((step, index) => {
                  const hex = row[step];
                  const token = semanticTokens[names[index]!];
                  const contrast = stepContrast(hex, surfaceHex);
                  const isSelected = selection?.base === base.id && selection.step === step;
                  const isOriginal = step === original;
                  const ring = prefersLightSelectionRing(hex) ? 'ring-white' : 'ring-black';
                  return (
                    <li key={step} className="min-h-0">
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        aria-label={t('ui.TonalScalesView.a-1-sobre-el-fondo', { label: tx(base.label), step, hex, value: contrast.ratio.toFixed(1), value2: token.source === 'override' ? ', ajustado' : '' })}
                        aria-current={isOriginal ? 'true' : undefined}
                        onClick={() => setSelection(isSelected ? null : { base: base.id, step })}
                        className={`relative flex h-full min-h-20 w-full flex-col items-start justify-between p-2.5 text-left focus-visible:z-10 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-primary/60 ${
                          isOriginal || isSelected ? `z-[1] ring-4 ring-inset ${ring}` : ''
                        } ${outOfOrder.includes(step) ? 'outline-dashed outline-2 -outline-offset-4 outline-fail' : ''}`}
                        style={{ backgroundColor: hex, color: pickReadableTextColor(hex) }}
                      >
                        <span className="text-chrome-label font-bold">
                          {step}
                          {token.source === 'override' ? ' •' : ''}
                        </span>
                        <span className="text-chrome-label font-bold tabular-nums">{hex.replace('#', '').toUpperCase()}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      {selection && selectedName && selectedBase ? (
        <div className="shrink-0 border-t border-line bg-bg px-4 pb-3 sm:px-6">
          <TonalStepEditor
            label={`${tx(selectedBase.label)} ${selection.step}`}
            hex={semanticTokens[selectedName].hex}
            surfaceHex={surfaceHex}
            adjusted={semanticTokens[selectedName].source === 'override'}
            onCommit={(hex) => replaceSemanticToken(selectedName, hex)}
            onReset={() => clearSemanticToken(selectedName)}
            onClose={() => setSelection(null)}
          />
        </div>
      ) : (
        <div className="shrink-0 border-t border-line bg-bg px-4 py-3 text-chrome-label sm:px-6">
          {disordered.map(({ base, outOfOrder }) => (
            <p key={base.id} role="status" className="mb-1 font-medium text-fail">
              {tx(base.label)}: {t('ui.TonalScalesView.los-pasos-no-son-mas', { value: outOfOrder.join(', ') })}
            </p>
          ))}
          <p className="text-muted">
          {tx('Las filas siguen tus colores de marca, de arriba abajo. El tono con anillo es el más cercano al color original. Haz clic en cualquier tono para ajustarlo.')}
          </p>
        </div>
      )}
    </div>
  );
}
