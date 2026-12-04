'use client';

import { CaseStudyIntro } from '@/components/layout/CaseStudyIntro';
import { ImageUploader } from '@/components/color-engine/ImageUploader';
import { Palette } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { HeroPaletteStrip } from '@/components/color/HeroPaletteStrip';
import { RecentProjects } from '@/components/color/RecentProjects';
import { StartFromColorForm } from '@/components/color/StartFromColorForm';
import type { LocalProject } from '@lib/studio/projectModel';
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
};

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
}: EmptyWorkspaceCardProps) {
  const t = useT();
  return (
    <section
      aria-labelledby="workspace-empty-title"
      className="m-auto grid w-full max-w-7xl items-start gap-x-12 gap-y-10 lg:grid-cols-[1.1fr_minmax(0,1fr)] lg:gap-y-14"
    >
      {/* Left: dog illustration + portfolio case-study framing. */}
      <div className="flex flex-col items-start text-left">
        {/* eslint-disable-next-line @next/next/no-img-element -- Static public SVG illustration. */}
        <img
          src="/craftie-img.svg"
          alt=""
          width={400}
          height={400}
          className="mascot-in h-auto w-full max-w-[9rem] select-none sm:max-w-[10rem] lg:-ml-4"
          draggable={false}
        />
        <div className="w-full">
          <CaseStudyIntro />
        </div>
      </div>

      {/* Right: the inspiration action card. */}
      <div className="w-full rounded-xl bg-surface-raised p-6 lg:p-8">
        <h2
          id="workspace-empty-title"
          className="text-balance font-display text-[1.75rem] font-medium leading-[1.15] text-ink"
        >
          {t('start.title')}
        </h2>
        <p className="mt-2 text-pretty text-[0.9375rem] leading-snug text-muted">
          {t('start.lead')}
        </p>

        <div className="mt-7">
          <StartFromColorForm onStart={onStartFromHex} />
        </div>

        <div className="my-6 flex items-center gap-3 text-sm text-muted" aria-hidden="true">
          <span className="h-px flex-1 bg-border" />
          <span>{t('start.or')}</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={onOpenInspiration}
            className="flex min-h-32 flex-col items-start justify-center gap-3 rounded-lg border border-border bg-bg p-4 text-left transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25"
          >
            <Palette aria-hidden="true" className="size-5 text-ink" />
            <span className="font-bold text-ink">{t('start.exploreStyles')}</span>
          </button>
          <ImageUploader
            fileName={fileName}
            hasPreview={hasPreview}
            isLoading={isImageBusy}
            previewUrl={imagePreviewUrl}
            onFileSelected={onImageFileSelected}
            onRegenerate={onImageRegenerate}
            variant="embedded"
            showHeader={false}
            showDropzone={!hasPreview}
            showChangeImageControl={false}
          />
        </div>
        <Button
          type="button"
          variant="ghost"
          className="mt-5 min-h-11 w-full rounded-lg font-semibold text-primary underline underline-offset-4"
          onClick={onLoadExample}
        >
          {t('start.loadExample')} →
        </Button>
      </div>

      {/* Bottom: sample palette, the only saturated colour on the page. */}
      <div className="lg:col-span-2">
        <HeroPaletteStrip />
        {recentProjects.length > 0 ? (
          <div className="mt-10"><RecentProjects projects={recentProjects} onOpen={onOpenProject} /></div>
        ) : null}
      </div>
    </section>
  );
}
