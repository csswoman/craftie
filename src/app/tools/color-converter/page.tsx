import type { Metadata } from 'next';

import { ColorConverter } from '@/components/tools/ColorConverter';
import { ToolShell } from '@/components/tools/ToolShell';

const PATH = '/tools/color-converter';
const TITLE = 'Conversor de color';

export const metadata: Metadata = {
  title: TITLE,
  description: 'Convierte colores entre OKLCH, LCH, HSL, RGB y HEX.',
  alternates: { canonical: PATH },
};

export default function ColorConverterPage() {
  return (
    <ToolShell
      currentPath={PATH}
      title={TITLE}
      lead="Pega un color CSS y consulta sus equivalencias en los cinco formatos."
      about={<p>LCH y OKLCH conservan las coordenadas del color de origen. Cuando el color supera el gamut sRGB, HEX, RGB y HSL muestran la aproximación sRGB.</p>}
    >
      <ColorConverter />
    </ToolShell>
  );
}
