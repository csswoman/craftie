'use client';

import { useEffect, useMemo } from 'react';

import type { CanvasViewId } from '@lib/color/canvasViews';
import { resolveActiveFontPair } from '@lib/typography/activePairing';
import { buildFontFamilyStack } from '@lib/typography/googleFonts';
import type { FontPair } from '@lib/typography/pairings';
import type { AppliedTypography } from '@lib/typography/typeState';
import { buildTypeScaleLevels, type TypeScaleBase, type TypeScaleRatio } from '@lib/typography/typeScale';
import { withRoleWeights } from '@lib/typography/typeRoles';
import type { SizeOverrides } from '@/components/font-pairing/FineTuneSizes';
import type { TypographySpacing } from '@/components/font-pairing/SpacingControls';
import { familyStackFromApplied } from '@lib/typography/typeState';

import { useRolePalette } from '@/context/RolePaletteContext';
import { useTypeRoles } from '@/context/TypeRolesContext';
import { loadGoogleFonts } from '@/lib/browser/googleFonts';
import { TypeScalePreview } from '@/components/color/TypeScalePreview';
import { TypographyCanvasViews } from '@/components/color/TypographyCanvasViews';
import { BrandGuideView } from '@/components/style-guide/BrandGuideView';

type CanvasSystemViewProps = {
  view: Extract<CanvasViewId, 'style-guide' | 'type-scale'>;
  base: TypeScaleBase;
  ratio: TypeScaleRatio;
  overrides: SizeOverrides;
  spacing: TypographySpacing;
  largerSteps: number;
  smallerSteps: number;
  selectedPairing: FontPair | null;
  appliedTypography?: AppliedTypography;
  recommendedPairings: FontPair[];
};

export function CanvasSystemView({
  view,
  base,
  ratio,
  overrides,
  spacing,
  largerSteps,
  smallerSteps,
  selectedPairing,
  appliedTypography,
  recommendedPairings,
}: CanvasSystemViewProps) {
  const { rolePalette } = useRolePalette();
  const activePairing = resolveActiveFontPair(selectedPairing, recommendedPairings);
  const headingFont = useMemo(
    () => appliedTypography
      ? familyStackFromApplied(appliedTypography.headingFamily, appliedTypography.headingClassification)
      : buildFontFamilyStack(activePairing.heading),
    [activePairing.heading, appliedTypography],
  );
  const bodyFont = useMemo(
    () => appliedTypography
      ? familyStackFromApplied(appliedTypography.bodyFamily, appliedTypography.bodyClassification)
      : buildFontFamilyStack(activePairing.body),
    [activePairing.body, appliedTypography],
  );
  const headingFamily = appliedTypography?.headingFamily ?? activePairing.heading.family;
  const bodyFamily = appliedTypography?.bodyFamily ?? activePairing.body.family;
  const headingWeight = appliedTypography?.headingWeight ?? activePairing.heading.defaultWeight ?? 700;
  const bodyWeight = appliedTypography?.bodyWeight ?? activePairing.body.defaultWeight ?? 400;

  const { weights: roleWeights, levelOverrides } = useTypeRoles();
  const loadablePairing = useMemo(() => {
    const weights = { heading: [...roleWeights.heading], body: [...roleWeights.body] };

    for (const level of buildTypeScaleLevels(base, ratio, largerSteps, smallerSteps)) {
      const weight = levelOverrides[level.id]?.weight;
      if (weight !== undefined) {
        weights[level.role].push(weight);
      }
    }

    return withRoleWeights(activePairing, weights);
  }, [activePairing, roleWeights, levelOverrides, base, ratio, largerSteps, smallerSteps]);

  useEffect(() => {
    loadGoogleFonts([loadablePairing]);
  }, [loadablePairing]);

  if (!rolePalette) return null;

  const fonts = {
    headingFont,
    bodyFont,
    headingName: headingFamily,
    bodyName: bodyFamily,
    headingWeight,
    bodyWeight,
  };
  const scaleLevels = buildTypeScaleLevels(base, ratio, largerSteps, smallerSteps);
  const sizeOf = (levelId: string) =>
    overrides[levelId] ?? scaleLevels.find((level) => level.id === levelId)?.computedSize ?? base;
  const guideLevels = scaleLevels.map((level) => ({
    id: level.id,
    label: level.label,
    usage: level.usage,
    size: sizeOf(level.id),
    role: level.role,
  }));

  return (
    <div className="canvas-dots min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
      {view === 'type-scale' ? (
        <div className="mx-auto max-w-6xl">
          <TypographyCanvasViews
            {...fonts}
            palette={rolePalette}
            spacing={spacing}
            sizeOf={sizeOf}
            scaleView={
              <TypeScalePreview
                base={base} ratio={ratio} headingFamily={headingFont} bodyFamily={bodyFont}
                headingWeight={headingWeight} bodyWeight={bodyWeight} headingName={headingFamily}
                bodyName={bodyFamily} background={rolePalette.fondo.hex} surface={rolePalette.superficie.hex}
                text={rolePalette.texto.hex} border={rolePalette.borde.hex}
                overrides={overrides} spacing={spacing} largerSteps={largerSteps} smallerSteps={smallerSteps}
              />
            }
          />
        </div>
      ) : (
        <BrandGuideView palette={rolePalette} fonts={fonts} levels={guideLevels} />
      )}
    </div>
  );
}
