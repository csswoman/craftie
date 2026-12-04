'use client';

import type { CSSProperties } from 'react';

import { getReadableTextChoice } from '@lib/color/readableText';
import type { PaletteRoleId, RolePalette } from '@lib/color/roleTypes';

import type { TypeShowcaseFonts } from '@/components/color/TypeShowcaseViews';
import { useTx } from '@/context/I18nContext';

import { BrandGuideAccessSection } from './BrandGuideAccessSection';
import { BrandGuideColorSection } from './BrandGuideColorSection';
import { GuideSectionHeading } from './BrandGuideParts';
import { BrandGuideTypeSection, type GuideTypeLevel } from './BrandGuideTypeSection';

const COVER_BAND: PaletteRoleId[] = ['primario', 'secundario', 'acento', 'superficie', 'fondo'];
const CONTENTS = [
  { id: 'guide-color', label: 'Color' },
  { id: 'guide-type', label: 'Tipografía' },
  { id: 'guide-access', label: 'Accesibilidad' },
  { id: 'guide-use', label: 'En uso' },
];

/**
 * The brand guide as a document set in the brand's own colors and fonts:
 * cover, color, typography, accessibility and a few pieces in use.
 */
export function BrandGuideView({
  palette,
  fonts,
  levels,
}: {
  palette: RolePalette;
  fonts: TypeShowcaseFonts;
  levels: GuideTypeLevel[];
}) {
  const tx = useTx();
  const cover = getReadableTextChoice(palette.primario.hex).textHex;
  const docStyle = {
    backgroundColor: palette.fondo.hex,
    color: palette.texto.hex,
    fontFamily: fonts.bodyFont,
    '--guide-heading': fonts.headingFont,
    '--guide-heading-weight': String(fonts.headingWeight),
  } as CSSProperties;

  return (
    <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[12rem_minmax(0,1fr)]">
      <nav aria-label={tx('Contenido de la guía')} className="hidden self-start lg:sticky lg:top-0 lg:block">
        <p className="px-2 pb-2 text-chrome-caption font-bold uppercase tracking-[0.1em] text-muted">{tx('Contenido')}</p>
        <ol className="space-y-0.5">
          {CONTENTS.map((item, index) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="flex min-h-10 items-center gap-3 rounded-lg px-2 text-chrome-label font-semibold text-ink transition-colors hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/30">
                <span className="w-5 text-chrome-caption text-muted tabular-nums">0{index + 1}</span>
                {tx(item.label)}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <article className="overflow-hidden rounded-2xl shadow-(--shadow-lg)" style={docStyle}>
        <header style={{ backgroundColor: palette.primario.hex, color: cover }}>
          <div className="px-6 pb-10 pt-12 sm:px-12">
            <p className="text-chrome-label uppercase tracking-[0.14em]">{tx('Guía de marca')}</p>
            <h1 className="mt-14 text-5xl leading-none sm:text-7xl" style={{ fontFamily: fonts.headingFont, fontWeight: fonts.headingWeight }}>
              {tx('Ideas claras, marcas memorables')}
            </h1>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed">
              {tx('Colores, tipografía y las reglas que los sostienen. Cada combinación de esta guía se comprobó con WCAG 2.2.')}
            </p>
          </div>
          <div className="flex h-28">
            {COVER_BAND.map((role) => (
              <div key={role} className="flex flex-1 items-end p-3 font-mono text-chrome-caption font-semibold" style={{ backgroundColor: palette[role].hex, color: getReadableTextChoice(palette[role].hex).textHex }}>
                {palette[role].hex.toUpperCase()}
              </div>
            ))}
          </div>
        </header>

        <BrandGuideColorSection palette={palette} />
        <BrandGuideTypeSection palette={palette} fonts={fonts} levels={levels} />
        <BrandGuideAccessSection palette={palette} />
        <GuideInUse palette={palette} fonts={fonts} />
      </article>
    </div>
  );
}

function GuideInUse({ palette, fonts }: { palette: RolePalette; fonts: TypeShowcaseFonts }) {
  const tx = useTx();
  const onPrimary = getReadableTextChoice(palette.primario.hex).textHex;
  const onAccent = getReadableTextChoice(palette.acento.hex).textHex;
  const onSecondary = getReadableTextChoice(palette.secundario.hex).textHex;
  const heading = { fontFamily: fonts.headingFont, fontWeight: fonts.headingWeight };

  return (
    <section id="guide-use" className="px-6 py-12 sm:px-12" style={{ backgroundColor: palette.superficie.hex }}>
      <GuideSectionHeading index="04" title={tx('En uso')} />
      <div className="mt-8 grid gap-4 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="rounded-2xl border p-6" style={{ backgroundColor: palette.fondo.hex, borderColor: palette.borde.hex }}>
          <span className="rounded-full px-2.5 py-1 text-chrome-caption font-bold" style={{ backgroundColor: palette.acento.hex, color: onAccent }}>{tx('Nuevo')}</span>
          <h3 className="mt-4 text-3xl leading-tight" style={heading}>{tx('Hecho con calma, usado a diario.')}</h3>
          <p className="mt-2" style={{ color: palette['texto-secundario'].hex }}>{tx('Cerámica y textiles de pequeños talleres.')}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="rounded-[10px] px-4 py-2.5 text-chrome-label font-bold" style={{ backgroundColor: palette.primario.hex, color: onPrimary }}>{tx('Comprar')}</span>
            <span className="rounded-[10px] border px-4 py-2.5 text-chrome-label font-bold" style={{ borderColor: palette.texto.hex }}>{tx('Ver más')}</span>
          </div>
        </div>
        <div className="relative flex min-h-56 flex-col justify-end overflow-hidden rounded-2xl p-6" style={{ backgroundColor: palette.primario.hex, color: onPrimary }}>
          <span aria-hidden="true" className="absolute -right-10 -top-10 size-36 rounded-full" style={{ backgroundColor: palette.acento.hex }} />
          <p className="relative text-3xl leading-tight" style={heading}>{tx('La nueva colección ya está aquí')}</p>
        </div>
        <div className="space-y-2 rounded-2xl border p-5" style={{ backgroundColor: palette.fondo.hex, borderColor: palette.borde.hex }}>
          <p className="text-xl" style={heading}>{tx('Esta semana')}</p>
          <p className="rounded-lg px-3 py-2.5" style={{ backgroundColor: palette.secundario.hex, color: onSecondary }}>{tx('Visita al taller')}</p>
          <p className="rounded-lg px-3 py-2.5" style={{ backgroundColor: palette.acento.hex, color: onAccent }}>{tx('Nueva colección')}</p>
          <p className="rounded-lg px-3 py-2.5" style={{ backgroundColor: palette.primario.hex, color: onPrimary }}>{tx('Boletín')}</p>
        </div>
      </div>
    </section>
  );
}
