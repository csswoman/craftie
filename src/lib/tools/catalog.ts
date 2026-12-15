export type ToolEntry = {
  path: string;
  name: string;
  description: string;
};

/** Standalone tools, used by the sitemap and by the cross-links between tool pages. */
export const TOOLS: readonly ToolEntry[] = [
  {
    path: '/tools/color-converter',
    name: 'Conversor de color',
    description: 'Convierte colores entre OKLCH, LCH, HSL, RGB y HEX.',
  },
  {
    path: '/tools/contrast-matrix',
    name: 'Generador de matrices de contraste',
    description: 'Compara todos los colores de una paleta y consulta su contraste WCAG.',
  },
  {
    path: '/tools/palette-accessibility-scorer',
    name: 'Puntuación de accesibilidad de paleta',
    description: 'Mide qué porcentaje de las combinaciones de una paleta alcanza WCAG AA para texto normal.',
  },
  {
    path: '/tools/contrast-checker',
    name: 'Verificador de contraste WCAG',
    description: 'Comprueba el contraste entre dos colores y obtén una corrección sugerida si no llega a AA.',
  },
  {
    path: '/tools/palette-from-image',
    name: 'Paleta de colores desde una imagen',
    description: 'Extrae los colores dominantes de una foto, sin subirla a ningún servidor.',
  },
  {
    path: '/tools/theme-tester',
    name: 'Probador de temas shadcn/ui',
    description: 'Pega un tema, míralo en una página real y audita el contraste de sus variables.',
  },
  {
    path: '/palettes',
    name: 'Galería de paletas',
    description: 'Paletas originales filtradas por estilo, listas para abrir en el estudio.',
  },
];
