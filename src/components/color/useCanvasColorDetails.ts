'use client';

import { useCallback, useState } from 'react';

import type { PaletteRoleId, RolePalette } from '@lib/color/rolePalette';
import type { SemanticTokenName } from '@lib/color/semanticTokens';

import { useTx } from '@/context/I18nContext';
import { replacePaletteColorFromDrawer } from './replacePaletteColorFromDrawer';

/** Which canvas color the details drawer shows, and how a replacement from it lands. */
export function useCanvasColorDetails({
  rolePalette,
  lockedSet,
  replaceRole,
  replaceSemanticToken,
}: {
  rolePalette: RolePalette | null;
  lockedSet: Set<PaletteRoleId>;
  replaceRole: (role: PaletteRoleId, hex: string) => void;
  replaceSemanticToken: (tokenName: SemanticTokenName, hex: string) => void;
}) {
  const tx = useTx();
  const [selectedColorHex, setSelectedColorHex] = useState<string | null>(null);
  const [selectedAccentSlot, setSelectedAccentSlot] = useState<number | null>(null);

  const [selectedRole, setSelectedRole] = useState<PaletteRoleId | null>(null);

  function openRoleDetails(hex: string, role: PaletteRoleId) {
    setSelectedRole(role);
    setSelectedAccentSlot(null);
    setSelectedColorHex(hex);
  }

  function openAccentDetails(hex: string, slotIndex: number) {
    setSelectedRole(slotIndex === 0 ? 'acento' : null);
    setSelectedAccentSlot(slotIndex);
    setSelectedColorHex(hex);
  }

  const closeDetails = useCallback(() => {
    setSelectedRole(null);
    setSelectedColorHex(null);
    setSelectedAccentSlot(null);
  }, []);

  function replaceFromDrawer(newHex: string): string | null {
    if (!rolePalette) {
      return tx('No se puede sustituir este color.');
    }

    return replacePaletteColorFromDrawer({
      newHex,
      selectedColorHex,
      selectedAccentSlot,
      selectedRole,
      lockedSet,
      replaceRole,
      replaceSemanticToken,
      setSelectedColorHex,
    });
  }

  return { selectedColorHex, openRoleDetails, openAccentDetails, closeDetails, replaceFromDrawer };
}
