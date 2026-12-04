'use client';

import { useTx } from '@/context/I18nContext';

/** Amber «N to fix» pill for contrast pairs still below AA. Renders nothing at zero. */
export function FixCountBadge({ count }: { count: number }) {
  const tx = useTx();
  if (count <= 0) return null;
  return (
    <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-attention-bg px-2 py-0.5 text-chrome-caption font-bold text-attention">
      {tx(`${count} por corregir`)}
    </span>
  );
}
