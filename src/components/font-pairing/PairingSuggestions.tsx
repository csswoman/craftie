'use client';

import { useState } from 'react';
import type { SemanticTokens } from '@lib/color/semanticTokens';
import { FONT_PAIRS, type FontPair } from '@lib/typography/pairings';
import { useI18n } from '@/context/I18nContext';

type Props = {
  tokens: SemanticTokens;
  disabled: boolean;
  onApply: (pair: FontPair) => void;
};

type Suggestion = { id: string; reason: string };

export function PairingSuggestions({ tokens, disabled, onApply }: Props) {
  const { t, locale } = useI18n();
  const [industry, setIndustry] = useState('');
  const [emotion, setEmotion] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ key: string; suggestions?: Suggestion[]; error?: 'unconfigured' | 'provider' }>();
  const palette = {
    primary: tokens.primary.hex, secondary: tokens.secondary.hex, accent: tokens.accent.hex,
    surface: tokens.surface.hex, 'on-surface': tokens['on-surface'].hex,
  };
  const key = JSON.stringify({ palette, industry: industry.trim(), emotion: emotion.trim(), locale });
  const current = result?.key === key ? result : undefined;

  async function suggest() {
    setBusy(true);
    setResult(undefined);
    try {
      const response = await fetch('/api/font-pairings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: key,
        signal: AbortSignal.timeout(20_000),
      });
      const payload = await response.json();
      setResult(response.ok ? { key, suggestions: payload.suggestions } :
        { key, error: payload.error === 'unconfigured' ? 'unconfigured' : 'provider' });
    } catch {
      setResult({ key, error: 'provider' });
    } finally {
      setBusy(false);
    }
  }

  const inputClass = 'block w-full rounded-md border border-border bg-bg px-2 py-1.5 text-ink';
  return (
    <div className="space-y-2">
      <label className="block">{t('ui.TypeLab.industry')}
        <input className={inputClass} value={industry} maxLength={80} onChange={(event) => setIndustry(event.target.value)} />
      </label>
      <label className="block">{t('ui.TypeLab.emotion')}
        <input className={inputClass} value={emotion} maxLength={80} onChange={(event) => setEmotion(event.target.value)} />
      </label>
      <button type="button" className="min-h-8 rounded-md border border-border px-2 font-semibold disabled:opacity-50"
        disabled={busy || disabled} onClick={suggest}>
        {busy ? t('ui.TypeLab.generating') : t('ui.TypeLab.suggest')}
      </button>
      {current?.error ? <p role="status">{t(current.error === 'unconfigured' ? 'ui.TypeLab.unconfigured' : 'ui.TypeLab.provider')}</p> : null}
      {current?.suggestions ? (
        <ul className="space-y-2" aria-live="polite">
          {current.suggestions.map(({ id, reason }) => {
            const pair = FONT_PAIRS.find((entry) => entry.id === id);
            return pair ? (
              <li key={id} className="rounded-md border border-border p-2">
                <button type="button" disabled={disabled} className="font-semibold underline disabled:opacity-50" onClick={() => onApply(pair)}>
                  {pair.heading.family} + {pair.body.family}
                </button>
                <p className="mt-1 text-muted">{reason}</p>
              </li>
            ) : null;
          })}
        </ul>
      ) : null}
    </div>
  );
}
