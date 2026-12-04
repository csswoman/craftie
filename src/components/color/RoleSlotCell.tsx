'use client';

import type { PaletteColumnDisplay } from '@lib/color/paletteDisplay';
import { pickReadableTextColor, prefersLightSelectionRing } from '@lib/color/readableText';
import type { PaletteRoleId } from '@lib/color/rolePalette';

import { ContrastBadge } from '@/components/color-engine/ContrastBadge';

import { PaletteColumnToolbar } from './PaletteColumnToolbar';
import { RoleSlotColumnBody } from './RoleSlotColumnBody';
import { PaletteShadesOverlay } from './PaletteShadesOverlay';
import { PaletteSlotOverflowMenu } from './PaletteSlotOverflowMenu';
import { buildRoleSlotOverflowItems } from './roleSlotOverflowItems';
import { useT, useTx } from '@/context/I18nContext';

export type RoleSlotCellProps = {
  column: PaletteColumnDisplay;
  role: PaletteRoleId;
  isActive: boolean;
  locked: boolean;
  showShades: boolean;
  expanded: boolean;
  editable: boolean;
  isWideLayout: boolean;
  onSelectRole: (role: PaletteRoleId) => void;
  onOpenDetails: (hex: string) => void;
  onRandomizeColor: () => void;
  onToggleLock: () => void;
  onCopyHex: () => void;
  onToggleShades: () => void;
  onSelectShade: (hex: string) => void;
  onCloseShades: () => void;
};

