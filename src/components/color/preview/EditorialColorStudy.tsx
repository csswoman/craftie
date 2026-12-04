import { useId, type ReactElement } from 'react';

import type { ResolvedLayoutColors, UiLayoutSlot } from '@lib/color/layoutModes';

import { paletteTint } from './previewButtons';
import type { PreviewSlotEditHandler } from './PreviewSlotTarget';
import { svgSlot } from './storeArtParts';

export type EditorialStudyVariant = 'diptych' | 'arches' | 'tiles' | 'bands';

const STUDY_SLOTS = ['brand1', 'brand2', 'brand3', 'accent'] as const satisfies readonly UiLayoutSlot[];
type StudySlot = (typeof STUDY_SLOTS)[number];

type StudyProps = {
  colors: ResolvedLayoutColors;
  slots: readonly [StudySlot, StudySlot, StudySlot, StudySlot];
  edit?: PreviewSlotEditHandler;
};

/**
 * Magazine art made of flat palette color, in the spirit of printed color
 * studies: no scenery, only shapes that show how the colors behave together.
 * `seed` rotates which palette color takes which shape.
 */
export function EditorialColorStudy({
  colors,
  variant,
  seed = 0,
  className = '',
  onEditSlot,
}: {
  colors: ResolvedLayoutColors;
  variant: EditorialStudyVariant;
  seed?: number;
  className?: string;
  onEditSlot?: PreviewSlotEditHandler;
}) {
  const at = (index: number) => STUDY_SLOTS[(index + seed) % STUDY_SLOTS.length]!;
  const props: StudyProps = { colors, slots: [at(0), at(1), at(2), at(3)], edit: onEditSlot };
  const Study = STUDIES[variant];

  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className={`block ${className}`} aria-hidden="true">
      <Study {...props} />
    </svg>
  );
}

/** The same inner square on two grounds: the classic proof that a color depends on its neighbors. */
function DiptychStudy({ colors, slots: [a, b, , inner], edit }: StudyProps) {
  const panel = (x: number, ground: StudySlot, middle: StudySlot) => (
    <g>
      <g {...svgSlot(ground, edit)}>
        <rect x={x} width="300" height="400" fill={colors[ground]} />
      </g>
      <g {...svgSlot(middle, edit)}>
        <rect x={x + 60} y="110" width="180" height="180" fill={colors[middle]} />
      </g>
      <g {...svgSlot(inner, edit)}>
        <rect x={x + 110} y="178" width="80" height="80" fill={colors[inner]} />
      </g>
    </g>
  );

  return (
    <>
      {panel(0, a, b)}
      {panel(300, b, a)}
    </>
  );
}

/** Concentric arches rising from the bottom edge, one palette color per ring, on a fourth as ground. */
function ArchesStudy({ colors, slots, edit }: StudyProps) {
  const ground = colors[slots[3]];
  const rings = [
    { r: 270, slot: slots[0] },
    { r: 210, slot: slots[1] },
    { r: 150, slot: slots[2] },
  ];

  return (
    <>
      <g {...svgSlot(slots[3], edit)}>
        <rect width="600" height="400" fill={ground} />
      </g>
      {rings.map(({ r, slot }) => (
        <g key={r} {...svgSlot(slot, edit)}>
          <path d={`M${300 - r} 400 A${r} ${r} 0 0 1 ${300 + r} 400 Z`} fill={colors[slot]} />
        </g>
      ))}
      <path d="M210 400 A90 90 0 0 1 390 400 Z" fill={ground} />
    </>
  );
}

/** Six square tiles, each holding a quarter or half circle in another color. */
function TilesStudy({ colors, slots, edit }: StudyProps) {
  const tiles: Array<{ ground: number; shape: number; d: string }> = [
    { ground: 0, shape: 1, d: 'M0 0 H200 A200 200 0 0 1 0 200 Z' },
    { ground: 2, shape: 3, d: 'M200 100 A100 100 0 0 1 400 100 V200 H200 Z' },
    { ground: 1, shape: 0, d: 'M600 0 V200 A200 200 0 0 1 400 0 Z' },
    { ground: 3, shape: 2, d: 'M0 400 V200 A200 200 0 0 1 200 400 Z' },
    { ground: 1, shape: 3, d: 'M300 220 A80 80 0 1 1 299.9 220 Z' },
    { ground: 2, shape: 0, d: 'M400 300 A100 100 0 0 1 600 300 V400 H400 Z' },
  ];
  const origins = [
    [0, 0],
    [200, 0],
    [400, 0],
    [0, 200],
    [200, 200],
    [400, 200],
  ] as const;

  return (
    <>
      {tiles.map((tile, index) => {
        const [x, y] = origins[index]!;
        const ground = slots[tile.ground]!;
        const shape = slots[tile.shape]!;

        return (
          <g key={index}>
            <g {...svgSlot(ground, edit)}>
              <rect x={x} y={y} width="200" height="200" fill={colors[ground]} />
            </g>
            <g {...svgSlot(shape, edit)}>
              <path d={tile.d} fill={colors[shape]} />
            </g>
          </g>
        );
      })}
    </>
  );
}

/** Horizontal color bands seen through a round lens that lifts each one a step lighter. */
function BandsStudy({ colors, slots, edit }: StudyProps) {
  const bands = [
    { y: 0, h: 120, slot: slots[0] },
    { y: 120, h: 100, slot: slots[1] },
    { y: 220, h: 90, slot: slots[2] },
    { y: 310, h: 90, slot: slots[3] },
  ];
  const clipId = `${useId().replace(/:/g, '')}-lens`;
  const lens = 'M410 200 m-130 0 a130 130 0 1 0 260 0 a130 130 0 1 0 -260 0';

  return (
    <>
      {bands.map((band) => (
        <g key={band.y} {...svgSlot(band.slot, edit)}>
          <rect y={band.y} width="600" height={band.h} fill={colors[band.slot]} />
        </g>
      ))}
      <clipPath id={clipId}>
        <path d={lens} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        {bands.map((band) => (
          <rect key={band.y} y={band.y} width="600" height={band.h} fill={paletteTint(colors[band.slot], '#ffffff', 0.62)} />
        ))}
      </g>
      <path d={lens} fill="none" stroke={colors.appBackground} strokeOpacity="0.5" strokeWidth="2" />
    </>
  );
}

const STUDIES: Record<EditorialStudyVariant, (props: StudyProps) => ReactElement> = {
  diptych: DiptychStudy,
  arches: ArchesStudy,
  tiles: TilesStudy,
  bands: BandsStudy,
};
