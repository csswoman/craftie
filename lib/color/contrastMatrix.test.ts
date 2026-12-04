import { describe, expect, it } from 'vitest';

import { buildContrastMatrix, contrastMark } from './contrastMatrix';

describe('contrastMark', () => {
  it('maps ratios to WCAG 2.2 text levels', () => {
    expect(contrastMark(21)).toBe('AAA');
    expect(contrastMark(5)).toBe('AA');
    expect(contrastMark(3.2)).toBe('AA18');
    expect(contrastMark(2)).toBe('fail');
  });
});

describe('buildContrastMatrix', () => {
  it('builds one row per background and marks a color against itself', () => {
    const matrix = buildContrastMatrix(['#000000', '#FFFFFF'], ['#FFFFFF']);
    expect(matrix).toHaveLength(1);
    expect(matrix[0]?.[0]?.mark).toBe('AAA');
    expect(matrix[0]?.[1]?.mark).toBe('same');
  });
});
