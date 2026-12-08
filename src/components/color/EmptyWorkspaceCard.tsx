'use client';

import { useMemo, useState, useSyncExternalStore, type ReactNode } from 'react';
import { Palette } from 'lucide-react';
import { useTheme } from 'next-themes';

import {
  buildLandingPreviewModel,
  LANDING_STYLE_PREVIEWS,
} from '@lib/color/sampleColorDetails';
import { resolveActiveThemeFromUi } from '@lib/color/themePalette';
import type { LocalProject } from '@lib/studio/projectModel';
import { DESIGN_STYLES } from '@lib/styles/presets';
import { ImageUploader } from '@/components/color-engine/ImageUploader';
import { HeroPaletteStrip } from '@/components/color/HeroPaletteStrip';
import { RecentProjects } from '@/components/color/RecentProjects';
import { StartFromColorForm } from '@/components/color/StartFromColorForm';
import { CaseStudyIntro } from '@/components/layout/CaseStudyIntro';
import { useT } from '@/context/I18nContext';

export type EmptyWorkspaceCardProps = {
  fileName: string | null;
  hasPreview: boolean;
  imagePreviewUrl: string | null;
  isImageBusy: boolean;
  onImageFileSelected: (file: File) => void;
  onImageRegenerate: () => void;
  onOpenInspiration: () => void;
  onStartFromHex: (hex: string) => string | null;
  onLoadExample: () => void;
  recentProjects: LocalProject[];
  onOpenProject: (project: LocalProject) => void;
  draftPrompt: ReactNode;
};

const emptySubscribe = () => () => {};

export function EmptyWorkspaceCard({
  fileName,
  hasPreview,
  imagePreviewUrl,
  isImageBusy,
  onImageFileSelected,
  onImageRegenerate,
  onOpenInspiration,
  onStartFromHex,
  onLoadExample,
  recentProjects,
  onOpenProject,
  draftPrompt,
}: EmptyWorkspaceCardProps) {
  const t = useT();
  const { resolvedTheme } = useTheme();
  const hydrated = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const previewTheme = hydrated ? resolveActiveThemeFromUi(resolvedTheme) : 'dark';

  const [typedHex, setTypedHex] = useState<string | null>(null);
  const [selectedSwatchHex, setSelectedSwatchHex] = useState<string | null>(null);

  const previewModel = useMemo(
    () =>
      buildLandingPreviewModel({
        typedHex,
        selectedSwatchHex,
        theme: previewTheme,
      }),
    [typedHex, selectedSwatchHex, previewTheme],
  );

  function handleTypedColorChange(hex: string | null) {
    setTypedHex(hex);
    if (hex) {
      setSelectedSwatchHex(null);
    }
  }

  function handleSelectSwatch(hex: string | null) {
    setSelectedSwatchHex(hex);
    if (hex) {
      setTypedHex(null);
    }
  }

  return (
    <section
      aria-labelledby="workspace-empty-title"
      className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)] items-stretch gap-x-10 gap-y-5 lg:my-auto lg:grid-cols-[1.12fr_minmax(0,1fr)] lg:gap-y-5"
    >
      {/* Left: headline + live pet-shop UI preview with peeking mascot (top & bottom aligned with card). */}
      <div className="flex h-full flex-col">
        <CaseStudyIntro previewModel={previewModel} />
      </div>

      {/* Right: the inspiration action card. */}
      <div className="flex h-full w-full flex-col justify-between rounded-lg border border-border/60 bg-surface-raised p-5 lg:p-6">
        <div>
          <h2
            id="workspace-empty-title"
            className="text-balance font-display text-[1.75rem] font-medium leading-[1.15] text-ink"
          >
            {t('start.title')}
          </h2>
          <p className="mt-1.5 text-pretty text-chrome-body leading-snug text-muted">
            {t('start.lead')}
          </p>
          {draftPrompt}

          <div className="mt-5">
            <StartFromColorForm
              onStart={onStartFromHex}
              onPreviewColorChange={handleTypedColorChange}
            />
          </div>
        </div>

        <div>
          <div className="my-4 flex items-center gap-3 text-chrome-label text-muted" aria-hidden="true">
            <span className="h-px flex-1 bg-border" />
            <span>{t('start.or')}</span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <div className="grid items-stretch gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={onOpenInspiration}
              className="flex h-full min-h-36 cursor-pointer flex-col justify-between gap-3 rounded-md border border-border-control bg-bg p-4 text-left transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <Palette aria-hidden="true" className="size-5 shrink-0 text-ink" />
                  <span className="text-chrome-body font-bold text-ink">{t('start.exploreStyles')}</span>
                </div>
                <p className="mt-1 text-chrome-label text-muted">
                  {t('start.exploreStylesCount', { count: DESIGN_STYLES.length })}
                </p>
              </div>

              <div className="grid w-full grid-cols-2 gap-1.5" aria-hidden="true">
                {LANDING_STYLE_PREVIEWS.map((style) => (
                  <div
                    key={style.id}
                    className="flex h-3.5 overflow-hidden rounded-[4px] border border-black/10 dark:border-white/10"
                  >
                    {style.thumbnailColors.map((swatchHex, idx) => (
                      <span
                        key={`${style.id}-${idx}`}
                        className="flex-1"
                        style={{ backgroundColor: swatchHex }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </button>

            <ImageUploader
              fileName={fileName}
              hasPreview={hasPreview}
              isLoading={isImageBusy}
              previewUrl={imagePreviewUrl}
              onFileSelected={onImageFileSelected}
              onRegenerate={onImageRegenerate}
              variant="embedded"
              compactTile
              showHeader={false}
              showDropzone={!hasPreview}
              showChangeImageControl={false}
            />
          </div>
        </div>
      </div>

      {/* Bottom: interactive sample palette + recent projects. */}
      <div className="lg:col-span-2">
        <HeroPaletteStrip
          swatches={previewModel.swatches}
          selectedHex={selectedSwatchHex}
          onSelectHex={handleSelectSwatch}
          onLoadExample={onLoadExample}
          onCreateFromColor={(hex) => {
            onStartFromHex(hex);
          }}
        />
        {recentProjects.length > 0 ? (
          <div className="mt-8">
            <RecentProjects projects={recentProjects} onOpen={onOpenProject} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
