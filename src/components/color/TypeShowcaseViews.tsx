'use client';

import type { RolePalette } from '@lib/color/roleTypes';
import { contrastRatio } from '@lib/color/contrast';
import type { TypographySpacing } from '@/components/font-pairing/SpacingControls';

import { useTx } from '@/context/I18nContext';

export type TypeShowcaseFonts = {
  headingFont: string;
  bodyFont: string;
  headingName: string;
  bodyName: string;
  headingWeight: number;
  bodyWeight: number;
};

export type TypeShowcaseProps = TypeShowcaseFonts & {
  palette: RolePalette;
  spacing: TypographySpacing;
  /** Final size in px for a scale level id (`display`, `h1`, `body`…). */
  sizeOf: (levelId: string) => number;
};

const WEIGHTS = [
  { value: 400, label: 'Regular' },
  { value: 500, label: 'Media' },
  { value: 600, label: 'Seminegrita' },
  { value: 700, label: 'Negrita' },
];

export function headingColorOn(palette: RolePalette): string {
  return contrastRatio(palette.primario.hex, palette.fondo.hex) >= 4.5 ? palette.primario.hex : palette.texto.hex;
}

/** Both families side by side: big sample, alphabet and the four weights. */
export function TypeSpecimenView({ palette, ...fonts }: TypeShowcaseProps) {
  const tx = useTx();
  const columns = [
    { role: 'Titulares', name: fonts.headingName, family: fonts.headingFont, weight: fonts.headingWeight, sample: 'Ideas claras, marcas memorables', sampleSize: '2.25rem' },
    { role: 'Cuerpo', name: fonts.bodyName, family: fonts.bodyFont, weight: fonts.bodyWeight, sample: 'La buena tipografía desaparece: notas las ideas, no las letras.', sampleSize: '1.375rem' },
  ];

  return (
    <div className="grid overflow-hidden rounded-2xl border md:grid-cols-2" style={{ backgroundColor: palette.fondo.hex, color: palette.texto.hex, borderColor: palette.borde.hex }}>
      {columns.map((column) => (
        <section key={column.role} className="min-w-0 border-b p-8 md:border-b-0 md:border-r md:last:border-r-0" style={{ borderColor: palette.borde.hex, fontFamily: column.family }}>
          <p className="font-body text-chrome-caption font-bold uppercase tracking-[0.12em]" style={{ color: palette['texto-secundario'].hex }}>{tx(column.role)}</p>
          <p className="mt-4 text-[7rem] leading-none" style={{ fontWeight: column.weight, color: headingColorOn(palette) }}>Aa</p>
          <p className="mt-2 text-2xl" style={{ fontWeight: column.weight }}>{column.name}</p>
          <p className="mt-6 leading-snug" style={{ fontSize: column.sampleSize, fontWeight: column.weight }}>{tx(column.sample)}</p>
          <p className="mt-6 break-all text-lg leading-relaxed tracking-[0.02em]" style={{ color: palette['texto-secundario'].hex }}>
            ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 &amp; @ ? ! % ( )
          </p>
          <ul className="mt-6 space-y-1.5 border-t pt-4" style={{ borderColor: palette.borde.hex }}>
            {WEIGHTS.map((weight) => (
              <li key={weight.value} className="flex items-baseline gap-3">
                <span className="w-28 font-body text-chrome-caption" style={{ color: palette['texto-secundario'].hex }}>{tx(weight.label)} {weight.value}</span>
                <span className="text-xl" style={{ fontWeight: weight.value }}>Hamburgefonstiv</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** A real reading page set with the scale, spacing and palette. */
export function TypeArticleView({ palette, spacing, sizeOf, ...fonts }: TypeShowcaseProps) {
  const tx = useTx();
  const heading = {
    fontFamily: fonts.headingFont,
    fontWeight: fonts.headingWeight,
    lineHeight: spacing.headingLineHeight,
    letterSpacing: `${spacing.headingLetterSpacing}em`,
    color: headingColorOn(palette),
  };
  const body = {
    fontSize: sizeOf('body'),
    lineHeight: spacing.bodyLineHeight,
    letterSpacing: `${spacing.bodyLetterSpacing}em`,
  };
  const muted = palette['texto-secundario'].hex;

  return (
    <article className="rounded-2xl border px-6 py-12 sm:px-10" style={{ backgroundColor: palette.fondo.hex, color: palette.texto.hex, borderColor: palette.borde.hex, fontFamily: fonts.bodyFont, fontWeight: fonts.bodyWeight }}>
      <div className="mx-auto max-w-[68ch]">
        <p className="uppercase tracking-[0.14em]" style={{ fontSize: sizeOf('small'), color: muted }}>{tx('Diario · 6 min de lectura')}</p>
        <h1 className="mt-3" style={{ ...heading, fontSize: sizeOf('h1') }}>{tx('El trabajo silencioso de la buena tipografía')}</h1>
        <p className="mt-4" style={{ fontSize: sizeOf('lead'), lineHeight: spacing.bodyLineHeight, color: muted }}>{tx('La buena tipografía desaparece: notas las ideas, no las letras.')}</p>
        <p className="mt-6" style={body}>{tx('Un sistema tipográfico es una lista corta de decisiones: una fuente para la voz, otra para la lectura y una escala que mantiene cada tamaño en proporción.')}</p>
        <h2 className="mt-8" style={{ ...heading, fontSize: sizeOf('h2') }}>{tx('Empieza por la lectura')}</h2>
        <p className="mt-3" style={body}>{tx('Casi todo lo que se lee es texto de cuerpo. Elige un tamaño cómodo en el teléfono y deja que las líneas respiren.')}</p>
        <blockquote className="my-8 rounded-xl px-6 py-5" style={{ ...heading, color: palette.texto.hex, fontSize: sizeOf('h3'), backgroundColor: palette.superficie.hex }}>
          {tx('“La jerarquía es una promesa: lo más importante es lo más fácil de encontrar.”')}
        </blockquote>
        <h3 style={{ ...heading, fontSize: sizeOf('h3') }}>{tx('Tres revisiones antes de publicar')}</h3>
        <ul className="mt-3 list-disc space-y-1 pl-5" style={body}>
          <li>{tx('El cuerpo mide al menos 16 px en pantalla.')}</li>
          <li>{tx('Las líneas tienen entre 45 y 75 caracteres.')}</li>
          <li>{tx('Cada nivel se distingue con claridad del siguiente.')}</li>
        </ul>
        <p className="mt-8 border-t pt-4" style={{ fontSize: sizeOf('small'), color: muted, borderColor: palette.borde.hex }}>
          {fonts.headingName} + {fonts.bodyName}
        </p>
      </div>
    </article>
  );
}
