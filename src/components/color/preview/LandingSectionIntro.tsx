import type { UiLayoutSlot } from '@lib/color/layoutModes';

import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import { bodyStyle, headingStyle, type PreviewFonts } from './previewTypography';

type LandingSectionIntroProps = {
  title: string;
  body: string;
  fonts: PreviewFonts;
  titleSlot: UiLayoutSlot;
  bodySlot: UiLayoutSlot;
  bodyColor?: string;
  onEditSlot?: PreviewSlotEditHandler;
};

/** Section heading and lede share the hero's two columns on wide previews, so every band starts on the same grid. */
export function LandingSectionIntro({
  title,
  body,
  fonts,
  titleSlot,
  bodySlot,
  bodyColor,
  onEditSlot,
}: LandingSectionIntroProps) {
  return (
    <div className="grid gap-2 @min-[720px]/landing:grid-cols-2 @min-[720px]/landing:items-baseline @min-[720px]/landing:gap-x-12 @min-[960px]/landing:gap-x-16">
      <PreviewSlotTarget slot={titleSlot} onEditSlot={onEditSlot} className="text-balance" style={headingStyle(fonts)}>
        {title}
      </PreviewSlotTarget>
      <PreviewSlotTarget
        slot={bodySlot}
        onEditSlot={onEditSlot}
        className="max-w-[48ch] text-pretty"
        style={bodyStyle(fonts, bodyColor)}
      >
        {body}
      </PreviewSlotTarget>
    </div>
  );
}
