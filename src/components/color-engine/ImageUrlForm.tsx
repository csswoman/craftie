'use client';

import { useId } from 'react';
import { Button } from '@/components/ui/Button';
import { useT } from '@/context/I18nContext';

export function ImageUrlForm({ disabled, onSubmit }: {
  disabled: boolean;
  onSubmit: (url: string) => void;
}) {
  const t = useT();
  const id = useId();

  return (
    <form
      className="space-y-2"
      onSubmit={(event) => {
        event.preventDefault();
        const input = event.currentTarget.elements.namedItem('image-url') as HTMLInputElement;
        onSubmit(input.value);
      }}
    >
      <label htmlFor={id} className="block text-sm font-semibold text-ink">{t('imageUrl.label')}</label>
      <div className="flex flex-wrap gap-2">
        <input
          id={id}
          name="image-url"
          type="url"
          inputMode="url"
          placeholder="https://…"
          required
          disabled={disabled}
          className="min-h-11 min-w-0 flex-1 rounded-md border border-border bg-bg px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25"
        />
        <Button type="submit" disabled={disabled}>{t('imageUrl.extract')}</Button>
      </div>
    </form>
  );
}
