'use client';

import { useState } from 'react';

import { LAYOUT_VIEW_IDS, isLayoutView, type CanvasViewId } from '@lib/color/canvasViews';

import { useTx } from '@/context/I18nContext';

import { CanvasViewSelector } from './CanvasViewSelector';

type Segment = 'palette' | 'tones' | 'layouts';

function segmentForView(view: CanvasViewId): Segment {
  if (view === 'scales') return 'tones';
  if (isLayoutView(view)) return 'layouts';
  return 'palette';
}

/**
 * Segmented view control of the Colors step: the palette, its tones, or the
 * palette applied to a layout. Layouts remembers the last one chosen and shows
 * a picker beside it to switch between them.
 */
export function ColorsViewSwitch({
  activeView,
  palette,
  onSelectView,
}: {
  activeView: CanvasViewId;
  palette: string[];
  onSelectView: (view: CanvasViewId) => void;
}) {
  const tx = useTx();
  const active = segmentForView(activeView);
  const [lastLayout, setLastLayout] = useState<CanvasViewId>('dashboard');
  // Remember the layout during render, so returning to Layouts reopens it.
  if (isLayoutView(activeView) && activeView !== lastLayout) setLastLayout(activeView);

  const segments: { id: Segment; label: string; view: CanvasViewId }[] = [
    { id: 'palette', label: tx('Paleta'), view: 'colors' },
    { id: 'tones', label: tx('Tonos'), view: 'scales' },
    { id: 'layouts', label: `${tx('Diseños')} · ${LAYOUT_VIEW_IDS.length}`, view: lastLayout },
  ];

  return (
    <div className="flex shrink-0 items-center gap-2">
      <div
        role="group"
        aria-label={tx('Vista de colores')}
        className="flex items-center gap-0.5 rounded-xl bg-surface p-1"
      >
        {segments.map((segment) => {
          const selected = segment.id === active;
          return (
            <button
              key={segment.id}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                if (!selected) onSelectView(segment.view);
              }}
              className={`inline-flex min-h-9 items-center whitespace-nowrap rounded-lg px-3.5 text-chrome-label font-semibold transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25 ${
                selected ? 'bg-surface-raised text-ink shadow-sm' : 'text-muted hover:text-ink'
              }`}
            >
              {segment.label}
            </button>
          );
        })}
      </div>
      {active === 'layouts' ? (
        <CanvasViewSelector
          activeId={activeView}
          palette={palette}
          ids={LAYOUT_VIEW_IDS}
          onSelect={onSelectView}
        />
      ) : null}
    </div>
  );
}
