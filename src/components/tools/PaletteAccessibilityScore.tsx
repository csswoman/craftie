import { scorePaletteAccessibility } from '@lib/color/paletteAccessibility';

export function PaletteAccessibilityScore({ colors }: { colors: string[] }) {
  const { total, score, aa, aaa, largeOnly, fail } = scorePaletteAccessibility(colors);
  const breakdown = [
    { label: 'AAA · Texto normal', count: aaa },
    { label: 'AA · Texto normal (incluye AAA)', count: aa },
    { label: 'AA · Solo texto grande', count: largeOnly },
    { label: 'Por debajo de AA para texto grande', count: fail },
  ];

  return (
    <section aria-labelledby="palette-score" className="rounded-xl border border-border p-5 sm:p-6">
      <h2 id="palette-score" className="text-sm font-semibold text-muted">Cobertura de contraste de la paleta</h2>
      <p className="mt-2 font-display text-5xl font-medium">{score}%</p>
      <p className="mt-2 text-sm text-muted">{aa} de {total} pares cumplen AA para texto normal.</p>
      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        {breakdown.map(({ label, count }) => (
          <div key={label} className="rounded-lg border border-border p-3">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-1 font-mono text-lg font-semibold">{count}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
