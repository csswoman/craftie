'use client';

import { useId } from 'react';
import { Check, PawPrint, Star } from 'lucide-react';

import type { LandingPreviewModel } from '@lib/color/sampleColorDetails';
import {
  HarnessIllustration,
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
      className="flex w-full flex-1 flex-col overflow-hidden rounded-md p-4 shadow-md ring-1 ring-black/10 transition-colors duration-200 motion-reduce:transition-none dark:ring-white/15"
      style={{ backgroundColor: colors.background, color: colors.title }}
    >
      <figcaption id={titleId} className="sr-only">
        {t('start.previewTitle')}
      </figcaption>

      {/* Simple navbar */}
      <div className="flex items-center justify-between gap-3">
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
      <div className="mt-2.5 grid grid-cols-[1fr_auto] items-center gap-3">
        <div className="flex flex-col items-start gap-2">
          <p className="font-display text-[1.75rem] font-semibold leading-[1.08] tracking-[-0.015em]">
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

        {/* eslint-disable-next-line @next/next/no-img-element -- Static public SVG mascot illustration. */}
        <img
          src="/craftie-img.svg"
          alt=""
          width={400}
          height={400}
          className="mascot-in h-auto w-20 shrink-0 select-none sm:w-24"
          draggable={false}
        />
      </div>

      {/* Two product cards with upper illustrated half */}
      <div className="mt-2.5 grid grid-cols-2 gap-3" aria-hidden="true">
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
            <HarnessIllustration
              strapColor={colors.background}
              trimColor={colors.badge}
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
