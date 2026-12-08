'use client';

import { getReadableTextChoice } from '@lib/color/readableText';
import { ROLE_LABELS, type PaletteRoleId, type RolePalette } from '@lib/color/roleTypes';
import { deriveTonalScale, TONAL_SCALE_STEPS } from '@lib/color/tonalScale';
import { formatColorValues } from '@lib/export/colorFormats';

import { useTx } from '@/context/I18nContext';

import { GuideSectionHeading } from './BrandGuideParts';

const ROLE_USE: Record<PaletteRoleId, string> = {
  primario: 'Botones, enlaces y acciones clave',
  secundario: 'Formas de apoyo y destacados',
  acento: 'Etiquetas, badges y series de gráficos',
  fondo: 'Fondo de página',
  superficie: 'Tarjetas, paneles y campos',
  texto: 'Texto principal',
  'texto-secundario': 'Texto de apoyo y metadatos',
  borde: 'Divisores y bordes de controles',
};

const BRAND_ROLES: PaletteRoleId[] = ['primario', 'secundario', 'acento'];
const SYSTEM_ROLES: PaletteRoleId[] = ['fondo', 'superficie', 'texto', 'texto-secundario', 'borde'];

export function BrandGuideColorSection({ palette }: { palette: RolePalette }) {
  const tx = useTx();

  return (
    <section id="guide-color" className="border-t px-6 py-12 sm:px-12" style={{ borderColor: palette.borde.hex }}>
      <GuideSectionHeading index="01" title={tx('Color')} />
      <GroupHeading
        title={tx('Colores de marca')}
        description={tx('Identidad visual principal: primario, secundario y acento.')}
        palette={palette}
        className="mt-8"
      />
      <div className="mt-4 space-y-4">
        {BRAND_ROLES.map((role) => (
          <BrandColorCard key={role} role={role} palette={palette} />
        ))}
      </div>
      <GroupHeading
        title={tx('Colores del sistema')}
        description={tx('Superficie, fondo, texto y bordes que sostienen la interfaz.')}
        palette={palette}
        className="mt-10"
      />
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {SYSTEM_ROLES.map((role) => {
          const slot = palette[role];
          const text = getReadableTextChoice(slot.hex);
          return (
            <div key={role} className="flex min-h-32 flex-col justify-between rounded-xl p-4 ring-1 ring-black/5" style={{ backgroundColor: slot.hex, color: text.textHex }}>
              <span className="text-chrome-label font-semibold">{tx(ROLE_LABELS[role])}</span>
              <span>
                <span className="block font-mono text-chrome-label font-semibold">{slot.hex.toUpperCase()}</span>
                <span className="text-chrome-caption opacity-90">{tx(ROLE_USE[role])}</span>
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function GroupHeading({ title, description, palette, className }: { title: string; description: string; palette: RolePalette; className?: string }) {
  return (
    <div className={className}>
      <h3 className="font-body text-chrome-label font-bold uppercase tracking-[0.12em]" style={{ color: palette['texto-secundario'].hex }}>
        {title}
      </h3>
      <p className="mt-1 text-chrome-caption" style={{ color: palette['texto-secundario'].hex }}>
        {description}
      </p>
    </div>
  );
}

function BrandColorCard({ role, palette }: { role: PaletteRoleId; palette: RolePalette }) {
  const tx = useTx();
  const slot = palette[role];
  const text = getReadableTextChoice(slot.hex);
  const values = formatColorValues(slot.hex);
  const scale = deriveTonalScale(slot.hex);
  const level = text.ratio >= 7 ? 'AAA' : text.ratio >= 4.5 ? 'AA' : tx('Solo formas');

  return (
    <div className="grid overflow-hidden rounded-2xl border sm:grid-cols-[13rem_minmax(0,1fr)]" style={{ borderColor: palette.borde.hex, backgroundColor: palette.superficie.hex }}>
      <div className="flex min-h-40 flex-col justify-between p-5" style={{ backgroundColor: slot.hex, color: text.textHex }}>
        <span className="text-chrome-label font-semibold">{tx(ROLE_LABELS[role])}</span>
        <span>
          <span className="block text-2xl font-semibold leading-tight">{tx(slot.name)}</span>
          <span className="text-chrome-label font-bold">Aa · {level} {text.ratio.toFixed(1)}:1</span>
        </span>
      </div>
      <div className="min-w-0 space-y-3 p-5">
        <dl className="grid grid-cols-3 gap-3 text-chrome-label">
          <div><dt style={{ color: palette['texto-secundario'].hex }}>HEX</dt><dd className="font-mono font-semibold">{values.hex}</dd></div>
          <div><dt style={{ color: palette['texto-secundario'].hex }}>RGB</dt><dd className="font-mono font-semibold">{values.rgb}</dd></div>
          <div><dt style={{ color: palette['texto-secundario'].hex }}>CMYK</dt><dd className="font-mono font-semibold">{values.cmyk}</dd></div>
        </dl>
        <p className="text-chrome-label"><b>{tx('Úsalo para')}:</b> {tx(ROLE_USE[role])}</p>
        <div role="group" className="flex h-9 overflow-hidden rounded-lg" aria-label={tx('Escala de tonos')}>
          {TONAL_SCALE_STEPS.map((step) => (
            <span
              key={step}
              title={`${step} · ${scale[step]}`}
              className="flex flex-1 items-end px-1 pb-0.5 text-[0.625rem] font-bold"
              style={{ backgroundColor: scale[step], color: getReadableTextChoice(scale[step]).textHex }}
            >
              {step}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
