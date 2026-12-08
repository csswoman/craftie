import { CURATED_DESIGN_STYLES, type DesignStyle } from '../styles/curatedStyles';
import { contrastRatio, hexToOklchChannels } from '../utils/colorMath';
import { pickActionFillTokens } from './actionFill';
import { summarizeOklch } from './formatOklch';
import { nameForHex } from './naming';
import { normalizeHex } from './normalizeHex';
import { extractedFromHexes } from './rolePalette';
import { deriveSemanticTokens } from './semanticTokens';
import { deriveTonalScale, type TonalScale } from './tonalScale';

export type SwatchRoleKey =
  | 'start.role.primary'
  | 'start.role.accent'
  | 'start.role.highlight'
  | 'start.role.warm'
  | 'start.role.background';

export type LandingSwatchItem = {
  hex: string;
  grow: number;
  roleKey: SwatchRoleKey;
};

export const SAMPLE_SWATCHES: readonly LandingSwatchItem[] = [
  { hex: '#1F3B4D', grow: 1.1, roleKey: 'start.role.primary' },
  { hex: '#5FB7AB', grow: 1.5, roleKey: 'start.role.accent' },
  { hex: '#F2B49A', grow: 1.2, roleKey: 'start.role.highlight' },
  { hex: '#F3D98B', grow: 1.7, roleKey: 'start.role.warm' },
  { hex: '#F6ECD2', grow: 1, roleKey: 'start.role.background' },
];

export const LANDING_STYLE_PREVIEWS: readonly DesignStyle[] = [
  CURATED_DESIGN_STYLES[0]!, // Chicle eléctrico
  CURATED_DESIGN_STYLES[1]!, // Brisa de laguna
  CURATED_DESIGN_STYLES[4]!, // Amanecer tropical
  CURATED_DESIGN_STYLES[6]!, // Plata editorial
];

export type WcagBadgeLevel = 'AAA' | 'AA' | 'AA Large' | '—';

export type SwatchUsageKey =
  | 'start.usage.dark'
  | 'start.usage.vivid'
  | 'start.usage.soft'
  | 'start.usage.light';

export type LandingSwatchDetails = {
  hex: string;
  name: string;
  oklchSummary: string;
  oklchCss: string;
  tonalScale: TonalScale;
  bestTextHex: string;
  bestTextRatio: number;
  bestTextLevel: WcagBadgeLevel;
  contrastOnWhite: number;
  contrastOnDark: number;
  recommendedUsageKey: SwatchUsageKey;
};

export type LandingPreviewColors = {
  background: string;
  title: string;
  mutedText: string;
  primaryButton: string;
  primaryButtonText: string;
  featuredCard: string;
  featuredText: string;
  badge: string;
  badgeText: string;
  rating: string;
  ratingText: string;
  secondaryCard: string;
  secondaryText: string;
};

export type LandingPreviewModel = {
  colors: LandingPreviewColors;
  swatches: readonly LandingSwatchItem[];
  titleContrast: number;
  titleLevel: WcagBadgeLevel;
  buttonContrast: number;
  buttonLevel: WcagBadgeLevel;
};

const SWATCH_DARK_INK = '#1A2420';
const WHITE = '#FFFFFF';
const DARK_BG = '#181715';
const SAMPLE_LIGHT_CREAM = '#FBF6E8';
const SAMPLE_CREAM = '#F6ECD2';
const SAMPLE_NAVY = '#1F3B4D';
const SAMPLE_TEAL = '#5FB7AB';
const SAMPLE_CORAL = '#F2B49A';
const SAMPLE_YELLOW = '#F3D98B';

export function wcagBadgeForRatio(ratio: number): WcagBadgeLevel {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA Large';
  return '—';
}

export function pickSwatchForeground(bgHex: string): {
  fg: string;
  ratio: number;
  level: WcagBadgeLevel;
} {
  const onInk = contrastRatio(SWATCH_DARK_INK, bgHex);
  const onWhite = contrastRatio(WHITE, bgHex);
  const best = onInk >= onWhite
    ? { fg: SWATCH_DARK_INK, ratio: onInk }
    : { fg: WHITE, ratio: onWhite };

  return { ...best, level: wcagBadgeForRatio(best.ratio) };
}

function readablePairOn(bgHex: string, preferredDark = SAMPLE_NAVY): string {
  const onDark = contrastRatio(preferredDark, bgHex);
  const onWhite = contrastRatio(WHITE, bgHex);
  if (onDark >= 4.5 || onDark >= onWhite) {
    return onDark >= 4.5 ? preferredDark : pickSwatchForeground(bgHex).fg;
  }
  return WHITE;
}

function classifySwatchUsage(hex: string): SwatchUsageKey {
  const { l, c } = hexToOklchChannels(hex);

  if (l < 0.38) {
    return 'start.usage.dark';
  }
  if (l > 0.84 && c < 0.06) {
    return 'start.usage.light';
  }
  if (l > 0.7) {
    return 'start.usage.soft';
  }
  return 'start.usage.vivid';
}

