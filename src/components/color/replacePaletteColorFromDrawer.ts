import { accentFamilyPrimaryToken } from '@lib/color/accentFamily';
import { normalizeHex } from '@lib/color/normalizeHex';
import type { PaletteRoleId } from '@lib/color/rolePalette';
import type { SemanticTokenName } from '@lib/color/semanticTokens';

export function replacePaletteColorFromDrawer({
  newHex,
  selectedColorHex,
  selectedAccentSlot,
  selectedRole,
  lockedSet,
  replaceRole,
  replaceSemanticToken,
  setSelectedColorHex,
}: {
  newHex: string;
  selectedColorHex: string | null;
  selectedAccentSlot: number | null;
  selectedRole: PaletteRoleId | null;
  lockedSet: Set<PaletteRoleId>;
  replaceRole: (role: PaletteRoleId, hex: string) => void;
  replaceSemanticToken: (token: SemanticTokenName, hex: string) => void;
  setSelectedColorHex: (hex: string) => void;
}): string | null {
  if (!selectedColorHex) {
    return 'No se puede sustituir este color.';
  }

  let normalized: string;

  try {
    normalized = normalizeHex(newHex);
  } catch {
    return 'Introduce un código HEX válido.';
  }

  if (normalizeHex(selectedColorHex) === normalized) {
    return null;
  }

  if (selectedRole && lockedSet.has(selectedRole)) {
    return 'Desbloquea el color para sustituirlo.';
  }

  if (selectedAccentSlot !== null) {
    replaceSemanticToken(accentFamilyPrimaryToken(selectedAccentSlot), normalized);
    setSelectedColorHex(normalized);
    return null;
  }

  if (!selectedRole) {
    return 'No se puede sustituir este color.';
  }

  replaceRole(selectedRole, normalized);
  setSelectedColorHex(normalized);
  return null;
}
