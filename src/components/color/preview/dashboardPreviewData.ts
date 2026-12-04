import type { PreviewIconName } from './previewIcons';

export const DASHBOARD_NAV: Array<{ label: string; icon: PreviewIconName }> = [
  { label: 'Estudio', icon: 'grid' },
  { label: 'Proyectos', icon: 'activity' },
  { label: 'Paletas', icon: 'layers' },
  { label: 'Entregables', icon: 'check' },
];

export const DASHBOARD_RANGES = ['7d', '30d', '90d'] as const;

export type DashboardRange = (typeof DASHBOARD_RANGES)[number];

export const DASHBOARD_METRICS = [
  { label: 'Proyectos', icon: 'grid' as const, values: { '7d': '4', '30d': '12', '90d': '31' }, trend: '2', dir: 'up' as const, trendSlot: 'data1', spark: [6, 8, 7, 9, 8, 11, 12] },
  { label: 'Paletas', icon: 'layers' as const, values: { '7d': '9', '30d': '28', '90d': '74' }, trend: '14%', dir: 'up' as const, trendSlot: 'data2', spark: [12, 15, 14, 18, 21, 24, 28] },
  { label: 'Contraste AA', icon: 'shield' as const, values: { '7d': '98%', '30d': '96%', '90d': '91%' }, trend: '4%', dir: 'up' as const, trendSlot: 'data3', spark: [76, 82, 85, 87, 91, 94, 96] },
  { label: 'Entregas', icon: 'check' as const, values: { '7d': '2', '30d': '7', '90d': '19' }, trend: '1', dir: 'down' as const, trendSlot: 'data4', spark: [12, 11, 10, 10, 9, 8, 7] },
] as const;

/** Splits a display value like "96%" into the number to animate and its suffix. */
export function parseMetricValue(value: string): { amount: number; suffix: string } {
  const match = /^(-?\d+(?:\.\d+)?)(.*)$/.exec(value.trim());
  if (!match) return { amount: 0, suffix: value };
  return { amount: Number(match[1]), suffix: match[2] ?? '' };
}

/** Share of contrast pairs passing AA over the selected range, against the previous one. */
export const DASHBOARD_CONTRAST_TREND: Record<DashboardRange, { current: number[]; previous: number[] }> = {
  '7d': { current: [89, 90, 92, 91, 94, 96, 98], previous: [84, 85, 85, 87, 86, 88, 89] },
  '30d': { current: [71, 74, 73, 79, 82, 81, 86, 89, 93, 96], previous: [66, 68, 70, 69, 72, 74, 73, 76, 78, 80] },
  '90d': { current: [58, 62, 61, 66, 70, 69, 74, 78, 80, 84, 88, 91], previous: [55, 56, 58, 57, 60, 61, 63, 62, 65, 66, 68, 70] },
};

export function contrastTrendGain(range: DashboardRange): number {
  const { current, previous } = DASHBOARD_CONTRAST_TREND[range];
  return current[current.length - 1]! - previous[previous.length - 1]!;
}

export function getStudioGreeting(hour: number): string {
  if (hour < 6) return 'Buenas noches';
  if (hour < 12) return 'Buenos días';
  if (hour < 19) return 'Buenas tardes';
  return 'Buenas noches';
}

export const STUDIO_GREETING_FALLBACK = 'Buenas tardes';

export const STUDIO_SUBTITLE = 'Atelier Pigmento espera tu visto bueno en el contraste.';

export function dashboardRangeLabel(range: DashboardRange): string {
  if (range === '7d') return '7 días';
  if (range === '30d') return '30 días';
  return '90 días';
}

export function getWeeklyRhythmNote(percent: number): string {
  if (percent >= 90) return 'Queda una entrega.';
  if (percent >= 70) return 'La semana va a buen ritmo.';
  return 'Quedan entregas por cerrar.';
}

export function getPaletteProgressNote(percent: number): string {
  if (percent >= 80) return 'Lista para exportar.';
  if (percent >= 50) return 'Color y nombres listos.';
  return 'Todavía en boceto.';
}

export function previewStaggerDelay(index: number, stepMs = 55): string {
  return `${index * stepMs}ms`;
}

export const PALETTE_REVIEW_ROLES = [
  { label: 'Primario', slot: 'brand1', tone: 'brand4', pending: false },
  { label: 'Acento', slot: 'brand3', tone: 'brand6', pending: false },
  { label: 'Fondo', slot: 'appBackground', tone: 'surfaceElevated', pending: true },
  { label: 'Apoyo', slot: 'brand2', tone: 'brand5', pending: false },
] as const;

export type PaletteReviewRole = (typeof PALETTE_REVIEW_ROLES)[number];

/** Brand-system progress split by the part of the guide that earned it (sums to the total). */
export const BRAND_SYSTEM_PARTS = [
  { label: 'Nombres', value: 30, slot: 'brand1' },
  { label: 'Color', value: 24, slot: 'brand2' },
  { label: 'Tipografía', value: 14, slot: 'brand3' },
] as const;

export function formatSwatchHex(color: string): string {
  return color.startsWith('#') ? color.toUpperCase() : color;
}

export function getPaletteReviewStatus(pendingCount: number): string {
  if (pendingCount === 0) return 'Lista para exportar';
  if (pendingCount === 1) return '1 ajuste pendiente';
  return `${pendingCount} ajustes pendientes`;
}

export function buildDashboardActivity(colors: {
  brand1: string;
  brand2: string;
  brand3: string;
}) {
  return [
    { label: 'Paleta Bosque aprobada', detail: 'Lupo · hace 2 min', initials: 'LB', color: colors.brand1, slot: 'brand1' as const },
    { label: 'Guía de marca exportada', detail: 'Estudio Nube · hace 18 min', initials: 'EN', color: colors.brand2, slot: 'brand2' as const },
    { label: 'Contraste mejorado a AAA', detail: 'Atelier Pigmento · hace 1 h', initials: 'AP', color: colors.brand3, slot: 'brand3' as const },
  ] as const;
}
