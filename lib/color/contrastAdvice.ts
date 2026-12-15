import { contrastRatio, hexToOklchChannels } from '../utils/colorMath';
import { suggestSmartContrastColor } from './smartContrast';

export const AA_REQUIRED_RATIO = 4.5;

export type ContrastFixSide = 'foreground' | 'background';

export type ContrastFix = {
  side: ContrastFixSide;
  hex: string;
  ratio: number;
  /** Signed OKLCH lightness change, in points of a 0-100 scale. */
  deltaL: number;
  direction: 'lighten' | 'darken';
};

export type ContrastAdvice = {
  ratio: number;
  required: number;
  /** Share of the required ratio already reached, clamped to 0-1. */
  progress: number;
  fixes: ContrastFix[];
  /** Short, plain-language explanation of why the pair fails and how to fix it. */
  tips: string[];
};

function buildFix(
  side: ContrastFixSide,
  moving: string,
  fixed: string,
  required: number,
): ContrastFix | null {
  const hex = suggestSmartContrastColor(moving, fixed, required);
  if (!hex) return null;
  const ratio = contrastRatio(hex, fixed);

  if (ratio < required) {
    return null;
  }

  const deltaL = (hexToOklchChannels(hex).l - hexToOklchChannels(moving).l) * 100;

  return { side, hex, ratio, deltaL, direction: deltaL > 0 ? 'lighten' : 'darken' };
}

/**
 * Explains a failing foreground/background pair and proposes a perceptually close
 * change on each side that reaches `required`.
 * Returns no fixes when the pair already passes.
 */
export function buildContrastAdvice(
  foregroundHex: string,
  backgroundHex: string,
  required: number = AA_REQUIRED_RATIO,
): ContrastAdvice {
  const ratio = contrastRatio(foregroundHex, backgroundHex);
  const progress = Math.max(0, Math.min(1, (ratio - 1) / (required - 1)));

  if (ratio >= required) {
    return { ratio, required, progress: 1, fixes: [], tips: [] };
  }

  const fixes = [
    buildFix('foreground', foregroundHex, backgroundHex, required),
    buildFix('background', backgroundHex, foregroundHex, required),
  ].filter((fix): fix is ContrastFix => fix !== null);

  const tips: string[] = [];
  const lightnessGap =
    Math.abs(
      hexToOklchChannels(foregroundHex).l - hexToOklchChannels(backgroundHex).l,
    ) * 100;

  if (lightnessGap < 25) {
    tips.push(
      `Los dos colores tienen una luminosidad muy parecida (${lightnessGap.toFixed(0)} puntos de diferencia). Separa uno hacia claro y otro hacia oscuro.`,
    );
  }

  if (fixes.length === 0) {
    tips.push(
      'Prueba otra combinación de texto y fondo para alcanzar el contraste requerido.',
    );
  }

  tips.push('Para texto grande (18.66 px en negrita o 24 px) basta con 3:1.');

  return { ratio, required, progress, fixes, tips };
}
