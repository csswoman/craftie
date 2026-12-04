'use client';

import type { PaletteColumnDisplay } from '@lib/color/paletteDisplay';
import { getReadableTextChoice } from '@lib/color/readableText';

import { ContrastBadge } from '@/components/color-engine/ContrastBadge';
import { useT, useTx } from '@/context/I18nContext';

import { PaletteToolbarIconButton } from './PaletteToolbarIconButton';
import { LockIcon } from './paletteToolbarIcons';

export type RoleSlotColumnBodyProps = {
  column: PaletteColumnDisplay;
  roleLabel: string;
  ariaLabel: string;
  isActive: boolean;
  onSelect: () => void;
  /** Always-visible lock above the hex; omitted for colors that cannot be locked. */
  lock?: { locked: boolean; lightChrome: boolean; onToggle: () => void };
};

/**
 * Content of one full-height palette column on wide screens: the role on top,
 * the hex and name at the bottom, and the contrast of the text it carries.
 */
export function RoleSlotColumnBody({ column, roleLabel, ariaLabel, isActive, onSelect, lock }: RoleSlotColumnBodyProps) {
  const tx = useTx();
  const t = useT();
  const text = getReadableTextChoice(column.hex);
  const textLevel = text.ratio >= 7 ? 'AAA' : text.ratio >= 4.5 ? 'AA' : null;
  const failingBadges = (column.contrastBadges ?? []).filter((badge) => badge.status === 'fail');

  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 top-8 truncate text-center text-chrome-label font-bold"
      >
        {tx(roleLabel)}
      </span>

      {failingBadges.length > 0 ? (
        <div className="absolute inset-x-2 top-12 z-10 flex flex-col items-center gap-1">
          {failingBadges.map((badge) => (
            <ContrastBadge
              key={badge.label}
              ratio={badge.ratio}
              level={badge.level}
              status={badge.status}
              target="AA"
              compact
              contextLabel={tx(badge.label)}
            />
          ))}
        </div>
      ) : null}

      {lock ? (
        <div className="mt-auto">
          <PaletteToolbarIconButton
            label={lock.locked ? t('ui.PaletteColumnToolbar.desbloquear-color') : t('ui.PaletteColumnToolbar.bloquear-color')}
            active={lock.locked}
            lightChrome={lock.lightChrome}
            onClick={lock.onToggle}
          >
            <LockIcon locked={lock.locked} />
          </PaletteToolbarIconButton>
        </div>
      ) : null}

      <button
        type="button"
        aria-pressed={isActive}
        aria-label={ariaLabel}
        onClick={onSelect}
        className={`${lock ? 'mt-10' : 'mt-auto'}  flex w-full min-w-0 cursor-pointer flex-col items-center gap-1 rounded-lg border-0 bg-transparent px-1 py-2 text-center text-inherit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40`}
      >
        <span className="text-[clamp(1.25rem,2.6vw,3rem)] font-extrabold leading-none tracking-[0.01em] tabular-nums">
          {column.hex.replace('#', '').toUpperCase()}
        </span>
        <span className="max-w-full truncate text-[clamp(0.875rem,1.2vw,1.0625rem)] font-semibold">
          {tx(column.name)}
        </span>
        {textLevel ? (
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-chrome-caption font-bold tabular-nums ring-[1.5px] ring-current">
            <span className="font-display text-chrome-label">Aa</span>
            {textLevel} {text.ratio.toFixed(1)}:1
          </span>
        ) : null}
      </button>
    </>
  );
}
