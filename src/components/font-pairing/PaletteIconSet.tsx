'use client';

import { useRef, useState } from 'react';
import { BadgeCheck, House, MessageCircleQuestionMark, Package, Settings, Sparkles } from 'lucide-react';
import { contrastRatio } from '@lib/color/contrast';
import type { SemanticTokens } from '@lib/color/semanticTokens';
import { useT } from '@/context/I18nContext';
import { downloadIconSprite } from '@/lib/browser/downloadIconSprite';

const icons = [
  { id: 'house', Icon: House, label: 'ui.TypeLab.iconHome' },
  { id: 'package', Icon: Package, label: 'ui.TypeLab.iconPackage' },
  { id: 'sparkles', Icon: Sparkles, label: 'ui.TypeLab.iconSparkles' },
  { id: 'badge-check', Icon: BadgeCheck, label: 'ui.TypeLab.iconCheck' },
  { id: 'settings', Icon: Settings, label: 'ui.TypeLab.iconSettings' },
  { id: 'message-circle-question-mark', Icon: MessageCircleQuestionMark, label: 'ui.TypeLab.iconHelp' },
] as const;
const colorRoles = ['primary', 'secondary', 'accent'] as const;

export function PaletteIconSet({ tokens }: { tokens: SemanticTokens }) {
  const t = useT();
  const grid = useRef<HTMLUListElement>(null);
  const [error, setError] = useState(false);

  return (
    <div className="space-y-3">
      <ul ref={grid} className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {icons.map(({ id, Icon, label }, index) => {
          const role = colorRoles[index % colorRoles.length];
          const color = tokens[role].hex;
          const surface = tokens.surface.hex;
          const backgrounds = [surface, tokens[`on-${role}`].hex, '#000000', '#ffffff'];
          const background = backgrounds.find((hex) => contrastRatio(color, hex) >= 3) ?? surface;
          return (
            <li key={id} className="flex min-w-0 flex-col items-center gap-1 rounded-md border border-border p-1.5 text-center">
              <div className="rounded p-1" style={{ backgroundColor: background }}>
                <Icon data-icon={id} data-background={background} size={28} color={color} aria-hidden="true" />
              </div>
              <span>{t(label)}</span>
            </li>
          );
        })}
      </ul>
      <button type="button" className="min-h-8 rounded-md border border-border px-2 font-semibold"
        onClick={() => { if (grid.current) setError(!downloadIconSprite(grid.current).ok); }}>
        {t('ui.TypeLab.downloadIcons')}
      </button>
      {error ? <p role="status">{t('ui.TypeLab.downloadError')}</p> : null}
    </div>
  );
}
