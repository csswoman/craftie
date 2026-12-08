'use client';

import { useId } from 'react';
import { ImagePlus } from 'lucide-react';

import type { PaletteType } from '@lib/color/paletteClassification';

import { ImageUploadPreview } from '@/components/color-engine/ImageUploadPreview';
import { useT, useTx } from '@/context/I18nContext';

export type ImageUploaderProps = {
  fileName: string | null;
  hasPreview: boolean;
  isLoading: boolean;
  previewUrl: string | null;
  onFileSelected: (file: File) => void;
  onRegenerate: () => void;
  variant?: 'default' | 'embedded';
  showHeader?: boolean;
  showDropzone?: boolean;
  showChangeImageControl?: boolean;
  previewVariant?: 'default' | 'compact';
  compactTile?: boolean;
  paletteType?: PaletteType | null;
  paletteTypeOverride?: PaletteType | null;
  onPaletteTypeChange?: (type: PaletteType | null) => void;
};

const PALETTE_TYPE_LABELS: Record<PaletteType, string> = {
  pastel: 'Pastel',
  vivid: 'Viva',
  dark: 'Oscura',
  neutral: 'Neutra',
};

export function ImageUploader({
  fileName,
  hasPreview,
  isLoading,
  previewUrl,
  onFileSelected,
  onRegenerate,
  variant = 'default',
  showHeader = true,
  showDropzone = true,
  showChangeImageControl = true,
  previewVariant = 'default',
  compactTile = false,
  paletteType = null,
  paletteTypeOverride = null,
  onPaletteTypeChange,
}: ImageUploaderProps) {
  const tx = useTx();
  const t = useT();
  const isEmbedded = variant === 'embedded';
  const inputId = useId();
  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (file) {
      onFileSelected(file);
    }

    event.target.value = '';
  }

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    const file = event.dataTransfer.files[0];

    if (file) {
      onFileSelected(file);
    }
  }

  return (
    <section
      aria-label={t('ui.ImageUploader.subir-imagen-de-inspiracion')}
      aria-busy={isLoading}
      className={
        compactTile
          ? 'flex h-full flex-col'
          : isEmbedded
            ? showHeader
              ? 'mt-6 space-y-3'
              : 'space-y-3'
            : 'rounded-lg border border-border bg-surface p-5'
      }
    >
      {showHeader ? (
        <div>
          <h2 className={`font-semibold text-ink ${isEmbedded ? 'text-chrome-body' : 'text-base'}`}>{t('ui.ImageUploader.inspiracion-desde-imagen')}</h2>
          <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted">{t('ui.ImageUploader.sube-una-imagen-local-para')}</p>
        </div>
      ) : null}

      {paletteType && onPaletteTypeChange ? (
        <label className="flex items-center justify-between gap-3 font-sans text-tools-meta text-muted">
          <span>{t('ui.ImageUploader.tipo')}{' '}<strong className="font-semibold text-ink">{tx(PALETTE_TYPE_LABELS[paletteType])}</strong>
            {paletteTypeOverride ? t('ui.ImageUploader.manual') : t('ui.ImageUploader.detectado')}
          </span>
          <select
            value={paletteTypeOverride ?? ''}
            disabled={isLoading}
            onChange={(event) => onPaletteTypeChange((event.target.value || null) as PaletteType | null)}
            aria-label={t('ui.ImageUploader.sobrescribir-tipo-de-paleta')}
            className="min-h-10 rounded-[var(--chrome-radius-control)] border border-border bg-bg px-2 text-ink focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25"
          >
            <option value="">{t('ui.ImageUploader.automatico')}</option>
            {Object.entries(PALETTE_TYPE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{tx(label)}</option>
            ))}
          </select>
        </label>
      ) : null}

      {hasPreview ? (
        <ImageUploadPreview
          previewUrl={previewUrl ?? ''}
          fileName={fileName}
          isLoading={isLoading}
          onRegenerate={onRegenerate}
          variant={previewVariant}
          trailingControl={
            showChangeImageControl && previewVariant === 'compact' ? (
              <label
                htmlFor={inputId}
                className="inline-flex min-h-11 cursor-pointer items-center rounded-[var(--chrome-radius-control)] border border-border bg-surface px-[var(--chrome-space-2)] font-sans text-tools-body font-medium text-[var(--chrome-green)] transition-colors hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25"
              >{t('ui.ImageUploader.cambiar')}</label>
            ) : null
          }
        />
      ) : null}

      <input
        id={inputId}
        type="file"
        name="inspiration-image"
        accept=".jpg,.jpeg,.png,.webp"
        onChange={handleFileChange}
        className="peer sr-only"
      />

      {showDropzone && compactTile && !hasPreview ? (
        <label
          htmlFor={inputId}
          className="flex min-h-36 flex-1 cursor-pointer flex-col justify-between gap-3 rounded-md border border-dashed border-border-control bg-bg p-4 text-left transition-colors hover:bg-surface peer-focus-visible:outline-none peer-focus-visible:ring-[3px] peer-focus-visible:ring-primary/25"
          onDragOver={(event) => {
            event.preventDefault();
          }}
          onDrop={(event) => {
            event.preventDefault();
            const file = event.dataTransfer.files[0];
            if (file) onFileSelected(file);
          }}
        >
          <div>
            <div className="flex items-center gap-2.5">
              <ImagePlus aria-hidden="true" className="size-5 shrink-0 text-ink" />
              <span className="text-chrome-body font-bold text-ink">{t('start.uploadImage')}</span>
            </div>
            <p className="mt-1 text-chrome-label text-muted">{t('start.uploadHint')}</p>
          </div>
          <p className="text-chrome-caption font-medium text-muted">
            {t('ui.ImageUploader.jpg-png-o-webp-maximo')}
          </p>
        </label>
      ) : null}

      {showDropzone && !(compactTile && !hasPreview) ? (
        <div
          className={`rounded-md border border-dashed px-4 ${isEmbedded ? 'py-4' : 'py-6'} transition-colors ${
            hasPreview ? 'mt-3 border-border-control bg-bg' : `${showHeader ? 'mt-4' : ''} border-border-control bg-bg`
          }`}
          onDragOver={(event) => {
            event.preventDefault();
          }}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center gap-3 text-center">
            <p className="text-chrome-body text-ink">
              {hasPreview ? t('ui.ImageUploader.arrastra-otra-imagen-o') : t('ui.ImageUploader.arrastra-una-imagen-aqui-o')}
              <label
                htmlFor={inputId}
                className="cursor-pointer font-semibold text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25"
              >
                {hasPreview ? t('ui.ImageUploader.cambia-la-imagen') : t('ui.ImageUploader.selecciona-un-archivo')}
              </label>
            </p>
            {!hasPreview ? <p className="text-[0.8125rem] text-muted">{t('ui.ImageUploader.jpg-png-o-webp-maximo')}</p> : null}
          </div>
        </div>
      ) : null}

      {hasPreview && showChangeImageControl && previewVariant !== 'compact' ? (
        <div className="pt-2">
          <label
            htmlFor={inputId}
            className="inline-flex cursor-pointer items-center gap-2 text-[0.8125rem] font-medium text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25"
          >
            <ChangeImageIcon />{t('ui.ImageUploader.cambiar-imagen')}</label>
        </div>
      ) : null}

    </section>
  );
}

function ChangeImageIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5">
      <path
        d="M3 8h10M8 3l5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
