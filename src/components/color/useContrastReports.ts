'use client';

import { useMemo } from 'react';
import {
  getRolePaletteContrastWarnings,
  hasRolePaletteContrastFailure,
} from '@lib/color/rolePaletteContrast';
import { suggestRoleContrastFixes } from '@lib/color/roleContrastFixes';
import type { RolePalette } from '@lib/color/roleTypes';
import type { ThemeId } from '@lib/color/themePalette';

import { useRolePalette } from '@/context/RolePaletteContext';

import type { ThemeContrastReport } from './PaletteCanvasNotices';

/** WCAG reports for the theme being edited and its counterpart. */
export function useContrastReports(): ThemeContrastReport[] {
  const { rolePalette, previewRolePalette, counterpartRolePalette, activeTheme } = useRolePalette();
  const liveRolePalette = previewRolePalette ?? rolePalette;

  return useMemo<ThemeContrastReport[]>(() => {
    const reports: ThemeContrastReport[] = [];
    const entries: Array<[ThemeId, RolePalette | null]> = [
      [activeTheme, liveRolePalette],
      [activeTheme === 'light' ? 'dark' : 'light', counterpartRolePalette],
    ];
    for (const [theme, palette] of entries) {
      if (palette) {
        const failure = hasRolePaletteContrastFailure(palette);
        reports.push({
          theme,
          palette,
          failure,
          warnings: getRolePaletteContrastWarnings(palette),
          fixes: failure ? suggestRoleContrastFixes(palette) : [],
        });
      }
    }
    return reports;
  }, [activeTheme, counterpartRolePalette, liveRolePalette]);
}

/** Number of failing pairs across both themes: the «N to fix» badge. */
export function countContrastIssues(reports: ThemeContrastReport[]): number {
  return reports
    .filter((report) => report.failure)
    .reduce((total, report) => total + Math.max(1, report.warnings.length), 0);
}
