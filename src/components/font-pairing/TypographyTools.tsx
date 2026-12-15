'use client';

import { useState, type ReactNode } from 'react';
import type { AppliedTypography } from '@lib/typography/typeState';
import type { FontPair } from '@lib/typography/pairings';
import { useRolePalette } from '@/context/RolePaletteContext';
import { useT } from '@/context/I18nContext';
import { PairingSuggestions } from './PairingSuggestions';
import { ReadabilityReport } from './ReadabilityReport';
import { VariableFontSpecimen } from './VariableFontSpecimen';
import { PaletteIconSet } from './PaletteIconSet';

function Tool({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <details onToggle={(event) => setOpen(event.currentTarget.open)} className="rounded-md border border-border bg-bg">
      <summary className="cursor-pointer px-3 py-2 font-semibold text-ink">{label}</summary>
      {open ? <div className="space-y-2 border-t border-border p-3 text-ink">{children}</div> : null}
    </details>
  );
}

export function TypographyTools({ applied, disabled, onApply }: {
  applied: AppliedTypography;
  disabled: boolean;
  onApply: (pair: FontPair) => void;
}) {
  const t = useT();
  const { semanticTokens: tokens } = useRolePalette();
  const needsPalette = <p>{t('ui.TypeLab.needsPalette')}</p>;
  return (
    <div className="space-y-2 text-chrome-caption">
      <Tool label={t('ui.TypeLab.ai')}>
        {tokens ? <PairingSuggestions tokens={tokens} disabled={disabled} onApply={onApply} /> : needsPalette}
      </Tool>
      <Tool label={t('ui.TypeLab.axes')}>
        <p className="text-muted">{t('ui.TypeLab.axesHelp')}</p>
        <p className="font-semibold">{t('ui.TypeLab.heading')}</p>
        <VariableFontSpecimen key={`heading-${applied.headingFamily}`} family={applied.headingFamily} weight={applied.headingWeight} />
        <p className="border-t border-border pt-2 font-semibold">{t('ui.TypeLab.body')}</p>
        <VariableFontSpecimen key={`body-${applied.bodyFamily}`} family={applied.bodyFamily} weight={applied.bodyWeight} />
      </Tool>
      <Tool label={t('ui.TypeLab.readability')}>
        {tokens ? <ReadabilityReport tokens={tokens} applied={applied} /> : needsPalette}
      </Tool>
      <Tool label={t('ui.TypeLab.icons')}>
        {tokens ? <PaletteIconSet tokens={tokens} /> : needsPalette}
      </Tool>
    </div>
  );
}
