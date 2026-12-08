import { describe, expect, it } from 'vitest';

import { isStrictHex, isValidOpaqueHex, normalizeHex, tryParseColorToHex } from './normalizeHex';

describe('normalizeHex', () => {
  it('normalizes hex strings to uppercase #RRGGBB', () => {
    expect(normalizeHex('#2f5644')).toBe('#2F5644');
    expect(normalizeHex('  #abc  ')).toBe('#AABBCC');
  });

  it('normalizes rgb() and oklch() inputs to uppercase #RRGGBB', () => {
    expect(normalizeHex('rgb(31, 111, 84)')).toBe('#1F6F54');
    expect(normalizeHex('rgb(31 111 84)')).toBe('#1F6F54');
    expect(normalizeHex('oklch(0.52 0.12 162)')).toMatch(/^#[0-9A-F]{6}$/);
    expect(normalizeHex('oklch(0.7 0.35 150)')).toBe('#00BE58');
  });

  it('normalizes named colors', () => {
    expect(normalizeHex('white')).toBe('#FFFFFF');
    expect(normalizeHex('black')).toBe('#000000');
  });

  it('throws for invalid input', () => {
    expect(() => normalizeHex('')).toThrow(/Invalid color input/);
    expect(() => normalizeHex('not-a-color')).toThrow(/Unable to parse/);
    expect(() => normalizeHex('#00000080')).toThrow(/Unsupported alpha/);
    expect(() => normalizeHex('oklch(0.5 0.1 160 / 0.5)')).toThrow(/Unsupported alpha/);
  });

  it('parses safely with tryParseColorToHex', () => {
    expect(tryParseColorToHex('#1f6f54')).toBe('#1F6F54');
    expect(tryParseColorToHex('oklch(0.52 0.12 162)')).toMatch(/^#[0-9A-F]{6}$/);
    expect(tryParseColorToHex('rgb(31, 111, 84)')).toBe('#1F6F54');
    expect(tryParseColorToHex('not-a-color')).toBeNull();
  });

  it('validates opaque hex via isValidOpaqueHex', () => {
    expect(isValidOpaqueHex('#2F5644')).toBe(true);
    expect(isValidOpaqueHex('rgba(0,0,0,0.5)')).toBe(false);
  });

  it('validates strict #RRGGBB via isStrictHex', () => {
    expect(isStrictHex('#2F5644')).toBe(true);
    expect(isStrictHex('#abc')).toBe(false);
    expect(isStrictHex('white')).toBe(false);
    expect(isStrictHex('#GGGGGG')).toBe(false);
  });
});
