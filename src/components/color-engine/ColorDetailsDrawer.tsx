'use client';

import { useMemo, useRef, useState } from 'react';

import {
  getColorDetails,
  getNamedColorShades,
  HARMONY_TYPE_LABELS,
  type ColorDetails,
} from '@lib/color/colorDetails';
import { copyTextToClipboard } from '@/lib/browser/shareUrl';
import { normalizeHex } from '@lib/color/normalizeHex';
import { nameForHex } from '@lib/color/naming';
import { pickReadableTextColor } from '@lib/color/readableText';

import { useDialogAccessibility } from '@/lib/browser/useDialogAccessibility';
import { ColorDetailActionRow } from './ColorDetailActionRow';
import { InspectorColorPicker } from './InspectorColorPicker';
import { useT, useTx } from '@/context/I18nContext';

export type ColorDetailsDrawerProps = {
  colorHex: string | null;
  open: boolean;
  onClose: () => void;
  onAddColor?: (hex: string) => string | null;
  onReplaceColor?: (hex: string) => string | null;
};

export function ColorDetailsDrawer({
  colorHex,
  open,
  onClose,
  onAddColor,
  onReplaceColor,
}: ColorDetailsDrawerProps) {
  const tx = useTx();
  const t = useT();
  const [headerCopied, setHeaderCopied] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const dialogRef = useRef<HTMLElement>(null);

  useDialogAccessibility({
    open,
    dialogRef,
    onClose,
    initialFocusSelector: '[data-drawer-close]',
  });

  const details = useMemo<ColorDetails | null>(() => {
    if (!open || !colorHex) {
      return null;
    }

    try {
      return getColorDetails(colorHex);
    } catch {
      return null;
    }
  }, [colorHex, open]);

  const namedShades = useMemo(
    () => (details ? getNamedColorShades(details.hex, 10) : []),
    [details],
  );

  if (!open || !colorHex || !details) {
    return null;
  }

  const headerText = pickReadableTextColor(details.hex);

  async function handleCopyHeaderHex() {
    const success = await copyTextToClipboard(details!.hex);

    if (success) {
      setHeaderCopied(true);
      window.setTimeout(() => setHeaderCopied(false), 1500);
    }
  }

  function handleAdd(hex: string) {
    const message = onAddColor?.(hex) ?? null;
    setActionMessage(message);
  }

  function handleReplace(hex: string) {
    const message = onReplaceColor?.(hex) ?? null;
    setActionMessage(message ?? 'Color sustituido.');
  }

  function isCurrentColor(hex: string): boolean {
    if (!colorHex) {
      return false;
    }

    try {
      return normalizeHex(hex) === normalizeHex(colorHex);
    } catch {
      return false;
    }
  }

  return (
    <div className="fixed inset-0 z-dropdown flex items-end justify-end bg-ink/20 p-3 sm:items-center sm:justify-center sm:p-4">
      <div
        className="absolute inset-0"
        aria-hidden="true"
        onClick={onClose}
      />
      <aside
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={t('ui.ColorDetailsDrawer.detalles-de', { name: tx(details.name) })}
        className="relative z-10 flex max-h-[min(88vh,680px)] w-full max-w-md flex-col overflow-hidden rounded-xl bg-surface shadow-[var(--shadow-float)]"
      >
        <header
          className="flex items-start justify-between gap-2 px-3 py-2.5"
          style={{ backgroundColor: details.hex, color: headerText }}
        >
          <div className="min-w-0">
            <p className="truncate text-[0.8125rem] font-semibold">{tx(details.name)}</p>
            <p className="font-mono text-chrome-caption opacity-90">{details.hex}</p>
          </div>
          <div className="flex shrink-0 items-center gap-0.5">
            <HeaderAction onClick={() => void handleCopyHeaderHex()}>
              {headerCopied ? t('ui.ColorDetailsDrawer.copiado') : t('ui.ColorDetailsDrawer.copiar')}
            </HeaderAction>
            {onAddColor ? (
              <HeaderAction onClick={() => handleAdd(details.hex)}>{t('ui.ColorDetailsDrawer.anadir')}</HeaderAction>
            ) : null}
            <HeaderAction onClick={onClose} ariaLabel={t('ui.ColorDetailsDrawer.cerrar')} dataDrawerClose>
              ×
            </HeaderAction>
          </div>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
          <InspectorColorPicker hex={details.hex} onApply={onReplaceColor ? handleReplace : onAddColor ? handleAdd : undefined} />
          <DrawerSection title={t('ui.ColorDetailsDrawer.harmonies')}>
            <div className="space-y-3">
              {details.harmonies.map((harmony) => (
                <div key={harmony.type}>
                  <p className="mb-1.5 text-[0.8125rem] font-medium text-muted">
                    {tx(HARMONY_TYPE_LABELS[harmony.type])}
                  </p>
                  <ul className="flex gap-2">
                    {harmony.colors.map((hex, index) => (
                      <li key={`${harmony.type}-${index}`} className="min-w-0 flex-1">
                        <ColorDetailActionRow
                          variant="card"
                          hex={hex}
                          name={nameForHex(hex, [{ hex }], { style: 'creative' })}
                          onAdd={onAddColor && !onReplaceColor ? handleAdd : undefined}
                          onReplace={onReplaceColor ? handleReplace : undefined}
                          isCurrent={isCurrentColor(hex)}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </DrawerSection>

          <DrawerSection title={t('ui.ColorDetailsDrawer.shades')}>
            <ul className="grid grid-cols-2 gap-1.5">
              {namedShades.map((shade) => (
                <li key={shade.hex}>
                  <ColorDetailActionRow
                    hex={shade.hex}
                    name={shade.name}
                    onAdd={onAddColor && !onReplaceColor ? handleAdd : undefined}
                    onReplace={onReplaceColor ? handleReplace : undefined}
                    isCurrent={isCurrentColor(shade.hex)}
                  />
                </li>
              ))}
            </ul>
          </DrawerSection>

          <DrawerSection title={t('ui.ColorDetailsDrawer.similar-colors')}>
            <ul className="grid grid-cols-2 gap-1.5">
              {details.similarColors.map((color) => (
                <li key={color.hex}>
                  <ColorDetailActionRow
                    hex={color.hex}
                    name={color.name}
                    onAdd={onAddColor && !onReplaceColor ? handleAdd : undefined}
                    onReplace={onReplaceColor ? handleReplace : undefined}
                    isCurrent={isCurrentColor(color.hex)}
                  />
                </li>
              ))}
            </ul>
          </DrawerSection>
        </div>
        {actionMessage ? (
          <p
            className="border-t border-white/8 px-3 py-2 text-[0.75rem] font-medium text-muted dark:border-white/8"
            role="status"
          >
            {tx(actionMessage)}
          </p>
        ) : null}
      </aside>
    </div>
  );
}

function HeaderAction({
  children,
  onClick,
  ariaLabel,
  dataDrawerClose = false,
}: {
  children: React.ReactNode;
  onClick: () => void;
  ariaLabel?: string;
  dataDrawerClose?: boolean;
}) {
  const tx = useTx();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={tx(ariaLabel ?? (typeof children === 'string' ? children : undefined))}
      {...(dataDrawerClose ? { 'data-drawer-close': true } : {})}
      className="rounded px-1.5 py-0.5 text-chrome-caption font-semibold opacity-90 transition-colors hover:bg-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
    >
      {children}
    </button>
  );
}

function DrawerSection({ title, children }: { title: string; children: React.ReactNode }) {
  const tx = useTx();
  return (
    <section className="mb-3.5 last:mb-0">
      <h3 className="mb-1.5 text-[0.75rem] font-semibold text-ink">{tx(title)}</h3>
      {children}
    </section>
  );
}
