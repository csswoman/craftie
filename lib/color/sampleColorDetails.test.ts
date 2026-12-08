import { describe, expect, it } from 'vitest';

import {
  buildLandingPreviewModel,
  inspectLandingSwatch,
  LANDING_STYLE_PREVIEWS,
  pickSwatchForeground,
  SAMPLE_SWATCHES,
} from './sampleColorDetails';

describe('sampleColorDetails', () => {
  it('picks readable foregrounds for every sample swatch', () => {
    for (const swatch of SAMPLE_SWATCHES) {
      const { fg, ratio } = pickSwatchForeground(swatch.hex);
      expect(fg).toMatch(/^#[0-9A-F]{6}$/);
      expect(ratio).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('inspects OKLCH, tonal scale, contrast and usage for a sample swatch', () => {
    const teal = inspectLandingSwatch('#5fb7ab');
    expect(teal.hex).toBe('#5FB7AB');
    expect(teal.oklchSummary).toContain('L ');
    expect(teal.oklchCss).toMatch(/^oklch\(/);
    expect(Object.keys(teal.tonalScale)).toHaveLength(10);
    expect(teal.bestTextRatio).toBeGreaterThanOrEqual(4.5);
    expect(teal.recommendedUsageKey).toBe('start.usage.soft');

    expect(inspectLandingSwatch('#1F3B4D').recommendedUsageKey).toBe('start.usage.dark');
    expect(inspectLandingSwatch('#1F6F54').recommendedUsageKey).toBe('start.usage.vivid');
    expect(inspectLandingSwatch('#F6ECD2').recommendedUsageKey).toBe('start.usage.light');
  });

  it('builds distinct accessible mini UI previews when typing or selecting a swatch', () => {
    const defaultModel = buildLandingPreviewModel({
      typedHex: null,
      selectedSwatchHex: null,
      theme: 'dark',
    });
    const typedModel = buildLandingPreviewModel({
      typedHex: '#1F6F54',
      selectedSwatchHex: null,
      theme: 'dark',
    });
    const swatchModel = buildLandingPreviewModel({
      typedHex: null,
      selectedSwatchHex: '#F3D98B',
      theme: 'light',
    });

    expect(typedModel.colors.primaryButton).toBe('#1F6F54');
    expect(typedModel.swatches[0]?.hex).toBe('#1F6F54');
    expect(typedModel.colors.primaryButton).not.toBe(defaultModel.colors.primaryButton);
    expect(typedModel.titleContrast).toBeGreaterThanOrEqual(4.5);
    expect(typedModel.buttonContrast).toBeGreaterThanOrEqual(4.5);
    expect(swatchModel.colors.primaryButton).toBe('#F3D98B');
    expect(swatchModel.buttonContrast).toBeGreaterThanOrEqual(4.5);
    expect(defaultModel.titleContrast).toBeCloseTo(10.86, 1);
    expect(LANDING_STYLE_PREVIEWS).toHaveLength(4);
  });
});
