'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Pipette } from 'lucide-react';
import { formatInspectorColor, INSPECTOR_COLOR_SPACES, type InspectorColorSpace } from '@lib/color/inspectorColorSpace';
import { tryParseColorToHex } from '@lib/color/normalizeHex';
import { useT } from '@/context/I18nContext';
import { pickScreenColor, supportsScreenColorPicker } from '@/lib/browser/screenColorPicker';

const control = 'min-h-11 rounded-lg border border-border-control bg-bg px-2 text-base text-ink focus-visible:ring-2 focus-visible:ring-primary';

export function InspectorColorPicker({ hex, onApply }: { hex: string; onApply?: (hex: string) => void }) {
  const t = useT();
  const [space, setSpace] = useState<InspectorColorSpace>('oklch');
  const [draft, setDraft] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'invalid' | 'samplingFailed' | null>(null);
  const [sampling, setSampling] = useState(false);
  const request = useRef<AbortController | null>(null);
  const textRef = useRef<HTMLInputElement>(null);
  const id = useId();
  const value = draft ?? formatInspectorColor(hex, space);
  const previewHex = tryParseColorToHex(value) ?? hex;

  useEffect(() => () => request.current?.abort(), []);

  function updateDraft(next: string | null) {
    setDraft(next);
    setFeedback(null);
  }

  async function sampleColor() {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setSampling(true);
    try {
      const sampled = await pickScreenColor(controller.signal);
      if (sampled && !controller.signal.aborted) updateDraft(formatInspectorColor(sampled, space));
    } catch {
      if (!controller.signal.aborted) setFeedback('samplingFailed');
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setSampling(false);
    }
  }

  return (
    <form
      aria-label={t('colorTools.picker')}
      className="mb-4 border-b border-border pb-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (!onApply || draft === null) return;
        const next = tryParseColorToHex(value);
        if (!next) {
          setFeedback('invalid');
          textRef.current?.focus();
          return;
        }
        onApply(next);
        updateDraft(null);
      }}
    >
      <div className="flex flex-wrap items-end gap-2">
        <label className="flex flex-col gap-1 text-chrome-label font-semibold">
          {t('colorTools.space')}
          <select name="space" className={control} value={space} disabled={sampling} onChange={(event) => {
            const next = event.target.value as InspectorColorSpace;
            setSpace(next);
            if (draft !== null && tryParseColorToHex(draft)) updateDraft(formatInspectorColor(previewHex, next));
          }}>
            {INSPECTOR_COLOR_SPACES.map((option) => <option key={option} value={option}>{option.toUpperCase()}</option>)}
          </select>
        </label>
        <label className="flex min-w-0 flex-1 basis-44 flex-col gap-1 text-chrome-label font-semibold">
          {t('colorTools.value')}
          <input
            ref={textRef}
            name="color"
            className={`${control} w-full min-w-0 font-mono`}
            value={value}
            onChange={(event) => updateDraft(event.target.value)}
            readOnly={!onApply || sampling}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-invalid={feedback === 'invalid' || undefined}
            aria-describedby={feedback ? id : undefined}
          />
        </label>
      </div>
      {onApply ? (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <input
            type="color"
            name="visual-color"
            aria-label={t('colorTools.visualPicker')}
            className={`${control} w-12 cursor-pointer p-1`}
            value={previewHex.toLowerCase()}
            disabled={sampling}
            onChange={(event) => updateDraft(formatInspectorColor(event.target.value, space))}
          />
          {supportsScreenColorPicker() ? (
            <button type="button" className={`${control} inline-flex items-center gap-1 text-chrome-label`} disabled={sampling} onClick={() => void sampleColor()}>
              <Pipette size={16} aria-hidden="true" />
              {t('colorTools.eyedropper')}
            </button>
          ) : null}
          <button type="submit" disabled={sampling || draft === null} className={`${control} text-chrome-label font-semibold disabled:opacity-50`}>
            {t('colorTools.apply')}
          </button>
        </div>
      ) : null}
      <p id={id} role="status" className={feedback ? 'mt-2 text-chrome-label text-fail' : 'sr-only'}>
        {feedback ? t(`colorTools.${feedback}`) : ''}
      </p>
    </form>
  );
}
