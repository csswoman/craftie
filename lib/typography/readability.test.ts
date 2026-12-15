import { describe, expect, it } from 'vitest';
import { scoreReadability } from './readability';

describe('scoreReadability', () => {
  const base = { foreground: '#777777', background: '#ffffff', size: 19, weight: 700, lineHeight: 1.5, letterSpacing: 0 };

  it('uses the large-text contrast threshold only at a qualifying size and weight', () => {
    expect(scoreReadability(base)).toMatchObject({ target: 3, score: 100 });
    expect(scoreReadability({ ...base, weight: 600 })).toMatchObject({ target: 4.5, score: 59 });
  });

  it('accounts for the project settings and low x-height at body size', () => {
    const body = { ...base, foreground: '#111111', size: 16, weight: 400, runningText: true };
    expect(scoreReadability(body).score).toBe(100);
    expect(scoreReadability({ ...body, lowXHeight: true }).score).toBeLessThan(100);
    expect(scoreReadability({ ...body, lineHeight: 1.1, letterSpacing: -0.12 }).score).toBeLessThan(95);
  });
});
