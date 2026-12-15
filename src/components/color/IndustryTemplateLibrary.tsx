import { INDUSTRY_TEMPLATES, getIndustryTemplatePair, type IndustryTemplate } from '@lib/studio/industryTemplates';
import { useT } from '@/context/I18nContext';
import { Button } from '@/components/ui/Button';

export function IndustryTemplateLibrary({ onSelect }: { onSelect: (template: IndustryTemplate) => void }) {
  const t = useT();

  return (
    <div className="min-h-0 overflow-y-auto px-1 pb-1">
      <p className="mb-3 text-chrome-label text-muted">{t('templates.description')}</p>
      <ul className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-3">
        {INDUSTRY_TEMPLATES.map((template) => {
          const { heading, body } = getIndustryTemplatePair(template);
          const [light, dark] = [template.colors.light, template.colors.dark];

          return (
            <li key={template.id} className="flex min-w-0 flex-col gap-3 rounded-lg border border-border bg-surface-raised p-3">
              <div className="flex overflow-hidden rounded-md border border-border" aria-hidden="true">
                {[light, dark].map(([background, surface, text, ...accents]) => (
                  <div key={background} className="min-w-0 flex-1 p-2.5" style={{ backgroundColor: background, color: text }}>
                    <div className="rounded px-2 py-1.5" style={{ backgroundColor: surface }}>
                      <span className="font-display text-lg leading-none">Aa</span>
                      <div className="mt-2 flex gap-1">
                        {accents.map((color) => (
                          <span key={color} className="h-2.5 flex-1 rounded-sm" style={{ backgroundColor: color }} />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex-1">
                <p className="text-chrome-label text-muted">{t(`templates.${template.id}`)}</p>
                <h3 className="text-chrome-title">{template.name}</h3>
                <p className="mt-1 text-chrome-label text-muted">{heading.family} + {body.family}</p>
              </div>
              <Button onClick={() => onSelect(template)}
                aria-label={t('templates.useNamed', { name: template.name })}>
                {t('templates.use')}
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