export function RoleSlotCell({
  column,
  role,
  isActive,
  locked,
  showShades,
  expanded,
  editable,
  isWideLayout,
  onSelectRole,
  onOpenDetails,
  onRandomizeColor,
  onToggleLock,
  onCopyHex,
  onToggleShades,
  onSelectShade,
  onCloseShades,
}: RoleSlotCellProps) {
  const tx = useTx();
  const t = useT();
  const textColor = pickReadableTextColor(column.hex);
  const lightChrome = prefersLightSelectionRing(column.hex);
  const canApplyShade = editable && !locked;
  const mobileExpanded = expanded && !isWideLayout;
  const wideExpanded = expanded && isWideLayout;
  const contrastBadges = column.contrastBadges ?? [];
  const hasContrastFail = contrastBadges.some((badge) => badge.status === 'fail');
  const contrastSummary = contrastBadges.length
    ? ` ${contrastBadges.map((badge) => t('contrast.ratioTo1', { label: tx(badge.label), ratio: badge.ratio.toFixed(2), level: badge.level })).join('; ')}`
    : '';
  const roleLabel = column.roleLabel ?? role;
  const toolbarProps = {
    hoverGroup: 'slot' as const,
    locked,
    editable,
    canMoveLeft: false,
    canMoveRight: false,
    showShades,
    lightChrome,
    onToggleLock,
    onMoveLeft: () => undefined,
    onMoveRight: () => undefined,
    onCopyHex,
    onToggleShades,
    onOpenInfo: () => onOpenDetails(column.hex),
    onRandomizeColor,
  };
  const overflowItems = buildRoleSlotOverflowItems({
    editable,
    locked,
    showShades,
    onRandomizeColor,
    onToggleShades,
    onCopyHex,
    onOpenInfo: () => onOpenDetails(column.hex),
    onToggleLock,
  });
  return (
    <li
      className={`relative flex min-h-0 min-w-0 flex-1 ${wideExpanded ? 'transition-[flex-grow] duration-300 hover:grow-[1.3] focus-within:grow-[1.3] motion-reduce:transition-none' : ''}`}
    >
      <div
        className={`group/slot group/column relative flex w-full text-inherit transition-shadow ${
          expanded
            ? isWideLayout
              ? 'h-full flex-col items-center justify-end gap-3 px-3 pb-8 pt-16'
              : 'min-h-[5.75rem] flex-row items-center justify-between gap-3 px-4 py-3'
            : 'h-16 px-1 pb-1.5 pt-6'
        } ${
          isActive
            ? 'z-[1] shadow-[inset_0_0_0_2px] shadow-primary'
            : hasContrastFail
              ? 'z-[1] shadow-[inset_0_0_0_3px] shadow-fail'
              : ''
        } ${hasContrastFail && isActive ? 'ring-2 ring-inset ring-fail' : ''}`}
        style={{ backgroundColor: column.hex, color: textColor }}
        data-contrast-fail={hasContrastFail ? 'true' : undefined}
      >
        {!showShades && isWideLayout && !expanded ? <PaletteColumnToolbar {...toolbarProps} /> : null}

        {showShades ? (
          <PaletteShadesOverlay
            hex={column.hex}
            canApply={canApplyShade}
            onSelectShade={onSelectShade}
            onClose={onCloseShades}
          />
        ) : null}

        {locked && !wideExpanded ? (
          <span
            className={`absolute z-10 size-2 rounded-full bg-white/80 ${
              mobileExpanded
                ? 'right-14 top-3.5'
                : expanded
                  ? 'right-4 top-4'
                  : 'right-1 top-1 size-1.5'
            }`}
            aria-label={t('ui.RoleSlotCell.bloqueado')}
          />
        ) : null}

        {!expanded && contrastBadges.length > 0 ? (
          <div
            className={`absolute left-0.5 top-0.5 z-10 max-w-[calc(100%-0.75rem)] flex-col gap-1 ${
              isWideLayout
                ? 'hidden group-hover/slot:flex group-focus-within/slot:flex'
                : 'flex'
            }`}
          >
            {contrastBadges.map((badge) => (
              <ContrastBadge
                key={badge.label}
                ratio={badge.ratio}
                level={badge.level}
                status={badge.status}
                target="AA"
                compact
                dense={mobileExpanded}
                contextLabel={tx(badge.label)}
              />
            ))}
          </div>
        ) : null}

        {!showShades && wideExpanded ? (
          <RoleSlotColumnBody
            column={column}
            roleLabel={roleLabel}
            ariaLabel={`${tx(roleLabel)}: ${tx(column.name)}, ${column.hex}${contrastSummary ? `. ${contrastSummary}` : ''}`}
            isActive={isActive}
            onSelect={() => onSelectRole(role)}
            lock={editable ? { locked, lightChrome, onToggle: onToggleLock } : undefined}
          />
        ) : !showShades ? (
          <button
            type="button"
            aria-pressed={isActive}
            aria-label={
              mobileExpanded
                ? t('ui.RoleSlotCell.tocar-para-copiar-hex', { roleLabel: tx(roleLabel), name: tx(column.name), hex: column.hex, value: tx(contrastSummary ? `. ${contrastSummary}` : '') })
              : `${tx(roleLabel)}: ${tx(column.name)}, ${column.hex}${
                    contrastSummary ? `. ${contrastSummary}` : ''
                  }`
            }
            onClick={() => {
              onSelectRole(role);
              if (mobileExpanded) {
                onCopyHex();
              }
            }}
            className={`min-w-0 cursor-pointer border-0 bg-transparent text-inherit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
              expanded
                ? `flex-1 text-left ${mobileExpanded ? 'pr-1' : ''}`
                : 'h-full w-full text-center'
            }`}
          >
            <span
              className={`block max-w-full truncate font-medium tracking-normal ${
                expanded
                  ? mobileExpanded
                    ? 'text-[0.8125rem] leading-snug'
                    : 'text-chrome-label'
                  : 'px-0.5 text-chrome-caption'
              }`}
            >
              {tx(roleLabel)}
            </span>
            {expanded ? (
              <>
                <div className="min-w-0">
                  <p className="mt-0.5 min-w-0 truncate text-[1.1875rem] font-semibold leading-snug">
                    {tx(column.name)}
                  </p>
                  <p className="mt-0.5 font-mono text-[0.875rem] font-semibold tracking-normal">
                    {column.hex.toUpperCase()}
                  </p>
                </div>
                {contrastBadges.length > 0 ? (
                  <div className={`flex flex-wrap items-center ${mobileExpanded ? 'mt-1 gap-1' : 'mt-2 gap-1.5'}`}>
                    {contrastBadges.map((badge) => (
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
              </>
            ) : null}
          </button>
        ) : null}

        {!showShades && wideExpanded ? <PaletteColumnToolbar {...toolbarProps} hoverGroup="column" hideLock /> : null}

        {!showShades && mobileExpanded ? (
          <PaletteSlotOverflowMenu
            label={t('ui.RoleSlotCell.mas-acciones-de', { roleLabel: tx(roleLabel) })}
            lightChrome={lightChrome}
            items={overflowItems}
          />
        ) : null}
      </div>
    </li>
  );
}
