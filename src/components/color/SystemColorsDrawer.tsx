'use client';

import { useId, useState, type ReactNode } from 'react';

import { useRolePalette } from '@/context/RolePaletteContext';
import { useTx } from '@/context/I18nContext';

import { FixCountBadge } from './FixCountBadge';
import { PaletteCanvasNotices } from './PaletteCanvasNotices';
import { useApplyContrastFix } from './useApplyContrastFix';
import { countContrastIssues, useContrastReports } from './useContrastReports';

/**
 * Collapsible bar under the Colors canvas. It holds everything that is not a
 * brand color (foundations, neutral scale, status colors, chart series and
 * source colors) plus the contrast pairs that still need a fix.
 */
export function SystemColorsDrawer({ panel, editable = true }: { panel: ReactNode; editable?: boolean }) {
  const tx = useTx();
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const { activeTheme, setActiveTheme, replaceRoles, lockedRolesByTheme } = useRolePalette();
  const reports = useContrastReports();
  const issues = countContrastIssues(reports);
  const contrastFix = useApplyContrastFix({ activeTheme, setActiveTheme, replaceRoles, lockedRolesByTheme });

  return (
    <section
      aria-label={tx('Colores del sistema')}
      className="hidden shrink-0 flex-col border-t border-border bg-surface lg:flex"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-12 w-full items-center gap-3 px-6 text-left transition-colors hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-primary/25"
      >
        <span className="text-chrome-label font-bold text-ink">{tx('Colores del sistema')}</span>
        <span className="truncate text-chrome-label text-muted">
          {tx('Fundaciones, neutros, estado y series de gráficos')}
        </span>
        <FixCountBadge count={issues} />
        <span className="ml-auto text-chrome-label font-bold text-ink">{tx(open ? 'Ocultar' : 'Mostrar')}</span>
      </button>

      {open ? (
        <div
          id={panelId}
          className="grid h-[min(46vh,520px)] min-h-0 grid-cols-[minmax(0,420px)_minmax(0,1fr)] gap-6 border-t border-line px-6 pb-4 pt-3"
        >
          <div className="scrollbar-chrome min-h-0 overflow-y-auto">
            {issues > 0 ? (
              <PaletteCanvasNotices
                inline
                activeTheme={activeTheme}
                reports={reports}
                onApplyFix={editable ? contrastFix.applyFix : undefined}
                onApplyAll={editable ? contrastFix.applyAll : undefined}
              />
            ) : (
              <p className="text-chrome-label text-muted">
                {tx('Todos los pares del sistema pasan AA en los dos temas.')}
              </p>
            )}
          </div>
          <div className="flex min-h-0 max-w-3xl flex-col">{panel}</div>
        </div>
      ) : null}
    </section>
  );
}
