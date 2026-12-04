'use client';

import { useT } from '@/context/I18nContext';
import { contrastRatio } from '@lib/utils/colorMath';

/**
 * Sample palette (sampled from the mascot illustration) shown as the visual
 * anchor of the empty home screen. Palette First: the only saturated colour on
 * the page. Each swatch states its real contrast ratio (Show, don't tell).
 * Decorative: the same information is conveyed by the pillars copy, so the
 * strip is hidden from assistive tech.
 */
const SAMPLE_SWATCHES = [
  { hex: '#1f3b4d', grow: 1.1 },
  { hex: '#5fb7ab', grow: 1.5 },
  { hex: '#f2b49a', grow: 1.2 },
  { hex: '#f3d98b', grow: 1.7 },
  { hex: '#f6ecd2', grow: 1 },
] as const;

const INK = '#1a2420';
const WHITE = '#ffffff';

function pickForeground(bg: string): { fg: string; ratio: number } {
  const onInk = contrastRatio(INK, bg);
  const onWhite = contrastRatio(WHITE, bg);
  return onInk >= onWhite ? { fg: INK, ratio: onInk } : { fg: WHITE, ratio: onWhite };
}

export function HeroPaletteStrip() {
  const t = useT();
  return (
    <section aria-label={t('start.samplePalette')}>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-xl text-ink">{t('start.samplePalette')}</h2>
        <p className="text-sm text-muted">{t('start.sampleContrast')}</p>
      </div>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
      {SAMPLE_SWATCHES.map(({ hex, grow }, index) => {
        const { fg, ratio } = pickForeground(hex);
        return (
          <div
            key={hex}
            style={{ backgroundColor: hex, color: fg, flexGrow: grow, '--swatch-i': index } as React.CSSProperties}
            className="swatch-paint flex min-h-32 min-w-0 flex-col justify-between rounded-lg p-4 sm:min-h-40"
          >
            <span className="font-display text-3xl font-semibold" aria-hidden="true">Aa</span>
            <div><span className="font-body text-chrome-label font-semibold uppercase tabular-nums">
              {hex.toUpperCase()}
            </span>
            <span className="block text-chrome-caption tabular-nums">
              {ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : '—'} · {ratio.toFixed(1)}:1
            </span></div>
          </div>
        );
      })}
    </div>
    </section>
  );
}
