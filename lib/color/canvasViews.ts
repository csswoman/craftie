export type CanvasViewGroup = 'mode' | 'system' | 'layout' | 'preview';

export type CanvasViewId =
  | 'paint'
  | 'style-guide'
  | 'type-scale'
  | 'scales'
  | 'colors'
  | 'dashboard'
  | 'landing'
  | 'player'
  | 'analytics'
  | 'mobile'
  | 'editorial'
  | 'store'
  | 'illustration';

export type CanvasViewMeta = {
  id: CanvasViewId;
  group: CanvasViewGroup;
  name: string;
  description: string;
};

export const CANVAS_VIEWS: readonly CanvasViewMeta[] = [
  { id: 'paint', group: 'mode', name: 'Pintar', description: 'Paleta actual como pigmento' },
  { id: 'style-guide', group: 'system', name: 'Guía de estilo', description: 'Vista completa del sistema' },
  { id: 'type-scale', group: 'system', name: 'Escala tipográfica', description: 'Roles y tamaños de fuente' },
  { id: 'scales', group: 'system', name: 'Escalas de tonos', description: 'Rampas 50–900 por color de marca' },
  { id: 'colors', group: 'mode', name: 'Colores', description: 'Roles, derivados, sistema completo' },
  { id: 'dashboard', group: 'layout', name: 'Dashboard', description: 'Panel de control' },
  { id: 'landing', group: 'layout', name: 'Landing', description: 'Página de aterrizaje' },
  { id: 'player', group: 'layout', name: 'Reproductor', description: 'Player de música' },
  { id: 'analytics', group: 'layout', name: 'Analytics', description: 'Dashboard dark mode' },
  { id: 'mobile', group: 'layout', name: 'App móvil', description: 'Pantalla de teléfono' },
  { id: 'editorial', group: 'layout', name: 'Editorial', description: 'Artículo y blog' },
  { id: 'store', group: 'layout', name: 'Tienda', description: 'Catálogo de producto' },
  { id: 'illustration', group: 'preview', name: 'Ilustración', description: 'Composición generativa con la paleta' },
];

export const CANVAS_VIEW_GROUP_LABEL: Record<CanvasViewGroup, string> = {
  mode: 'Paleta',
  system: 'Sistema de diseño',
  layout: 'Maquetas',
  preview: 'Exploración',
};

export function getCanvasViewMeta(id: CanvasViewId): CanvasViewMeta {
  return CANVAS_VIEWS.find((view) => view.id === id) ?? CANVAS_VIEWS[3]!;
}

/** Views that show the palette applied to a piece: the «Layouts» group of the Colors step. */
export const LAYOUT_VIEW_IDS: readonly CanvasViewId[] = CANVAS_VIEWS.filter(
  (view) => view.group === 'layout' || view.group === 'preview' || view.id === 'paint',
).map((view) => view.id);

export function isLayoutView(id: CanvasViewId): boolean {
  return LAYOUT_VIEW_IDS.includes(id);
}
