'use client';

import { buildContrastMatrix, type ContrastMatrixMark } from '@lib/color/contrastMatrix';
import { ROLE_LABELS, type PaletteRoleId, type RolePalette } from '@lib/color/roleTypes';

import { useTx } from '@/context/I18nContext';

import { GuideSectionHeading } from './BrandGuideParts';

const TEXT_ROLES: PaletteRoleId[] = ['texto', 'texto-secundario', 'primario', 'acento', 'fondo'];
const BACKGROUND_ROLES: PaletteRoleId[] = ['fondo', 'superficie', 'primario', 'secundario', 'acento'];

const MARK_LABEL: Record<ContrastMatrixMark, string> = {
  AAA: 'AAA',
  AA: 'AA',
  AA18: 'AA18',
  fail: '✕',
  same: '',
};

export function BrandGuideAccessSection({ palette }: { palette: RolePalette }) {
  const tx = useTx();
  const matrix = buildContrastMatrix(
    TEXT_ROLES.map((role) => palette[role].hex),
    BACKGROUND_ROLES.map((role) => palette[role].hex),
  );
  const muted = palette['texto-secundario'].hex;
  const passing = matrix.flat().filter((cell) => cell.mark === 'AA' || cell.mark === 'AAA').length;
  const total = matrix.flat().filter((cell) => cell.mark !== 'same').length;

  return (
    <section id="guide-access" className="border-t px-6 py-12 sm:px-12" style={{ borderColor: palette.borde.hex }}>
      <GuideSectionHeading index="03" title={tx('Accesibilidad')} />
      <p className="mt-4 max-w-[62ch] text-chrome-body leading-relaxed" style={{ color: muted }}>
        {tx('Cada celda muestra el texto de la columna sobre el fondo de la fila. AA pide 4.5:1 para texto normal; AA18 vale solo para texto grande; ✕ significa que no sirve para texto.')}
      </p>
      <p className="mt-2 text-chrome-label font-semibold">{passing} / {total} {tx('combinaciones aptas para texto')}</p>
      <div className="mt-6 overflow-x-auto">
        <table className="border-separate border-spacing-1 text-chrome-caption">
          <thead>
            <tr>
              <th scope="col" className="p-1 text-left font-semibold" style={{ color: muted }}>{tx('Texto → / Fondo ↓')}</th>
              {TEXT_ROLES.map((role) => (
                <th key={role} scope="col" className="min-w-20 p-1 text-center font-semibold">{tx(ROLE_LABELS[role])}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row, rowIndex) => {
              const backgroundRole = BACKGROUND_ROLES[rowIndex]!;
              return (
                <tr key={backgroundRole}>
                  <th scope="row" className="pr-3 text-left font-semibold">{tx(ROLE_LABELS[backgroundRole])}</th>
                  {row.map((cell, cellIndex) => (
                    <td
                      key={TEXT_ROLES[cellIndex]}
                      className="h-14 rounded-lg text-center ring-1 ring-black/5"
                      style={{ backgroundColor: cell.backgroundHex, color: cell.textHex }}
                    >
                      {cell.mark === 'same' ? null : (
                        <>
                          <b className="block text-base">Aa</b>
                          <span className="font-bold tabular-nums">{MARK_LABEL[cell.mark]} {cell.ratio.toFixed(1)}</span>
                        </>
                      )}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
