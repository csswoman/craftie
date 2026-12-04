'use client';

import type { CanvasViewId } from '@lib/color/canvasViews';

import { FixCountBadge } from '@/components/color/FixCountBadge';
import { countContrastIssues, useContrastReports } from '@/components/color/useContrastReports';
import { useCanvasView } from '@/context/CanvasViewContext';
import { useTx } from '@/context/I18nContext';

export type WorkspaceStepId = 'colors' | 'typography' | 'guide';

const STEPS: { id: WorkspaceStepId; label: string }[] = [
  { id: 'colors', label: 'Colores' },
  { id: 'typography', label: 'Tipografía' },
  { id: 'guide', label: 'Guía de marca' },
];

const STEP_VIEW: Record<WorkspaceStepId, CanvasViewId> = {
  colors: 'colors',
  typography: 'type-scale',
  guide: 'style-guide',
};

export function stepForView(view: CanvasViewId): WorkspaceStepId {
  if (view === 'type-scale') return 'typography';
  if (view === 'style-guide') return 'guide';
  return 'colors';
}

/**
 * Top-level navigation between the three workspace steps. It is the only
 * control that changes step, so the sidebar and canvas keep one job each.
 */
export function WorkspaceStepTabs({
  onSidebarTabChange,
}: {
  onSidebarTabChange: (tab: 'colors' | 'typography') => void;
}) {
  const tx = useTx();
  const { activeView, selectView } = useCanvasView();
  const activeStep = stepForView(activeView);
  const issues = countContrastIssues(useContrastReports());

  function selectStep(step: WorkspaceStepId) {
    if (step === activeStep) return;
    onSidebarTabChange(step === 'typography' ? 'typography' : 'colors');
    selectView(STEP_VIEW[step]);
  }

  return (
    <nav aria-label={tx('Pasos del proyecto')} className="flex min-w-0 items-stretch self-stretch">
      <ol className="flex min-w-0 items-stretch gap-1">
        {STEPS.map((step, index) => {
          const active = step.id === activeStep;
          return (
            <li key={step.id} className="flex">
              <button
                type="button"
                aria-current={active ? 'step' : undefined}
                onClick={() => selectStep(step.id)}
                className={`relative inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap px-4 text-[0.9375rem] transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-primary/30 after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:rounded-full after:transition-colors ${
                  active
                    ? 'font-bold text-ink after:bg-clay'
                    : 'font-medium text-muted after:bg-transparent hover:bg-surface-raised hover:text-ink'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`grid size-5.5 place-items-center rounded-full text-chrome-caption font-bold ${
                    active ? 'bg-clay text-bg' : 'bg-surface-raised text-ink'
                  }`}
                >
                  {index + 1}
                </span>
                {tx(step.label)}
                {step.id === 'colors' ? <FixCountBadge count={issues} /> : null}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
