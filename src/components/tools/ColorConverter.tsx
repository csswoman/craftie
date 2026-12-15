'use client';

import { useState } from 'react';
import { COLOR_FORMATS, convertColor } from '@lib/color/convertColor';

export function ColorConverter() {
  const [input, setInput] = useState('#6955D9');
  const result = convertColor(input);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <div className="min-w-0 rounded-xl border border-border p-5">
        <label htmlFor="converter-color" className="block text-sm font-semibold">Color de origen</label>
        <input
          id="converter-color"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          aria-describedby="converter-hint"
          aria-invalid={!result}
          autoComplete="off"
          spellCheck={false}
          maxLength={160}
          className="mt-2 min-h-11 w-full rounded-lg border border-border bg-bg px-3 font-mono focus-visible:ring-2 focus-visible:ring-primary"
        />
        <p id="converter-hint" className="mt-2 break-words text-sm text-muted">
          {result ? 'Ejemplos: #6955D9, rgb(105 85 217), oklch(0.55 0.19 285).' : 'Escribe un color CSS válido y opaco.'}
        </p>
        {result && <div aria-hidden="true" className="mt-5 h-28 rounded-lg border border-border" style={{ backgroundColor: result.values.OKLCH }} />}
      </div>
      {result && (
        <div className="min-w-0 rounded-xl border border-border p-5">
          <dl className="divide-y divide-border">
            {COLOR_FORMATS.map((format) => (
              <div key={format} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-3 py-3 first:pt-0 last:pb-0">
                <dt className="text-sm font-semibold">{format}</dt>
                <dd><code className="break-words text-sm">{result.values[format]}</code></dd>
              </div>
            ))}
          </dl>
          {result.outsideSrgb && <p className="mt-4 text-sm text-muted">El color está fuera de sRGB. HEX, RGB y HSL muestran una aproximación dentro de sRGB.</p>}
        </div>
      )}
    </div>
  );
}
