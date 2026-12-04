'use client';

import { useState, type ReactNode } from 'react';

import { useTx } from '@/context/I18nContext';

import { TypeArticleView, TypeSpecimenView, type TypeShowcaseProps } from './TypeShowcaseViews';

type TypeCanvasView = 'scale' | 'specimen' | 'article';

const VIEWS: { id: TypeCanvasView; label: string }[] = [
  { id: 'scale', label: 'Escala' },
  { id: 'specimen', label: 'Espécimen' },
  { id: 'article', label: 'Artículo' },
];

/**
 * Typography canvas with three ways to read the same settings. Switching view
 * never changes the type data, so it is a segmented control, not tabs.
 */
export function TypographyCanvasViews({ scaleView, ...showcase }: TypeShowcaseProps & { scaleView: ReactNode }) {
  const tx = useTx();
  const [view, setView] = useState<TypeCanvasView>('scale');

  return (
    <div className="space-y-4">
      <div role="radiogroup" aria-label={tx('Vista de tipografía')} className="inline-flex rounded-xl bg-surface-raised p-1">
        {VIEWS.map((option) => {
          const checked = option.id === view;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={checked}
              onClick={() => setView(option.id)}
              className={`min-h-9 rounded-lg px-4 text-chrome-label font-semibold transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/30 ${
                checked ? 'bg-bg text-ink shadow-(--shadow-float)' : 'text-muted hover:text-ink'
              }`}
            >
              {tx(option.label)}
            </button>
          );
        })}
      </div>
      {view === 'scale' ? scaleView : view === 'specimen' ? <TypeSpecimenView {...showcase} /> : <TypeArticleView {...showcase} />}
    </div>
  );
}
