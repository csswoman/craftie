'use client';

import { useCallback, useMemo, useState } from 'react';

import {
  ACCENT_FAMILY_SIZE,
  accentFamilyLabel,
  accentFamilyPrimaryToken,
  accentSlotHex,
  nextAccentSlotHex,
} from '@lib/color/accentFamily';
import { nameForHex } from '@lib/color/naming';

import { useMinWidthQuery } from '@/lib/browser/useMinWidthQuery';
import { useRolePalette } from '@/context/RolePaletteContext';

import { AccentSlotCell } from './AccentSlotCell';
import { useT, useTx } from '@/context/I18nContext';

export type AccentSlotStripProps = {
  editable?: boolean;
  /** First family slot to show; 1 skips Acento, which the role palette already shows. */
  startIndex?: number;
  /** Full-height columns with assigned slots only, beside the role palette. */
  columns?: boolean;
  /** Colors already shown beside the strip; slots with the same hex are skipped in columns mode. */
  excludeHexes?: readonly string[];
  onOpenDetails: (hex: string, slotIndex: number) => void;
};

export function AccentSlotStrip({
  editable = true,
  startIndex = 0,
  columns = false,
  excludeHexes = [],
  onOpenDetails,
}: AccentSlotStripProps) {
  const tx = useTx();
  const t = useT();
  const {
    semanticTokens,
    rolePalette,
    replaceSemanticToken,
  } = useRolePalette();
  const isWideLayout = useMinWidthQuery(1024);
  const [activeIndex, setActiveIndex] = useState(0);
  const [varyCursorBySlot, setVaryCursorBySlot] = useState<Record<number, number>>({});
  const [copyMessage, setCopyMessage] = useState<string | null>(null);

  const slots = useMemo(() => {
    if (!semanticTokens) return [];
    const palette = Array.from({ length: ACCENT_FAMILY_SIZE }, (_, index) => {
      const hex = accentSlotHex(semanticTokens, index);
      return { hex };
    });
    return Array.from({ length: ACCENT_FAMILY_SIZE }, (_, index) => {
      const hex = accentSlotHex(semanticTokens, index);
      return {
        index,
        label: accentFamilyLabel(index),
        hex,
        name: hex
          ? nameForHex(hex, palette.filter((entry): entry is { hex: string } => entry.hex !== null))
          : tx('Sin asignar'),
      };
    });
  }, [semanticTokens, tx]);
  const visibleSlots = slots.filter(
    (slot) =>
      slot.index >= startIndex
      && (!columns || (slot.hex !== null && !excludeHexes.includes(slot.hex.toUpperCase()))),
  );
  const asColumns = columns && isWideLayout;

  const handleCopyHex = useCallback(async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex.toUpperCase());
      setCopyMessage(tx('HEX copiado'));
      window.setTimeout(() => setCopyMessage(null), 1500);
    } catch {
      setCopyMessage(tx('No se pudo copiar'));
      window.setTimeout(() => setCopyMessage(null), 1500);
    }
  }, [tx]);

  if (!semanticTokens || visibleSlots.length === 0) return null;

  return (
    <div
      className="relative flex min-h-0 flex-1 flex-col"
      style={columns ? { flexGrow: visibleSlots.length } : undefined}
    >
      {copyMessage ? (
        <p
          role="status"
          className="pointer-events-none absolute left-1/2 top-3 z-30 -translate-x-1/2 rounded-md border border-border bg-ink px-2.5 py-1 text-chrome-caption font-medium text-bg shadow-md"
        >
          {tx(copyMessage)}
        </p>
      ) : null}

      <ul
        className={`flex min-h-0 h-full flex-1 ${
          asColumns ? 'flex-row' : 'flex-col divide-y divide-white/10'
        } ${isWideLayout ? 'min-h-105' : 'min-h-0'}`}
        aria-label={t('ui.AccentSlotStrip.familia-de-acentos')}
      >
        {visibleSlots.map((slot) => (
          <AccentSlotCell
            key={slot.index}
            label={tx(slot.label)}
            name={slot.name}
            hex={slot.hex}
            expanded
            columnLayout={asColumns}
            editable={editable}
            isWideLayout={isWideLayout}
            isActive={activeIndex === slot.index}
            onSelect={() => setActiveIndex(slot.index)}
            onOpenDetails={(hex) => onOpenDetails(hex, slot.index)}
            onVary={() => {
              const cursor = varyCursorBySlot[slot.index] ?? 0;
              const step = nextAccentSlotHex(semanticTokens, slot.index, cursor, {
                fondoHex: rolePalette?.fondo.hex,
                superficieHex: rolePalette?.superficie.hex,
                textoHex: rolePalette?.texto.hex,
              });
              replaceSemanticToken(accentFamilyPrimaryToken(slot.index), step.hex);
              setVaryCursorBySlot((current) => ({
                ...current,
                [slot.index]: step.nextCursor,
              }));
            }}
            onCopyHex={() => {
              if (slot.hex) void handleCopyHex(slot.hex);
            }}
          />
        ))}
      </ul>
    </div>
  );
}
