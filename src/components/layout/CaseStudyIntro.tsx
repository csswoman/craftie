'use client';

import type { LandingPreviewModel } from '@lib/color/sampleColorDetails';
import { LandingMiniUiPreview } from '@/components/color/LandingMiniUiPreview';
import { useT } from '@/context/I18nContext';

type CaseStudyIntroProps = {
  previewModel: LandingPreviewModel;
};

/**
 * Hero intro shown on the empty home screen alongside the live pet-shop UI preview.
 */
export function CaseStudyIntro({ previewModel }: CaseStudyIntroProps) {
  const t = useT();

  return (
    <section aria-labelledby="case-study-title" className="flex h-full w-full flex-col justify-between gap-4">
      <div className="min-w-0">
        <h2
          id="case-study-title"
          className="max-w-[22ch] text-balance font-display text-[clamp(1.75rem,3vw,2.375rem)] font-medium leading-[1.08] tracking-[-0.015em] text-ink"
        >
          {t('start.headline')}
        </h2>
        <p className="mt-2 max-w-[50ch] text-pretty text-chrome-body leading-snug text-muted">
          {t('start.subhead')}
        </p>
      </div>

      <LandingMiniUiPreview model={previewModel} />
    </section>
  );
}
