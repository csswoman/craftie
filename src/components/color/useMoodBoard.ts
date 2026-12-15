'use client';

import { useState } from 'react';
import { useT, useTx } from '@/context/I18nContext';
import { extractPaletteColorsFromImage } from '@/lib/browser/imageExtractor';
import { fetchImageFile, ImageUrlError } from '@/lib/browser/fetchImageFile';

export const MOOD_BOARD_LIMIT = 12;

type Reference = {
  id: string;
  file: File;
  colors: string[];
};

export function useMoodBoard() {
  const t = useT();
  const tx = useTx();
  const [references, setReferences] = useState<Reference[]>([]);
  const [selection, setSelection] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const remaining = MOOD_BOARD_LIMIT - references.length;

  async function addReferences(sources: Array<File | string>) {
    if (busy || remaining === 0 || sources.length === 0) return;
    setBusy(true);
    setErrors([]);
    const failures = sources.length > remaining ? [t('moodBoard.limit', { count: MOOD_BOARD_LIMIT })] : [];
    try {
      for (const source of sources.slice(0, remaining)) {
        try {
          const file = typeof source === 'string' ? await fetchImageFile(source) : source;
          const colors = await extractPaletteColorsFromImage(file, 0, 'paint');
          const reference = { id: crypto.randomUUID(), file, colors: colors.map(({ hex }) => hex.toUpperCase()) };
          setReferences((current) => [...current, reference]);
        } catch (cause) {
          const message = cause instanceof ImageUrlError
            ? t(cause.key)
            : cause instanceof Error ? tx(cause.message) : t('moodBoard.readFailed');
          failures.push(typeof source === 'string' ? message : `${source.name} — ${message}`);
        }
      }
    } finally {
      setErrors(failures);
      setBusy(false);
    }
  }

  function removeReference(id: string) {
    const next = references.filter((reference) => reference.id !== id);
    const remainingColors = new Set(next.flatMap(({ colors }) => colors));
    setReferences(next);
    setSelection((current) => current.filter((hex) => remainingColors.has(hex)));
  }

  function toggleColor(hex: string) {
    setSelection((current) => current.includes(hex) ? current.filter((color) => color !== hex) : [...current, hex]);
  }

  return { references, remaining, selection, busy, errors, addReferences, removeReference, toggleColor };
}
