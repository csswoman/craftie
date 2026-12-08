'use client';

import { useMemo } from 'react';

import {
  inspectLandingSwatch,
  pickSwatchForeground,
  type LandingSwatchItem,
} from '@lib/color/sampleColorDetails';
import { SwatchDetailPanel } from '@/components/color/SwatchDetailPanel';
import { useT } from '@/context/I18nContext';

type HeroPaletteStripProps = {
  swatches: readonly LandingSwatchItem[];
  selectedHex: string | null;
  onSelectHex: (hex: string | null) => void;
  onLoadExample: () => void;
  onCreateFromColor?: (hex: string) => void;
};

export function HeroPaletteStrip({
  swatches,
  selectedHex,
  onSelectHex,
  onLoadExample,
  onCreateFromColor,
}: HeroPaletteStripProps) {
  const t = useT();
  const details = useMemo(
    () => (selectedHex ? inspectLandingSwatch(selectedHex) : null),
    [selectedHex],
  );

  return (
    <section aria-label={t('start.samplePalette')}>
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="font-display text-chrome-section font-medium text-ink">{t('start.samplePalette')}</h2>
          <p className="text-chrome-label text-muted">{t('start.sampleContrast')}</p>
        </div>
        <button
          type="button"
          onClick={onLoadExample}
          className="inline-flex min-h-10 items-center rounded-[10px] px-2.5 py-1 text-chrome-body font-semibold text-primary underline underline-offset-4 transition-colors hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25"
        >
          {t('start.loadExample')} →
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {swatches.map(({ hex, grow, roleKey }, index) => {
          const { fg, ratio, level } = pickSwatchForeground(hex);
          const isSelected = selectedHex === hex;

          return (
            <button
              key={`${roleKey}-${hex}`}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectHex(isSelected ? null : hex)}
              style={{
                backgroundColor: hex,
                color: fg,
                flexGrow: grow,
                '--swatch-i': index,
              } as React.CSSProperties}
              className={`swatch-paint flex min-h-22 min-w-0 cursor-pointer flex-col justify-between rounded-md border border-black/15 p-3 text-left transition-transform last:col-span-2 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:min-h-24 sm:last:col-span-1 dark:border-white/15 ${
                isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-bg' : ''
              }`}
            >
              <div className="flex w-full items-baseline justify-between gap-1.5">
                <span className="min-w-0 truncate text-chrome-caption font-bold uppercase">
                  {t(roleKey)}
                </span>
                <span className="shrink-0 font-display text-chrome-section font-semibold leading-none" aria-hidden="true">
                  Aa
                </span>
              </div>
              <div>
                <span className="block font-mono text-chrome-body font-bold uppercase tabular-nums">
                  {hex}
                </span>
                <span className="mt-0.5 block text-chrome-label font-semibold tabular-nums">
                  {level} · {ratio.toFixed(1)}:1
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {details ? (
        <SwatchDetailPanel
          details={details}
          onClose={() => onSelectHex(null)}
          onCreateFromColor={onCreateFromColor}
        />
      ) : null}
    </section>
  );
}
