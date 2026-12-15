'use client';

import { useMemo } from 'react';

import { buildRolePaletteColumnsWithContrast } from '@lib/color/rolePaletteContrast';
import type { PaletteRoleId } from '@lib/color/rolePalette';

/** Brand colors lead the palette view; foundations live in the System colors drawer. */
export const BRAND_ROLE_IDS: readonly PaletteRoleId[] = ['primario', 'secundario', 'acento'];

import { useRolePalette } from '@/context/RolePaletteContext';

import { AccentSlotStrip } from './AccentSlotStrip';
import { RoleSlotStrip } from './RoleSlotStrip';

export type PaletteViewProps = {
  editable?: boolean;
  showAccents?: boolean;
  onOpenRoleDetails: (hex: string, role: PaletteRoleId) => void;
  onOpenAccentDetails: (hex: string, slotIndex: number) => void;
};

export function PaletteView({
  editable = true,
  showAccents = false,
  onOpenRoleDetails,
  onOpenAccentDetails,
}: PaletteViewProps) {
  const { rolePalette, previewRolePalette, activeRole, lockedRoles, setActiveRole } =
    useRolePalette();
  const liveRolePalette = previewRolePalette ?? rolePalette;

  const columns = useMemo(() => {
    if (!liveRolePalette) return [];
    const all = buildRolePaletteColumnsWithContrast(liveRolePalette);
    return BRAND_ROLE_IDS.flatMap((role) => all.filter((column) => column.id === role));
  }, [liveRolePalette]);

  if (!liveRolePalette || columns.length === 0) {
    return null;
  }

  function handleSelectRole(role: PaletteRoleId) {
    setActiveRole(role);
  }

  return (
    <div
      data-flow-target="role-palette"
      className="relative flex min-h-0 flex-1 flex-col"
    >
      {showAccents ? (
        <AccentSlotStrip editable={editable} onOpenDetails={onOpenAccentDetails} />
      ) : (
        <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
          <div className="flex min-h-0 min-w-0 flex-1 flex-col" style={{ flexGrow: columns.length }}>
            <RoleSlotStrip
              columns={columns}
              activeRole={activeRole}
              lockedRoles={lockedRoles}
              variant="expanded"
              editable={editable}
              onSelectRole={handleSelectRole}
              onOpenDetails={onOpenRoleDetails}
            />
          </div>
          {/* Assigned chart accents continue the row, skipping colors already shown as roles. */}
          <AccentSlotStrip
            editable={editable}
            startIndex={1}
            columns
            excludeHexes={columns.map((column) => column.hex.toUpperCase())}
            onOpenDetails={onOpenAccentDetails}
          />
        </div>
      )}
    </div>
  );
}