export function inspectLandingSwatch(inputHex: string): LandingSwatchDetails {
  const hex = normalizeHex(inputHex);
  const { l, c, h } = hexToOklchChannels(hex);
  const { fg, ratio, level } = pickSwatchForeground(hex);
  const hueText = c < 0.005 ? 'none' : h.toFixed(0);

  return {
    hex,
    name: nameForHex(hex, [{ hex }], { style: 'creative' }),
    oklchSummary: summarizeOklch(hex),
    oklchCss: `oklch(${l.toFixed(2)} ${c.toFixed(3)} ${hueText})`,
    tonalScale: deriveTonalScale(hex),
    bestTextHex: fg,
    bestTextRatio: ratio,
    bestTextLevel: level,
    contrastOnWhite: contrastRatio(hex, WHITE),
    contrastOnDark: contrastRatio(hex, DARK_BG),
    recommendedUsageKey: classifySwatchUsage(hex),
  };
}

function buildSampleSwatchPreview(selectedSwatchHex: string | null): LandingPreviewColors {
  let background = SAMPLE_LIGHT_CREAM;
  let secondaryCard = SAMPLE_CREAM;
  let primaryButton = SAMPLE_NAVY;
  let featuredCard = SAMPLE_TEAL;
  let badge = SAMPLE_CORAL;
  let rating = SAMPLE_YELLOW;

  if (selectedSwatchHex === SAMPLE_TEAL) {
    primaryButton = SAMPLE_TEAL;
    featuredCard = SAMPLE_NAVY;
  } else if (selectedSwatchHex === SAMPLE_CORAL) {
    primaryButton = SAMPLE_CORAL;
    badge = SAMPLE_TEAL;
  } else if (selectedSwatchHex === SAMPLE_YELLOW) {
    primaryButton = SAMPLE_YELLOW;
    rating = SAMPLE_CORAL;
  } else if (selectedSwatchHex === SAMPLE_CREAM) {
    background = SAMPLE_CREAM;
    secondaryCard = SAMPLE_LIGHT_CREAM;
  }

  return {
    background,
    title: SAMPLE_NAVY,
    mutedText: '#3A4F5C',
    primaryButton,
    primaryButtonText: readablePairOn(primaryButton),
    featuredCard,
    featuredText: readablePairOn(featuredCard),
    badge,
    badgeText: readablePairOn(badge),
    rating,
    ratingText: readablePairOn(rating),
    secondaryCard,
    secondaryText: readablePairOn(secondaryCard),
  };
}

export function buildLandingPreviewModel({
  typedHex,
  selectedSwatchHex,
}: {
  typedHex: string | null;
  selectedSwatchHex: string | null;
  theme?: 'light' | 'dark';
}): LandingPreviewModel {
  if (!typedHex) {
    const colors = buildSampleSwatchPreview(selectedSwatchHex);
    const titleContrast = contrastRatio(colors.title, colors.background);
    const buttonContrast = contrastRatio(colors.primaryButtonText, colors.primaryButton);
    return {
      colors,
      swatches: SAMPLE_SWATCHES,
      titleContrast,
      titleLevel: wcagBadgeForRatio(titleContrast),
      buttonContrast,
      buttonLevel: wcagBadgeForRatio(buttonContrast),
    };
  }

  const tokens = deriveSemanticTokens({
    extracted: extractedFromHexes([typedHex], { ordered: true }),
    overrides: { primary: typedHex },
    theme: 'light',
  });
  const action = pickActionFillTokens(tokens);
  const typedBestFg = pickSwatchForeground(typedHex);
  const useDirectTyped = typedBestFg.ratio >= 4.5 && contrastRatio(typedHex, tokens.background.hex) >= 2.2;
  const primaryButton = useDirectTyped ? typedHex : tokens[action.fill].hex;
  const primaryButtonText = useDirectTyped ? typedBestFg.fg : tokens[action.on].hex;

  const featuredCard = tokens.secondary.hex;
  const badge = tokens.accent.hex;
  const rating = tokens['accent-200'].hex;
  const secondaryCard = tokens['surface-elevated'].hex;

  const colors: LandingPreviewColors = {
    background: tokens.background.hex,
    title: tokens['on-background'].hex,
    mutedText: tokens['on-background-muted'].hex,
    primaryButton,
    primaryButtonText,
    featuredCard,
    featuredText: readablePairOn(featuredCard, tokens['on-background'].hex),
    badge,
    badgeText: readablePairOn(badge, tokens['on-background'].hex),
    rating,
    ratingText: readablePairOn(rating, tokens['on-background'].hex),
    secondaryCard,
    secondaryText: readablePairOn(secondaryCard, tokens['on-background'].hex),
  };

  const swatches: readonly LandingSwatchItem[] = [
    { hex: primaryButton, grow: 1.1, roleKey: 'start.role.primary' },
    { hex: featuredCard, grow: 1.5, roleKey: 'start.role.accent' },
    { hex: badge, grow: 1.2, roleKey: 'start.role.highlight' },
    { hex: rating, grow: 1.7, roleKey: 'start.role.warm' },
    { hex: secondaryCard, grow: 1, roleKey: 'start.role.background' },
  ];

  const titleContrast = contrastRatio(colors.title, colors.background);
  const buttonContrast = contrastRatio(colors.primaryButtonText, colors.primaryButton);

  return {
    colors,
    swatches,
    titleContrast,
    titleLevel: wcagBadgeForRatio(titleContrast),
    buttonContrast,
    buttonLevel: wcagBadgeForRatio(buttonContrast),
  };
}
