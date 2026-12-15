'use client';

import { useState } from 'react';
import { MAX_PALETTE_COLORS, parseHexPalette } from '@lib/color/paletteAccessibility';

import { PaletteAccessibilityScore } from './PaletteAccessibilityScore';
import { PaletteContrastMatrix } from './PaletteContrastMatrix';

export function PaletteContrastTool({ mode }: { mode: 'matrix' | 'score' }) {
  const [input, setInput] = useState('#1A2420, #F4F1EA, #6955D9, #FFD784');
  const palette = parseHexPalette(input);
  const hint = 'Separa los códigos HEX por espacios, comas o saltos de línea. Se admiten #RGB y #RRGGBB.';

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border p-5">
        <label htmlFor="contrast-palette" className="block text-sm font-semibold">Colores de la paleta</label>
        <textarea
          id="contrast-palette"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          aria-describedby={palette.error ? 'palette-hint palette-error' : 'palette-hint'}
          aria-invalid={Boolean(palette.error)}
          spellCheck={false}
          maxLength={2048}
          rows={2}
          className="mt-2 w-full rounded-lg border border-border bg-bg p-3 font-mono focus-visible:ring-2 focus-visible:ring-primary"
        />
        <p id="palette-hint" className="mt-2 text-sm text-muted">{hint} Máximo {MAX_PALETTE_COLORS} colores distintos.</p>
        {palette.error && (
          <p id="palette-error" className="mt-2 break-words text-sm font-medium text-fail">
            {palette.error === 'invalid' && `Código HEX inválido: ${palette.token}`}
            {palette.error === 'minimum' && 'Introduce al menos dos colores distintos.'}
            {palette.error === 'limit' && `Introduce como máximo ${MAX_PALETTE_COLORS} colores distintos.`}
          </p>
        )}
      </div>
      {palette.colors && (mode === 'matrix'
        ? <PaletteContrastMatrix colors={palette.colors} />
        : <PaletteAccessibilityScore colors={palette.colors} />)}
    </div>
  );
}
