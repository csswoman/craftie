import { describe, expect, it } from 'vitest';

import {
  BRAND_SYSTEM_PARTS,
  DASHBOARD_CONTRAST_TREND,
  DASHBOARD_METRICS,
  DASHBOARD_RANGES,
  contrastTrendGain,
  formatSwatchHex,
  parseMetricValue,
  DASHBOARD_NAV,
  PALETTE_REVIEW_ROLES,
  STUDIO_SUBTITLE,
  buildDashboardActivity,
  dashboardRangeLabel,
  getPaletteReviewStatus,
  getPaletteProgressNote,
  getStudioGreeting,
  getWeeklyRhythmNote,
} from './dashboardPreviewData';
import { DASHBOARD_CONTAINER_CLASS } from './DashboardLayoutPreview';

describe('Craftie dashboard content', () => {
  it('uses its own preview width as the responsive breakpoint context', () => {
    expect(DASHBOARD_CONTAINER_CLASS).toContain('@container/dashboard');
  });

  it('models a dog designer studio instead of a generic revenue dashboard', () => {
    expect(DASHBOARD_NAV.map((item) => item.label)).toEqual([
      'Estudio',
      'Proyectos',
      'Paletas',
      'Entregables',
    ]);
    expect(DASHBOARD_METRICS.map((metric) => metric.label)).toEqual([
      'Proyectos',
      'Paletas',
      'Contraste AA',
      'Entregas',
    ]);
  });

  it('greets the studio with time-aware copy', () => {
    expect(getStudioGreeting(9)).toBe('Buenos días');
    expect(getStudioGreeting(15)).toBe('Buenas tardes');
    expect(getStudioGreeting(21)).toBe('Buenas noches');
  });

  it('offers encouraging studio notes at milestone thresholds', () => {
    expect(getWeeklyRhythmNote(92)).toBe('Queda una entrega.');
    expect(getPaletteProgressNote(68)).toBe('Color y nombres listos.');
  });

  it('spells out the selected range in prose', () => {
    expect(dashboardRangeLabel('7d')).toBe('7 días');
    expect(dashboardRangeLabel('30d')).toBe('30 días');
    expect(dashboardRangeLabel('90d')).toBe('90 días');
  });

  it('points the studio at a concrete next review', () => {
    expect(STUDIO_SUBTITLE).toContain('contraste');
  });

  it('reviews the palette by named roles, one per palette color', () => {
    expect(PALETTE_REVIEW_ROLES.map((role) => role.label)).toEqual([
      'Primario',
      'Acento',
      'Fondo',
      'Apoyo',
    ]);
    // Palette roles are shown in the palette's own colors, not chart colors.
    expect(PALETTE_REVIEW_ROLES.map((role) => role.slot)).toEqual([
      'brand1',
      'brand3',
      'appBackground',
      'brand2',
    ]);
  });

  it('summarizes the review status from pending role adjustments', () => {
    expect(getPaletteReviewStatus(0)).toBe('Lista para exportar');
    expect(getPaletteReviewStatus(1)).toBe('1 ajuste pendiente');
    expect(getPaletteReviewStatus(2)).toBe('2 ajustes pendientes');
  });

  it('uses studio activity that exercises three brand colors', () => {
    const activity = buildDashboardActivity({
      brand1: '#111111',
      brand2: '#222222',
      brand3: '#333333',
    });

    expect(activity.map((item) => item.color)).toEqual([
      '#111111',
      '#222222',
      '#333333',
    ]);
    expect(activity.every((item) => item.label.length > 0)).toBe(true);
  });

  it('splits metric values into an animatable number and its suffix', () => {
    expect(parseMetricValue('96%')).toEqual({ amount: 96, suffix: '%' });
    expect(parseMetricValue('12')).toEqual({ amount: 12, suffix: '' });
    expect(parseMetricValue('n/d')).toEqual({ amount: 0, suffix: 'n/d' });
  });

  it('gives every metric a value for every range', () => {
    for (const metric of DASHBOARD_METRICS) {
      for (const range of DASHBOARD_RANGES) {
        expect(parseMetricValue(metric.values[range]).amount).toBeGreaterThan(0);
      }
    }
  });

  it('compares the contrast trend against an equally long previous period', () => {
    for (const range of DASHBOARD_RANGES) {
      const { current, previous } = DASHBOARD_CONTRAST_TREND[range];
      expect(current).toHaveLength(previous.length);
      expect(contrastTrendGain(range)).toBeGreaterThan(0);
    }
  });

  it('pairs each reviewed role with a lighter tone of the same family', () => {
    expect(PALETTE_REVIEW_ROLES.map((role) => role.tone)).toEqual([
      'brand4',
      'brand6',
      'surfaceElevated',
      'brand5',
    ]);
  });

  it('builds the brand-system total from its parts', () => {
    const total = BRAND_SYSTEM_PARTS.reduce((sum, part) => sum + part.value, 0);
    expect(getPaletteProgressNote(total)).toBe('Color y nombres listos.');
  });

  it('shows hex swatch values in uppercase and leaves other formats alone', () => {
    expect(formatSwatchHex('#a1b2c3')).toBe('#A1B2C3');
    expect(formatSwatchHex('oklch(0.6 0.1 30)')).toBe('oklch(0.6 0.1 30)');
  });
});
