'use client';

import { useMemo } from 'react';

import { ACCENT_FAMILY_SIZE, accentSlotHex } from '@lib/color/accentFamily';
import type { PaletteColumnDisplay } from '@lib/color/paletteDisplay';

import { useRolePalette } from '@/context/RolePaletteContext';

import { BRAND_ROLE_IDS } from './PaletteView';

/** Hexes of the columns the palette view shows: brand roles, then assigned chart accents not already shown. */
export function useBrandHexes(columns: PaletteColumnDisplay[]): string[] {
  const { semanticTokens } = useRolePalette();
  return useMemo(() => {
    const roles = BRAND_ROLE_IDS.flatMap((role) =>
      columns.filter((column) => column.id === role).map((column) => column.hex),
    );
    if (!semanticTokens) return roles;
    const shown = new Set(roles.map((hex) => hex.toUpperCase()));
    const accents: string[] = [];
    for (let index = 1; index < ACCENT_FAMILY_SIZE; index += 1) {
      const hex = accentSlotHex(semanticTokens, index);
      if (hex && !shown.has(hex.toUpperCase())) accents.push(hex);
    }
    return [...roles, ...accents];
  }, [columns, semanticTokens]);
}
