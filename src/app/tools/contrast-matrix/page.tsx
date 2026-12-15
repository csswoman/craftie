import type { Metadata } from 'next';

import { PaletteContrastTool } from '@/components/tools/PaletteContrastTool';
import { ToolShell } from '@/components/tools/ToolShell';

const PATH = '/tools/contrast-matrix';
const TITLE = 'Generador de matrices de contraste';

export const metadata: Metadata = {
  title: TITLE,
  description: 'Compara todos los colores de una paleta y consulta su contraste WCAG.',
  alternates: { canonical: PATH },
};

export default function ContrastMatrixPage() {
  return (
    <ToolShell
      currentPath={PATH}
      title={TITLE}
      lead="Pega los colores de una paleta para ver qué combinaciones funcionan como texto y fondo."
      about={<p>Las filas representan el fondo y las columnas representan el texto. WCAG exige 4.5:1 para AA y 7:1 para AAA en texto normal. Un ratio de al menos 3:1 alcanza AA para texto grande.</p>}
    >
      <PaletteContrastTool mode="matrix" />
    </ToolShell>
  );
}
