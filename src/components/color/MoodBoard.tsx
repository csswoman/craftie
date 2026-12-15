'use client';

import { useEffect, useId, useRef } from 'react';
import { Check, X } from 'lucide-react';
import { pickReadableTextColor } from '@lib/color/readableText';
import { ImageUrlForm } from '@/components/color-engine/ImageUrlForm';
import { Button } from '@/components/ui/Button';
import { useT } from '@/context/I18nContext';
import { MOOD_BOARD_LIMIT, type useMoodBoard } from './useMoodBoard';

export function MoodBoard({ board, activeColors, onApply }: {
  board: ReturnType<typeof useMoodBoard>;
  activeColors: string[];
  onApply: (colors: string[]) => void;
}) {
  const t = useT();
  const fileInputId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const disabled = board.busy || board.remaining === 0;
  const palette = board.selection.length ? board.selection : activeColors;

  return (
    <section ref={sectionRef} tabIndex={-1} aria-label={t('moodBoard.title')} className="min-h-0 space-y-4 overflow-y-auto overscroll-contain p-1">
      <div className="grid gap-4 rounded-xl border border-border bg-surface-raised p-3 sm:grid-cols-2 sm:p-4">
        <div>
          <label htmlFor={fileInputId} className="block text-sm font-semibold text-ink">{t('moodBoard.upload')}</label>
          <input
            id={fileInputId}
            type="file"
            multiple
            accept=".jpg,.jpeg,.png,.webp"
            disabled={disabled}
            onChange={(event) => {
              void board.addReferences(Array.from(event.currentTarget.files ?? []));
              event.currentTarget.value = '';
            }}
            className="mt-2 block w-full rounded-md border border-border bg-bg p-1.5 text-sm text-muted file:mr-2 file:rounded-sm file:border-0 file:bg-surface-raised file:p-2 file:font-semibold file:text-ink disabled:opacity-50"
          />
        </div>
        <ImageUrlForm disabled={disabled} onSubmit={(url) => void board.addReferences([url])} />
        <p className="text-xs text-muted sm:col-span-2">{t('moodBoard.formats', { count: MOOD_BOARD_LIMIT })}</p>
      </div>

      <div role="status" className="empty:hidden text-sm text-muted">
        {board.busy ? t('ui.PaletteFromImage.extrayendo-colores') : board.remaining === 0 ? t('moodBoard.limit', { count: MOOD_BOARD_LIMIT }) : null}
      </div>
      {board.errors.length > 0 && (
        <ul role="alert" className="space-y-1 break-words text-sm text-fail">
          {board.errors.map((error, index) => <li key={index}>{error}</li>)}
        </ul>
      )}

      {palette.length > 0 && (
        <div className="space-y-3 rounded-xl border border-border bg-bg p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-ink">{t(board.selection.length ? 'moodBoard.palette' : 'moodBoard.activePalette')}</h3>
            {board.selection.length > 0 && (
              <Button disabled={board.busy} onClick={() => onApply(board.selection)}>{t('moodBoard.apply')}</Button>
            )}
          </div>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(4.5rem,1fr))] gap-1">
            {palette.map((hex) => (
              <li key={hex} className="rounded-md px-1 py-3 text-center font-mono text-xs font-semibold"
                style={{ backgroundColor: hex, color: pickReadableTextColor(hex) }}>
                {hex.toUpperCase()}
              </li>
            ))}
          </ul>
        </div>
      )}

      {board.references.length > 0 && (
        <>
          <p className="text-sm text-muted">{t('moodBoard.selectHint')}</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {board.references.map(({ id, file, colors }) => (
              <li key={id} className="min-w-0 overflow-hidden rounded-xl border border-border bg-bg">
                <figure>
                  <ReferencePreview file={file} />
                  <figcaption className="flex items-center justify-between gap-2 px-2">
                    <span className="min-w-0 truncate text-sm font-medium text-ink">{file.name}</span>
                    <Button variant="ghost" className="size-11 shrink-0 !p-0"
                      aria-label={t('moodBoard.remove', { name: file.name })}
                      disabled={board.busy} onClick={() => {
                        sectionRef.current?.focus();
                        board.removeReference(id);
                      }}>
                      <X aria-hidden="true" className="size-4" />
                    </Button>
                  </figcaption>
                </figure>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(4rem,1fr))] gap-1 p-2 pt-0">
                  {colors.map((hex) => (
                    <button key={hex} type="button" aria-pressed={board.selection.includes(hex)}
                      onClick={() => board.toggleColor(hex)}
                      className="flex min-h-11 items-center justify-center gap-0.5 rounded-md border border-border/40 px-0.5 font-mono text-[10px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      style={{ backgroundColor: hex, color: pickReadableTextColor(hex) }}>
                      {board.selection.includes(hex) && <Check aria-hidden="true" className="size-3 shrink-0" />}
                      {hex}
                    </button>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

function ReferencePreview({ file }: { file: File }) {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const url = URL.createObjectURL(file);
    if (ref.current) ref.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  // eslint-disable-next-line @next/next/no-img-element -- Local object URL.
  return <img ref={ref} alt="" width={480} height={300} className="aspect-[8/5] h-auto w-full bg-surface-raised object-contain" />;
}
