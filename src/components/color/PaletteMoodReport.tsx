import { analyzePaletteMood } from '@lib/color/paletteMood';
import { useT } from '@/context/I18nContext';

export function PaletteMoodReport({ colors }: { colors: string[] }) {
  const t = useT();
  const { swatches, moods } = analyzePaletteMood(colors);
  if (!swatches.length) return null;

  return (
    <section className="space-y-2 lg:col-span-3">
      <h3 className="text-chrome-label font-semibold">{t('paletteMood.title')}</h3>
      <p className="text-chrome-label">
        {t('paletteMood.summary', { moods: moods.map((mood) => t(`paletteMood.${mood}`)).join(' · ') })}
      </p>
      <ul className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
        {swatches.map(({ hex, mood, tone }) => (
          <li key={hex} className="flex items-center gap-2 rounded-md border border-line p-2">
            <span className="size-7 shrink-0 rounded border border-line" style={{ backgroundColor: hex }} aria-hidden="true" />
            <div className="text-chrome-caption">
              <p className="font-mono">{hex}</p>
              <p className="text-muted">{t(`paletteMood.${tone}`)} · {t(`paletteMood.${mood}`)}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="text-chrome-caption text-muted">{t('paletteMood.context')}</p>
    </section>
  );
}
