import { contrastRatio } from './contrast';

export type ContrastMatrixMark = 'AAA' | 'AA' | 'AA18' | 'fail' | 'same';

export type ContrastMatrixCell = {
  textHex: string;
  backgroundHex: string;
  ratio: number;
  mark: ContrastMatrixMark;
};

/** WCAG 2.2 reading of one text/background pair; AA18 means large text only. */
export function contrastMark(ratio: number): Exclude<ContrastMatrixMark, 'same'> {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA18';
  return 'fail';
}

/**
 * Every text color against every background: one row per background, one
 * cell per text color. A color against itself is marked `same`.
 */
export function buildContrastMatrix(textHexes: string[], backgroundHexes: string[]): ContrastMatrixCell[][] {
  return backgroundHexes.map((backgroundHex) =>
    textHexes.map((textHex) => {
      if (textHex.toLowerCase() === backgroundHex.toLowerCase()) {
        return { textHex, backgroundHex, ratio: 1, mark: 'same' as const };
      }
      const ratio = contrastRatio(textHex, backgroundHex);
      return { textHex, backgroundHex, ratio, mark: contrastMark(ratio) };
    }),
  );
}
