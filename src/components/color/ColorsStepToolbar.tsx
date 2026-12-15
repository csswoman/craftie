'use client';

import { Check } from 'lucide-react';

import type { CanvasViewId } from '@lib/color/canvasViews';
import { getReadableTextChoice } from '@lib/color/readableText';

import { useT, useTx } from '@/context/I18nContext';
import { useCanvasView } from '@/context/CanvasViewContext';
import { PaletteColorTools } from './PaletteColorTools';

import { CanvasVisionSelect } from './CanvasVisionSelect';
import { ColorsViewSwitch } from './ColorsViewSwitch';
import { PaletteHistoryControls } from './PaletteHistoryControls';
import { PaletteImageBlock } from './PaletteImageBlock';
import { PaletteRandomizeButton } from './PaletteRandomizeButton';
import { PreviewEditModeToggle, type PreviewEditMode } from './PreviewEditModeToggle';

const AA_TEXT = 4.5;

/** Toolbar of the Colors step: view switch, shuffle and history on the left, checks and vision on the right. */
export function ColorsStepToolbar({
  activeView,
  editable,
  palette,
  brandHexes,
  imagePreviewUrl,
  imageFileName,
  imageFingerprint,
  isUpdating,
  previewEditMode,
  onPreviewEditModeChange,
  onSelectView,
  onImageFileSelected,
  onImageRegenerate,
  imagePickerOpen = false,
  onToggleImagePicker,
}: {
  activeView: CanvasViewId;
  editable: boolean;
  /** Every role hex, for the layout thumbnails. */
  palette: string[];
  /** The brand columns shown in the palette view, for the text-contrast summary. */
  brandHexes: string[];
  imagePreviewUrl?: string | null;
  imageFileName?: string | null;
  imageFingerprint?: string | null;
  isUpdating: boolean;
  /** Set only on layout views: shows the "what a click edits" toggle. */
  previewEditMode?: PreviewEditMode;
  onPreviewEditModeChange?: (mode: PreviewEditMode) => void;
  onSelectView: (view: CanvasViewId) => void;
  onImageFileSelected?: (file: File) => void;
  onImageRegenerate?: () => void;
  imagePickerOpen?: boolean;
  onToggleImagePicker?: () => void;
}) {
  const tx = useTx();
  const t = useT();
  const { visionMode, setVisionMode } = useCanvasView();
  const grayscale = visionMode === 'achromatopsia';
  const isPaletteView = activeView === 'colors';
  const failing = brandHexes.filter((hex) => getReadableTextChoice(hex).ratio < AA_TEXT).length;

  return (
    <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-b border-line bg-bg px-3 py-2.5 sm:px-6">
      <ColorsViewSwitch activeView={activeView} palette={palette} onSelectView={onSelectView} />

      {editable ? (
        <div className="flex items-center gap-1">
          <PaletteRandomizeButton label={tx('Barajar')} />
          <PaletteHistoryControls />
        </div>
      ) : null}

      {isPaletteView && editable ? (
        <p className="hidden text-chrome-label text-muted xl:block">{tx('Bloquea un color para conservarlo')}</p>
      ) : null}

      <div className="ml-auto flex flex-wrap items-center gap-2.5">
        {previewEditMode && onPreviewEditModeChange ? (
          <PreviewEditModeToggle value={previewEditMode} onChange={onPreviewEditModeChange} />
        ) : null}

        {isPaletteView && brandHexes.length > 0 ? (
          <p role="status" className={`hidden items-center gap-1 text-chrome-label font-semibold md:flex ${failing ? 'text-fail' : 'text-pass'}`}>
            {failing === 0 ? (
              <>
                <Check className="size-4" aria-hidden="true" strokeWidth={2.5} />
                {tx(`Los ${brandHexes.length} colores pasan AA con su texto`)}
              </>
            ) : (
              tx(`${failing} de ${brandHexes.length} colores no pasan AA con su texto`)
            )}
          </p>
        ) : null}

        {isPaletteView ? (
          <button
            type="button"
            aria-pressed={grayscale}
            onClick={() => setVisionMode(grayscale ? 'none' : 'achromatopsia')}
            className="min-h-11 rounded-lg border border-line px-2.5 text-chrome-label font-semibold text-ink hover:bg-surface-raised focus-visible:ring-2 focus-visible:ring-primary aria-pressed:border-primary aria-pressed:bg-surface-raised"
          >
            {t('vision.achromatopsia')}
          </button>
        ) : null}
        <CanvasVisionSelect />

        {imagePreviewUrl && onImageFileSelected && onImageRegenerate ? (
          <>
            <span aria-hidden="true" className="hidden h-[30px] w-px bg-line sm:block" />
            <PaletteImageBlock
              previewUrl={imagePreviewUrl}
              fileName={imageFileName ?? null}
              imageFingerprint={imageFingerprint ?? null}
              isRegenerating={isUpdating}
              onFileSelected={onImageFileSelected}
              onRegenerate={onImageRegenerate}
              pickerOpen={imagePickerOpen}
              onTogglePicker={onToggleImagePicker}
            />
          </>
        ) : null}
      </div>
      {isPaletteView ? <PaletteColorTools colors={brandHexes} editable={editable} /> : null}
    </div>
  );
}
