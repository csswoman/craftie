import type { Metadata } from 'next';

import { PaletteContrastTool } from '@/components/tools/PaletteContrastTool';
import { ToolShell } from '@/components/tools/ToolShell';

const PATH = '/tools/palette-accessibility-scorer';
const TITLE = 'Puntuación de accesibilidad de paleta';

export const metadata: Metadata = {
  title: TITLE,
  description: 'Mide qué porcentaje de las combinaciones de una paleta alcanza WCAG AA para texto normal.',
  alternates: { canonical: PATH },
};

export default function PaletteAccessibilityScorerPage() {
  return (
    <ToolShell
      currentPath={PATH}
      title={TITLE}
      lead="Consulta la cobertura de contraste AA de tu paleta y el desglose por nivel."
      about={<p>La puntuación es el porcentaje de pares de colores distintos que alcanzan 4.5:1. Cada par cuenta una sola vez porque su ratio es el mismo al intercambiar texto y fondo. La conformidad WCAG de una interfaz depende de las combinaciones que se usan y de otros criterios de accesibilidad.</p>}
    >
      <PaletteContrastTool mode="score" />
    </ToolShell>
  );
}
