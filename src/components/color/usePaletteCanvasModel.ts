'use client';

import { useMemo } from 'react';
import { buildRolePaletteColumnsWithContrast } from '@lib/color/rolePaletteContrast';
import { PALETTE_ROLE_ORDER } from '@lib/color/rolePalette';
import type { SelectableColor } from '@lib/color/selectableColors';

import { useRolePalette } from '@/context/RolePaletteContext';

import { useContrastReports } from './useContrastReports';

/** Derived data the palette canvas renders: role columns, paint colors and contrast reports. */
export function usePaletteCanvasModel(paletteCatalog: SelectableColor[]) {
  const { rolePalette, previewRolePalette } = useRolePalette();
  const liveRolePalette = previewRolePalette ?? rolePalette;

  const columns = useMemo(
    () => (liveRolePalette ? buildRolePaletteColumnsWithContrast(liveRolePalette) : []),
    [liveRolePalette],
  );

  const paintColors = useMemo<SelectableColor[]>(() => {
    if (liveRolePalette) {
      return PALETTE_ROLE_ORDER.map((role) => ({
        id: `role-${role}`,
        name: liveRolePalette[role].name,
        hex: liveRolePalette[role].hex,
        group: 'bold',
      }));
    }
    return paletteCatalog;
  }, [liveRolePalette, paletteCatalog]);

  const contrastReports = useContrastReports();

  return { columns, paintColors, contrastReports, hasPalette: columns.length > 0 && liveRolePalette !== null };
}
