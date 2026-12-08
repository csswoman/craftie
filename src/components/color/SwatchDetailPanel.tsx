'use client';

import { X } from 'lucide-react';
import {
  pickSwatchForeground,
  wcagBadgeForRatio,
  type LandingSwatchDetails,
} from '@lib/color/sampleColorDetails';
import { TONAL_SCALE_STEPS } from '@lib/color/tonalScale';
import { Button } from '@/components/ui/Button';
import { useT, useTx } from '@/context/I18nContext';

type SwatchDetailPanelProps = {
  details: LandingSwatchDetails;
  onClose: () => void;
  onCreateFromColor?: (hex: string) => void;
};

export function SwatchDetailPanel({
  details,
  onClose,
  onCreateFromColor,
}: SwatchDetailPanelProps) {
  const t = useT();
  const tx = useTx();

  return (
    <div
      role="region"
      aria-label={t('start.swatchDetailsAria')}
      className="mt-3 rounded-md border border-border-control bg-surface-raised p-4 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="size-10 shrink-0 rounded-sm border border-black/15 dark:border-white/15"
            style={{ backgroundColor: details.hex }}
          />
          <div>
            <div className="flex flex-wrap items-baseline gap-2">
              <h3 className="text-chrome-body font-bold text-ink">{tx(details.name)}</h3>
              <span className="font-mono text-chrome-label font-semibold text-muted">
                {details.hex}
              </span>
            </div>
            <p className="font-mono text-chrome-label text-muted">{details.oklchCss}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onCreateFromColor ? (
            <Button
              type="button"
              variant="primary"
              className="min-h-10 rounded-[10px] px-3 py-1.5 text-chrome-label"
              onClick={() => onCreateFromColor(details.hex)}
            >
              {t('start.useThisColor', { hex: details.hex })}
            </Button>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            aria-label={t('start.closeDetails')}
            className="inline-flex size-10 items-center justify-center rounded-[10px] border border-border-control bg-bg text-ink transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-3.5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* OKLCH */}
        <div>
          <p className="text-chrome-label font-bold text-ink">{t('start.oklchLabel')}</p>
          <p className="mt-1 font-mono text-chrome-body font-semibold text-ink">
            {details.oklchSummary}
          </p>
          <p className="mt-0.5 font-mono text-chrome-caption text-muted">{details.oklchCss}</p>
        </div>

        {/* Contrast */}
        <div>
          <p className="text-chrome-label font-bold text-ink">{t('start.contrastLabel')}</p>
          <div className="mt-1 flex items-center gap-2">
            <span
              className="inline-flex items-center rounded-[6px] border border-black/10 px-2 py-0.5 text-chrome-label font-bold tabular-nums"
              style={{ backgroundColor: details.hex, color: details.bestTextHex }}
            >
              Aa · {details.bestTextLevel} {details.bestTextRatio.toFixed(1)}:1
            </span>
          </div>
          <p className="mt-1 text-chrome-label tabular-nums text-muted">
            {t('start.onWhite')}: {details.contrastOnWhite.toFixed(1)}:1 ({wcagBadgeForRatio(details.contrastOnWhite)})
            {' · '}
            {t('start.onDark')}: {details.contrastOnDark.toFixed(1)}:1 ({wcagBadgeForRatio(details.contrastOnDark)})
          </p>
        </div>

        {/* Recommended usage */}
        <div>
          <p className="text-chrome-label font-bold text-ink">{t('start.recommendedUse')}</p>
          <p className="mt-1 text-chrome-label leading-snug text-muted">
            {t(details.recommendedUsageKey)}
          </p>
        </div>

        {/* Tonal Scale */}
        <div>
          <p className="text-chrome-label font-bold text-ink">{t('start.scaleLabel')} (50–900)</p>
          <div className="mt-1.5 grid grid-cols-5 gap-1">
            {TONAL_SCALE_STEPS.map((step) => {
              const stepHex = details.tonalScale[step];
              const { fg } = pickSwatchForeground(stepHex);
              return (
                <div
                  key={step}
                  className="flex flex-col items-center justify-center rounded-[6px] px-1 py-1 text-center font-mono text-chrome-caption font-semibold tabular-nums"
                  style={{ backgroundColor: stepHex, color: fg }}
                >
                  <span>{step}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
