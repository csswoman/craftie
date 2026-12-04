'use client';

import type { RolePalette } from '@lib/color/roleTypes';

import { useTx } from '@/context/I18nContext';

import { GuideSectionHeading } from './BrandGuideParts';
import type { TypeShowcaseFonts } from '@/components/color/TypeShowcaseViews';

export type GuideTypeLevel = { id: string; label: string; usage: string; size: number; role: 'heading' | 'body' };

export function BrandGuideTypeSection({
  palette,
  fonts,
  levels,
}: {
  palette: RolePalette;
  fonts: TypeShowcaseFonts;
  levels: GuideTypeLevel[];
}) {
  const tx = useTx();
  const muted = palette['texto-secundario'].hex;
  const families = [
    { role: 'Titulares', name: fonts.headingName, family: fonts.headingFont, weight: fonts.headingWeight },
    { role: 'Cuerpo', name: fonts.bodyName, family: fonts.bodyFont, weight: fonts.bodyWeight },
  ];

  return (
    <section id="guide-type" className="border-t px-6 py-12 sm:px-12" style={{ borderColor: palette.borde.hex }}>
      <GuideSectionHeading index="02" title={tx('Tipografía')} />
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {families.map((family) => (
          <div key={family.role} className="min-w-0 rounded-2xl p-6" style={{ backgroundColor: palette.superficie.hex, fontFamily: family.family }}>
            <p className="font-body text-chrome-label" style={{ color: muted }}>{tx(family.role)} · {family.weight}</p>
            <p className="mt-3 text-[5.5rem] leading-none" style={{ fontWeight: family.weight, color: palette.primario.hex }}>Aa</p>
            <p className="mt-2 text-2xl" style={{ fontWeight: family.weight }}>{family.name}</p>
            <p className="mt-3 break-all text-chrome-label leading-relaxed" style={{ color: muted }}>
              ABCDEFGHIJKLM NOPQRSTUVWXYZ abcdefghijklm nopqrstuvwxyz 0123456789
            </p>
          </div>
        ))}
      </div>
      <ol className="mt-6 overflow-hidden rounded-2xl border" style={{ borderColor: palette.borde.hex }}>
        {levels.map((level) => (
          <li key={level.id} className="flex items-center gap-5 border-b px-5 py-3 last:border-b-0" style={{ borderColor: palette.borde.hex }}>
            <span className="w-32 shrink-0 font-body text-chrome-caption">
              <b className="block text-chrome-label">{level.label}</b>
              <span style={{ color: muted }}>{level.size}px · {tx(level.usage)}</span>
            </span>
            <span
              className="min-w-0 flex-1 truncate leading-tight"
              style={{
                fontSize: level.size,
                fontFamily: level.role === 'heading' ? fonts.headingFont : fonts.bodyFont,
                fontWeight: level.role === 'heading' ? fonts.headingWeight : fonts.bodyWeight,
              }}
            >
              {tx('Ideas claras, marcas memorables')}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
