'use client';

import { useId, useState } from 'react';

import { tryParseColorToHex } from '@lib/color/normalizeHex';
import { Button } from '@/components/ui/Button';
import { useT, useTx } from '@/context/I18nContext';

type StartFromColorFormProps = {
  onStart: (color: string) => string | null;
  onPreviewColorChange?: (hex: string | null) => void;
};

const EXAMPLE_HEX = '#1F3B4D';

export function StartFromColorForm({
  onStart,
  onPreviewColorChange,
}: StartFromColorFormProps) {
  const tx = useTx();
  const t = useT();
  const inputId = useId();
  const errorId = useId();
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | null>(null);

  const parsedHex = tryParseColorToHex(value);
  const pickerHex = parsedHex ?? EXAMPLE_HEX;

  function updateValue(next: string) {
    setValue(next);
    setError(null);
    onPreviewColorChange?.(tryParseColorToHex(next));
  }

  function submit() {
    if (value.trim().length === 0) {
      setError(t('start.hexRequired'));
      return;
    }
    setError(onStart(value));
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <div className="mb-2">
        <label htmlFor={inputId} className="flex items-center gap-2 text-chrome-body font-bold text-ink">
          {t('start.fromHex')}
        </label>
      </div>

      <div className="flex gap-2">
        <div className="flex min-h-11 min-w-0 flex-1 items-center gap-2.5 rounded-[10px] border border-border-control bg-bg pl-1.5 pr-3 focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/25">
          <input
            type="color"
            value={pickerHex}
            aria-label={t('start.pickColor')}
            onChange={(event) => updateValue(event.target.value.toUpperCase())}
            className="size-8 shrink-0 cursor-pointer appearance-none rounded-[6px] border border-border-control bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [&::-moz-color-swatch]:rounded-[5px] [&::-moz-color-swatch]:border-none [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-[5px] [&::-webkit-color-swatch]:border-none"
          />
          <input
            id={inputId}
            type="text"
            value={value}
            placeholder={t('start.colorPlaceholder')}
            autoComplete="off"
            spellCheck={false}
            aria-invalid={error !== null}
            aria-describedby={error ? errorId : undefined}
            onChange={(event) => updateValue(event.target.value)}
            className="min-h-10 min-w-0 flex-1 bg-transparent text-chrome-body text-ink placeholder:text-muted focus:outline-none"
          />
        </div>

        <Button type="submit" variant="primary" className="min-h-11 shrink-0 rounded-[10px] px-3 font-semibold sm:px-4">
          {t('start.createPalette')}
        </Button>
      </div>

      <div className="mt-2.5 flex items-center gap-2">
        <span className="text-chrome-label font-medium text-muted">{t('start.example')}</span>
        <button
          type="button"
          onClick={() => updateValue(EXAMPLE_HEX)}
          className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full border border-border-control bg-bg px-2.5 py-0.5 font-mono text-chrome-label font-semibold text-ink transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25"
        >
          <span
            aria-hidden="true"
            className="size-2.5 rounded-full border border-black/15"
            style={{ backgroundColor: EXAMPLE_HEX }}
          />
          {EXAMPLE_HEX}
        </button>
      </div>

      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-chrome-caption font-medium text-fail">
          {tx(error)}
        </p>
      ) : null}
    </form>
  );
}
