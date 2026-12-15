'use client';

import { useId } from 'react';
import { Check, PawPrint, Star } from 'lucide-react';

import type { LandingPreviewModel } from '@lib/color/sampleColorDetails';
import {
  PetBedIllustration,
  TreatsIllustration,
} from '@/components/color/LandingProductIllustrations';
import { useT } from '@/context/I18nContext';

type LandingMiniUiPreviewProps = {
  model: LandingPreviewModel;
};

export function LandingMiniUiPreview({ model }: LandingMiniUiPreviewProps) {
  const t = useT();
  const titleId = useId();
  const { colors } = model;

  return (
    <figure
      aria-labelledby={titleId}
      className="flex w-full flex-1 flex-col overflow-hidden rounded-xl p-4 shadow-md ring-1 ring-black/10 transition-colors duration-200 motion-reduce:transition-none sm:p-5 dark:ring-white/15"
      style={{ backgroundColor: colors.background, color: colors.title }}
    >
      <figcaption id={titleId} className="sr-only">
        {t('start.previewTitle')}
      </figcaption>

      {/* Simple navbar */}
      <div className="flex items-center justify-between gap-3 border-b pb-3" style={{ borderColor: `${colors.title}25` }}>
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center rounded-[8px]"
            style={{ backgroundColor: colors.primaryButton, color: colors.primaryButtonText }}
          >
            <PawPrint className="size-3.5" strokeWidth={2.2} />
          </span>
          <span className="font-display text-chrome-body font-bold tracking-tight">
            {t('start.previewBrand')}
          </span>
        </div>

        <div className="flex items-center gap-4 text-chrome-label font-semibold" aria-hidden="true">
          <span>{t('start.previewNav1')}</span>
          <span style={{ color: colors.mutedText }}>{t('start.previewNav2')}</span>
        </div>
      </div>

      {/* Hero: Title + CTA grouped on left, Craftie mascot on right */}
      <div className="relative mt-3 grid min-h-36 grid-cols-[minmax(0,1fr)_minmax(7rem,40%)] items-center gap-1 sm:min-h-44">
        <div className="relative z-10 flex flex-col items-start gap-3 py-2">
          <p className="max-w-[12ch] font-display text-[clamp(1.65rem,3vw,2.4rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
            {t('start.previewCardTitle')}
          </p>
          <span
            aria-hidden="true"
            data-testid="landing-preview-cta"
            className="inline-flex items-center rounded-[10px] px-3.5 py-2 text-chrome-label font-semibold transition-colors duration-200 motion-reduce:transition-none"
            style={{ backgroundColor: colors.primaryButton, color: colors.primaryButtonText }}
          >
            {t('start.previewPrimaryBtn')}
          </span>
        </div>

        <div className="relative flex h-full min-h-36 items-end justify-center sm:min-h-44" aria-hidden="true">
          <span className="absolute inset-x-1 bottom-2 top-3 rounded-t-full rounded-b-[40%] opacity-60" style={{ backgroundColor: colors.secondaryCard }} />
          {/* eslint-disable-next-line @next/next/no-img-element -- Static public SVG mascot illustration. */}
          <img
            src="/craftie-img.svg"
            alt=""
            width={400}
            height={400}
            className="mascot-in relative z-10 h-auto w-full max-w-48 select-none object-contain"
            draggable={false}
          />
        </div>
      </div>

      {/* Two product cards with upper illustrated half */}
      <div className="mt-3 grid grid-cols-2 gap-3" aria-hidden="true">
        <div
          className="flex flex-col justify-between gap-2 rounded-md p-3 transition-colors duration-200 motion-reduce:transition-none"
          style={{ backgroundColor: colors.featuredCard, color: colors.featuredText }}
        >
          <div className="relative flex items-center justify-center py-1">
            <span
              className="absolute top-0 left-0 inline-flex items-center rounded-full px-2 py-0.5 text-chrome-caption font-bold"
              style={{ backgroundColor: colors.badge, color: colors.badgeText }}
            >
              {t('start.previewBadge')}
            </span>
            <PetBedIllustration
              cushionColor={colors.background}
              bedColor={colors.badge}
              inkColor={colors.featuredText}
            />
          </div>
          <div>
            <p className="text-chrome-body font-bold leading-snug">
              {t('start.previewItem1Title')}
            </p>
            <p className="mt-0.5 text-chrome-caption font-semibold">
              {t('start.previewItem1Meta')}
            </p>
          </div>
        </div>

        <div
          className="flex flex-col justify-between gap-2 rounded-md p-3 transition-colors duration-200 motion-reduce:transition-none"
          style={{ backgroundColor: colors.secondaryCard, color: colors.secondaryText }}
        >
          <div className="relative flex items-center justify-center py-1">
            <span
              className="absolute top-0 left-0 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-chrome-caption font-bold tabular-nums"
              style={{ backgroundColor: colors.rating, color: colors.ratingText }}
            >
              <Star className="size-3 fill-current" />
              4.9
            </span>
            <TreatsIllustration
              cookieColor={colors.rating}
              accentCookieColor={colors.badge}
              inkColor={colors.secondaryText}
            />
          </div>
          <div>
            <p className="text-chrome-body font-bold leading-snug">
              {t('start.previewItem2Title')}
            </p>
            <p className="mt-0.5 text-chrome-caption font-semibold">
              {t('start.previewItem2Meta')}
            </p>
          </div>
        </div>
      </div>

      {/* Single floating contrast chip measuring the visible title/bg pair */}
      <div className="mt-2.5 flex justify-end">
        <span className="inline-flex items-center gap-1 rounded-full border border-border-control bg-bg px-2.5 py-0.5 text-chrome-caption font-bold tabular-nums text-ink shadow-sm">
          <span>{t('start.previewContrastPair')}</span>
          <span aria-hidden="true">·</span>
          <span>{model.titleLevel}</span>
          {model.titleContrast >= 4.5 ? <Check className="size-3 text-pass" strokeWidth={2.5} aria-hidden="true" /> : null}
          <span>{model.titleContrast.toFixed(1)}:1</span>
        </span>
      </div>
    </figure>
  );
}
