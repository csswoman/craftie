'use client';

import { useEffect, useState } from 'react';
import type { FontAxis } from '@lib/typography/variableFonts';
import { useT } from '@/context/I18nContext';
import { getGoogleFontsCatalog } from '@/lib/browser/googleFontsCatalog';
import { getLocalFontAxes } from '@/lib/browser/customFonts';
import { loadVariableSpecimen } from '@/lib/browser/variableFonts';

const names = {
  wght: 'ui.TypeLab.weight', wdth: 'ui.TypeLab.width', slnt: 'ui.TypeLab.slant',
  ital: 'ui.TypeLab.italic', opsz: 'ui.TypeLab.optical',
} as const;

type Specimen = { alias: string; axes: FontAxis[] } | 'missing' | 'error';

export function VariableFontSpecimen({ family, weight }: { family: string; weight: number }) {
  const t = useT();
  const [specimen, setSpecimen] = useState<Specimen>();
  const [values, setValues] = useState<Record<string, number>>({});

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    async function load() {
      const local = getLocalFontAxes(family);
      if (local) {
        const axes = await local;
        signal.throwIfAborted();
        setSpecimen(axes.length ? { alias: family, axes } : 'missing');
        return;
      }
      const fonts = await getGoogleFontsCatalog();
      signal.throwIfAborted();
      const axes = fonts.find((entry) => entry.family.toLowerCase() === family.toLowerCase())?.axes;
      if (!axes?.length) {
        setSpecimen('missing');
        return;
      }
      const alias = await loadVariableSpecimen(family, axes, signal);
      setSpecimen({ alias, axes });
    }
    load().catch(() => { if (!signal.aborted) setSpecimen('error'); });
    return () => controller.abort();
  }, [family]);

  if (!specimen) return <p role="status">{t('ui.TypeLab.loadingAxes')}</p>;
  if (specimen === 'missing' || specimen === 'error') {
    return <p role="status">{t(specimen === 'missing' ? 'ui.TypeLab.noAxes' : 'ui.TypeLab.axesError')}</p>;
  }

  function valueOf(axis: FontAxis) {
    return values[axis.tag] ?? (axis.tag === 'wght'
      ? Math.min(axis.max, Math.max(axis.min, weight)) : axis.defaultValue);
  }

  const settings = specimen.axes.map((axis) => `"${axis.tag}" ${valueOf(axis)}`).join(', ');
  return (
    <div className="space-y-2">
      <p className="break-words rounded-md bg-surface p-2 text-2xl leading-tight"
        style={{ fontFamily: `${JSON.stringify(specimen.alias)}, sans-serif`, fontVariationSettings: settings }}>
        Aa · {family}
      </p>
      {specimen.axes.map((axis) => {
        const name = names[axis.tag as keyof typeof names];
        return (
          <label key={axis.tag} className="block">
            <span className="flex justify-between gap-2">
              <span>{name ? `${t(name)} (${axis.tag})` : axis.tag}</span>
              <span className="tabular-nums">{Number(valueOf(axis).toFixed(2))}</span>
            </span>
            <input type="range" className="w-full accent-primary" min={axis.min} max={axis.max}
              step={axis.tag === 'ital' ? 1 : 'any'} value={valueOf(axis)}
              onChange={(event) => setValues((previous) => ({ ...previous, [axis.tag]: event.target.valueAsNumber }))} />
          </label>
        );
      })}
      <button type="button" className="min-h-8 underline" onClick={() => setValues({})}>{t('ui.TypeLab.resetAxes')}</button>
    </div>
  );
}
