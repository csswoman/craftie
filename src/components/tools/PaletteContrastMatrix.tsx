import { buildContrastMatrix, type ContrastMatrixMark } from '@lib/color/contrastMatrix';

const marks: Record<ContrastMatrixMark, string> = {
  AAA: 'AAA',
  AA: 'AA',
  AA18: 'AA grande',
  fail: 'No cumple',
  same: 'Mismo color',
};

function SwatchLabel({ hex }: { hex: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden="true" className="size-4 rounded border border-border" style={{ backgroundColor: hex }} />
      <code>{hex}</code>
    </span>
  );
}

export function PaletteContrastMatrix({ colors }: { colors: string[] }) {
  const matrix = buildContrastMatrix(colors, colors);

  return (
    <div
      role="region"
      aria-label="Matriz de contraste"
      tabIndex={0}
      className="max-h-[32rem] overflow-auto rounded-xl border border-border focus-visible:ring-2 focus-visible:ring-primary"
    >
      <table className="w-full border-separate border-spacing-0 whitespace-nowrap text-sm">
        <caption className="sr-only">Contraste WCAG por fondo (filas) y texto (columnas)</caption>
        <thead className="sticky top-0 z-20">
          <tr>
            <td className="sticky left-0 bg-surface-raised px-3 py-3 text-left font-semibold">Fondo / Texto</td>
            {colors.map((hex) => (
              <th key={hex} scope="col" className="bg-surface-raised px-3 py-3"><SwatchLabel hex={hex} /></th>
            ))}
          </tr>
        </thead>
        <tbody>
          {matrix.map((row, index) => (
            <tr key={colors[index]}>
              <th scope="row" className="sticky left-0 z-10 border-t border-border bg-surface-raised px-3 py-3 text-left">
                <SwatchLabel hex={colors[index]} />
              </th>
              {row.map(({ textHex, ratio, mark }) => (
                <td key={textHex} className="border-t border-border px-3 py-3 text-center">
                  <span className="block font-mono font-semibold">{ratio.toFixed(3)}:1</span>
                  <span className="text-xs text-muted">{marks[mark]}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
