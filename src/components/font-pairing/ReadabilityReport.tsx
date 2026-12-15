'use client';

import { scoreReadability } from '@lib/typography/readability';
import { FONT_PAIRS } from '@lib/typography/pairings';
import type { SemanticTokens } from '@lib/color/semanticTokens';
import type { AppliedTypography } from '@lib/typography/typeState';
import { useI18n } from '@/context/I18nContext';
import { useTypeRoles } from '@/context/TypeRolesContext';

export function ReadabilityReport({ tokens, applied }: { tokens: SemanticTokens; applied: AppliedTypography }) {
  const { roles } = useTypeRoles();
  const { t, locale } = useI18n();
  const bodyMeta = FONT_PAIRS.find((pair) => pair.body.family === applied.bodyFamily)?.body;
  const samples = [
    { ...roles.heading, label: t('ui.TypeLab.heading'), foreground: tokens['on-surface'].hex, background: tokens.surface.hex },
    { ...roles.body, label: t('ui.TypeLab.body'), foreground: tokens['on-surface'].hex, background: tokens.surface.hex, runningText: true, lowXHeight: bodyMeta?.xHeight === 'low' },
    { ...roles.button, label: t('ui.TypeLab.button'), foreground: tokens['on-primary'].hex, background: tokens.primary.hex },
  ].map((sample) => ({ ...sample, ...scoreReadability(sample) }));
  const score = Math.min(...samples.map((sample) => sample.score));
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  return (
    <div className="space-y-2">
      <p><strong className="text-lg tabular-nums">{score}/100</strong> · {t('ui.TypeLab.estimated')}</p>
      <p className="text-muted">{t('ui.TypeLab.scoreHelp')}</p>
      <ul className="divide-y divide-border">
        {samples.map(({ id, label, size, ratio, target, score: roleScore }) => (
          <li key={id} className="flex flex-wrap justify-between gap-x-2 py-1.5">
            <span>{label} · {size} px</span>
            <span className="font-mono">{roleScore}/100 · {number.format(ratio)}:1 <span className="font-sans">({ratio >= target ? 'AA' : t('ui.TypeLab.belowAA')})</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}
