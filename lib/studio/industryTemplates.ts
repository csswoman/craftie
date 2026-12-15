import type { CanvasViewId } from '../color/canvasViews';
import { FONT_PAIRS } from '../typography/pairings';
import { createInitialTypeUiState } from '../typography/typeState';
import type { WorkspaceSnapshot } from './workspaceSnapshot';

type ThemeColors = readonly [
  background: string, surface: string, text: string,
  primary: string, secondary: string, accent: string,
];

export type IndustryTemplate = {
  id: 'saas' | 'commerce' | 'editorial' | 'gaming';
  name: string;
  colors: { light: ThemeColors; dark: ThemeColors };
  fontPairId: string;
  canvasView: CanvasViewId;
};

export const INDUSTRY_TEMPLATES = [
  {
    id: 'saas', name: 'Signal',
    colors: {
      light: ['#F0F5FE', '#FFFFFF', '#102444', '#2453B8', '#0E6B76', '#8240A7'],
      dark: ['#101A2C', '#192740', '#EEF4FF', '#9AB6FF', '#67DEDC', '#DFABF3'],
    },
    fontPairId: 'sans-manrope-inter', canvasView: 'dashboard',
  },
  {
    id: 'commerce', name: 'Tierra',
    colors: {
      light: ['#F8F1E7', '#FFFAF4', '#352419', '#8C3C28', '#3F6145', '#795116'],
      dark: ['#211811', '#30241A', '#FAEFE2', '#FFA687', '#A6CB9E', '#F3C578'],
    },
    fontPairId: 'warm-fraunces-manrope', canvasView: 'store',
  },
  {
    id: 'editorial', name: 'Folio',
    colors: {
      light: ['#F7F4EE', '#FFFEFA', '#24211C', '#6E254A', '#4C5843', '#8A501E'],
      dark: ['#1F1B20', '#2A232B', '#FCF1EE', '#F6ADC9', '#C3D6A8', '#EBC195'],
    },
    fontPairId: 'serif-newsreader-inter', canvasView: 'editorial',
  },
  {
    id: 'gaming', name: 'Overdrive',
    colors: {
      light: ['#F2EFFA', '#FDFCFF', '#211431', '#5529A8', '#006458', '#973067'],
      dark: ['#171126', '#231939', '#F8F1FF', '#C3A4FF', '#78F4CB', '#FF9ACD'],
    },
    fontPairId: 'display-unbounded-inter', canvasView: 'landing',
  },
] as const satisfies readonly IndustryTemplate[];

export function getIndustryTemplatePair(template: IndustryTemplate) {
  const pair = FONT_PAIRS.find(({ id }) => id === template.fontPairId);
  if (!pair) throw new Error(`Missing font pair for template ${template.id}`);
  return pair;
}

function themeOverrides([background, surface, text, primary, secondary, accent]: ThemeColors) {
  return { background, surface, 'on-background': text, primary, secondary, accent };
}

export function buildIndustryTemplateSnapshot(template: IndustryTemplate): WorkspaceSnapshot {
  const { light, dark } = template.colors;
  const { applied, base, ratio } = createInitialTypeUiState(getIndustryTemplatePair(template));
  return {
    tokenOverridesByTheme: { light: themeOverrides(light), dark: themeOverrides(dark) },
    clearedSemanticTokens: [],
    roleNames: {},
    lockedRolesByTheme: { light: [], dark: [] },
    savedVibrancy: 50,
    neutralStyle: 'tinted',
    forcedStatusSources: {},
    forcedStatusColors: {},
    extractedColors: [light[3], light[4], light[5], light[0], light[1], light[2]]
      .map((hex, index) => ({ hex, prominence: 1 - index * 0.15 })),
    paletteType: 'vivid',
    illustrationSeed: 1,
    typography: { applied, base, ratio },
    canvasView: template.canvasView,
  };
}
