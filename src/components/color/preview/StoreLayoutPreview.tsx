'use client';

import { useState } from 'react';

import type { ResolvedLayoutColors } from '@lib/color/layoutModes';

import { previewStaggerDelay } from './dashboardPreviewData';
import { PreviewIcon } from './previewIcons';
import { buttonPairOn } from './previewButtons';
import { PreviewSlotTarget, type PreviewSlotEditHandler } from './PreviewSlotTarget';
import { PreviewSiteFooter } from './PreviewSiteFooter';
import { StoreCategoryTiles } from './StoreCategoryTiles';
import { StoreHeader } from './StoreHeader';
import { StoreHero } from './StoreHero';
import { StoreProductCard } from './StoreProductCard';
import { StoreValuesBand } from './StoreValuesBand';
import {
  formatPieceCount,
  STORE_CONTAINER_CLASS,
  STORE_FILTERS,
  STORE_FOOTER_LINKS,
  STORE_GUTTER_CLASS,
  STORE_PRODUCTS,
} from './storePreviewData';
import {
  buttonStyle,
  DEFAULT_PREVIEW_FONTS,
  headingStyle,
  labelStyle,
  type PreviewFonts,
  previewRootTypeStyle,
} from './previewTypography';
import { useT, useTx } from '@/context/I18nContext';

export const STORE_VISUAL_SLOTS = [
  'appBackground',
  'chrome',
  'surface',
  'surfaceElevated',
  'text',
  'mutedText',
  'border',
  'divider',
  'primaryAction',
  'primaryActionText',
  'accent',
  'success',
  'brand1',
  'brand2',
  'brand3',
  'brand4',
] as const;

export function StoreLayoutPreview({
  colors,
  fonts = DEFAULT_PREVIEW_FONTS,
  onEditSlot,
}: {
  colors: ResolvedLayoutColors;
  fonts?: PreviewFonts;
  onEditSlot?: PreviewSlotEditHandler;
}) {
  const tx = useTx();
  const t = useT();
  const [filter, setFilter] = useState<string>(STORE_FILTERS[0]);
  const [cart, setCart] = useState<string[]>([]);
  const filterButton = buttonPairOn(colors, colors.appBackground);
  const swatches = [colors.brand1, colors.brand2, colors.brand3, colors.brand4];
  const visible = STORE_PRODUCTS.filter(
    (product) => filter === 'Todo' || (filter === 'Nuevo' ? product.badge === 'Nuevo' : product.badge !== undefined),
  );
  const cartTotal = STORE_PRODUCTS.filter((product) => cart.includes(product.name)).reduce(
    (sum, product) => sum + product.price,
    0,
  );

  return (
    <PreviewSlotTarget
      slot="appBackground"
      onEditSlot={onEditSlot}
      className={`${STORE_CONTAINER_CLASS} min-w-0 w-full overflow-hidden`}
      style={{
        backgroundColor: colors.appBackground,
        color: colors.text,
        ...previewRootTypeStyle(),
      }}
    >
      <StoreHeader colors={colors} fonts={fonts} cartCount={cart.length} cartTotal={cartTotal} onEditSlot={onEditSlot} />

      <div className={STORE_GUTTER_CLASS}>
        <StoreHero colors={colors} fonts={fonts} onEditSlot={onEditSlot} />
        <div className="preview-rise mt-12 @min-[720px]/store:mt-16" style={{ animationDelay: previewStaggerDelay(2) }}>
          <StoreCategoryTiles colors={colors} fonts={fonts} onEditSlot={onEditSlot} />
        </div>
      </div>

      <section
        className={`preview-rise pb-12 pt-12 ${STORE_GUTTER_CLASS} @min-[720px]/store:pb-16 @min-[720px]/store:pt-16`}
        style={{ animationDelay: previewStaggerDelay(3) }}
      >
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} style={headingStyle(fonts)}>{t('ui.StoreLayoutPreview.recien-salido-del-horno')}</PreviewSlotTarget>
          <PreviewSlotTarget slot="text" onEditSlot={onEditSlot} className="inline-flex items-center gap-1.5 underline decoration-1 underline-offset-4" style={{ ...labelStyle(fonts), textDecorationColor: colors.border }}>
            {t('ui.StoreLayoutPreview.ver-todo')}
            <PreviewIcon name="arrowRight" size={14} />
          </PreviewSlotTarget>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label={t('ui.StoreLayoutPreview.filtrar-productos')}>
            {STORE_FILTERS.map((option) => {
              const active = option === filter;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(option)}
                  className="min-h-9 rounded-full border px-4 transition-colors"
                  style={{
                    ...buttonStyle(fonts),
                    backgroundColor: active ? filterButton.fill : colors.surface,
                    borderColor: active ? filterButton.fill : colors.border,
                    color: active ? filterButton.on : colors.text,
                  }}
                >
                  {tx(option)}
                </button>
              );
            })}
          </div>
          <PreviewSlotTarget slot="mutedText" onEditSlot={onEditSlot} className="tabular-nums" style={labelStyle(fonts, colors.mutedText)}>
            {tx(formatPieceCount(visible.length))}
          </PreviewSlotTarget>
        </div>

        <div className="mt-6 grid gap-4 @min-[520px]/store:grid-cols-2 @min-[900px]/store:grid-cols-4 @min-[900px]/store:gap-5">
          {visible.map((product) => (
            <StoreProductCard
              key={product.name}
              product={product}
              index={STORE_PRODUCTS.indexOf(product)}
              swatchHex={swatches[STORE_PRODUCTS.indexOf(product)] ?? colors.accent}
              colors={colors}
              fonts={fonts}
              inCart={cart.includes(product.name)}
              onToggle={() =>
                setCart((current) =>
                  current.includes(product.name)
                    ? current.filter((name) => name !== product.name)
                    : [...current, product.name],
                )
              }
              onEditSlot={onEditSlot}
            />
          ))}
        </div>
      </section>

      <StoreValuesBand colors={colors} fonts={fonts} onEditSlot={onEditSlot} />

      <PreviewSiteFooter
        colors={colors}
        fonts={fonts}
        brand="Casa Barro"
        legal="© 2026 Casa Barro"
        links={STORE_FOOTER_LINKS}
        gutterClass={STORE_GUTTER_CLASS}
        onEditSlot={onEditSlot}
      />
    </PreviewSlotTarget>
  );
}
